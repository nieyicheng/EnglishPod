import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { GoogleGenAI, Modality } from '@google/genai';

type JsonPayload = Record<string, unknown>;

const TTS_MODELS = [
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts',
  'gemini-2.5-pro-preview-tts',
] as const;

type TtsModel = (typeof TTS_MODELS)[number];

interface GeminiErrorDetails {
  statusCode: number;
  message: string;
  retryDelayMs: number | null;
  retryable: boolean;
}

const ttsModelCooldowns = new Map<TtsModel, number>();

const readJsonBody = async (req: import('http').IncomingMessage): Promise<JsonPayload> => {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
};

const sendJson = (res: import('http').ServerResponse, statusCode: number, payload: JsonPayload) => {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
};

const parseDurationMs = (value: string): number | null => {
  const match = value.match(/^([\d.]+)s$/);
  if (match) return Math.ceil(Number(match[1]) * 1000);

  const hours = Number(value.match(/([\d.]+)h/)?.[1] || 0);
  const minutes = Number(value.match(/([\d.]+)m/)?.[1] || 0);
  const seconds = Number(value.match(/([\d.]+)s/)?.[1] || 0);
  const total = (hours * 60 * 60 + minutes * 60 + seconds) * 1000;
  return total > 0 ? Math.ceil(total) : null;
};

const inspectGeminiError = (error: unknown): GeminiErrorDetails => {
  const candidate = error as {
    status?: number;
    message?: string;
    error?: {
      code?: number;
      message?: string;
      status?: string;
      details?: Array<{
        retryDelay?: string;
      }>;
    };
  };
  const rawMessage = candidate?.message || String(error);
  let payload = candidate?.error;

  if (!payload) {
    try {
      const parsed = JSON.parse(rawMessage);
      payload = parsed?.error;
    } catch {
      payload = undefined;
    }
  }

  const statusCode = Number(candidate?.status || payload?.code || 500);
  const message = payload?.message || rawMessage;
  const structuredRetryDelay = payload?.details?.find((detail) => detail?.retryDelay)?.retryDelay;
  const retryText = structuredRetryDelay || message.match(/Please retry in ([^.\n]+(?:\.\d+)?s)/i)?.[1] || '';
  const retryDelayMs = retryText ? parseDurationMs(retryText) : null;
  const noAudioResponse = /no audio data|only be used for TTS|generate text/i.test(message);
  const retryable = statusCode === 429 || statusCode >= 500 || noAudioResponse;

  return { statusCode, message, retryDelayMs, retryable };
};

const setModelCooldown = (model: TtsModel, retryDelayMs: number | null) => {
  if (!retryDelayMs) return;
  ttsModelCooldowns.set(model, Date.now() + retryDelayMs);
};

const generateSpeechWithFallback = async (ai: GoogleGenAI, text: string, voiceName: string) => {
  const attempts: Array<{ model: TtsModel; error: string }> = [];

  for (const model of TTS_MODELS) {
    const cooldownUntil = ttsModelCooldowns.get(model) || 0;
    if (cooldownUntil > Date.now()) {
      attempts.push({ model, error: `cooldown until ${new Date(cooldownUntil).toISOString()}` });
      continue;
    }
    if (cooldownUntil) ttsModelCooldowns.delete(model);

    try {
      const response = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const audioBase64 = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!audioBase64) throw Object.assign(new Error('No audio data returned by TTS model.'), { status: 502 });

      console.info(`[Gemini TTS] generated audio with ${model}`);
      return { audioBase64, sampleRate: 24000, modelUsed: model };
    } catch (error) {
      const details = inspectGeminiError(error);
      attempts.push({ model, error: details.message });
      setModelCooldown(model, details.retryDelayMs);
      console.warn(`[Gemini TTS] ${model} failed (${details.statusCode}); ${details.retryable ? 'trying fallback' : 'stopping fallback'}.`);

      if (!details.retryable) {
        return {
          error: details.message,
          statusCode: details.statusCode,
          attempts,
        };
      }
    }
  }

  return {
    error: '三个 Gemini TTS 模型均不可用，请稍后重试。',
    statusCode: 503,
    attempts,
  };
};

const audioCacheFileName = (key: string) => `${crypto.createHash('sha256').update(key).digest('hex')}.wav`;
const voiceSettingsFileName = 'voice-settings.json';

const isValidWavBuffer = (buffer: Buffer) => {
  if (buffer.length <= 44) return false;
  if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE') return false;

  const declaredFileSize = buffer.readUInt32LE(4) + 8;
  const declaredDataSize = buffer.readUInt32LE(40) + 44;
  return declaredFileSize <= buffer.length && declaredDataSize <= buffer.length;
};

const isValidWavFile = (filePath: string) => {
  try {
    return isValidWavBuffer(fs.readFileSync(filePath));
  } catch {
    return false;
  }
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  const geminiProxy = {
    name: 'englishpod-gemini-proxy',
    configureServer(server: import('vite').ViteDevServer) {
      const audioCacheDir = path.resolve(server.config.root, 'public', 'audio-cache');
      const voiceSettingsPath = path.join(audioCacheDir, voiceSettingsFileName);

      server.middlewares.use('/api/audio-cache-status', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

        try {
          const body = await readJsonBody(req);
          const key = typeof body.key === 'string' ? body.key : '';
          if (!key) return sendJson(res, 400, { error: 'Missing key' });

          const fileName = audioCacheFileName(key);
          const filePath = path.join(audioCacheDir, fileName);
          if (fs.existsSync(filePath) && isValidWavFile(filePath)) {
            return sendJson(res, 200, { url: `/audio-cache/${fileName}` });
          }
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

          return sendJson(res, 200, { url: '' });
        } catch (error) {
          console.error('[Audio cache] status error:', error);
          return sendJson(res, 500, { error: 'Audio cache status failed' });
        }
      });

      server.middlewares.use('/api/cache-audio', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

        try {
          const body = await readJsonBody(req);
          const key = typeof body.key === 'string' ? body.key : '';
          const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64 : '';
          if (!key || !audioBase64) return sendJson(res, 400, { error: 'Missing key or audioBase64' });

          const audioBuffer = Buffer.from(audioBase64, 'base64');
          if (!isValidWavBuffer(audioBuffer)) return sendJson(res, 400, { error: 'Invalid WAV audio data' });

          fs.mkdirSync(audioCacheDir, { recursive: true });
          const fileName = audioCacheFileName(key);
          const filePath = path.join(audioCacheDir, fileName);
          if (!fs.existsSync(filePath) || !isValidWavFile(filePath)) {
            fs.writeFileSync(filePath, audioBuffer);
          }

          return sendJson(res, 200, { url: `/audio-cache/${fileName}` });
        } catch (error) {
          console.error('[Audio cache] save error:', error);
          return sendJson(res, 500, { error: 'Audio cache save failed' });
        }
      });

      server.middlewares.use('/api/voice-settings', async (req, res) => {
        try {
          if (req.method === 'GET') {
            if (!fs.existsSync(voiceSettingsPath)) return sendJson(res, 200, { settings: {} });
            const raw = fs.readFileSync(voiceSettingsPath, 'utf8');
            return sendJson(res, 200, { settings: raw ? JSON.parse(raw) : {} });
          }

          if (req.method === 'POST') {
            const body = await readJsonBody(req);
            const settings = body.settings && typeof body.settings === 'object' ? body.settings : {};
            fs.mkdirSync(audioCacheDir, { recursive: true });
            fs.writeFileSync(voiceSettingsPath, JSON.stringify(settings, null, 2));
            return sendJson(res, 200, { ok: true });
          }

          return sendJson(res, 405, { error: 'Method not allowed' });
        } catch (error) {
          console.error('[Voice settings] error:', error);
          return sendJson(res, 500, { error: 'Voice settings failed' });
        }
      });

      server.middlewares.use('/api/generate-text', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
        if (!ai) return sendJson(res, 503, { error: 'AI 功能暂不可用：请在 .env.local 中设置 GEMINI_API_KEY，然后重启本地服务。' });

        try {
          const body = await readJsonBody(req);
          const prompt = typeof body.prompt === 'string' ? body.prompt : '';
          if (!prompt.trim()) return sendJson(res, 400, { error: 'Missing prompt' });

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
          });
          return sendJson(res, 200, { text: response.text || '' });
        } catch (error) {
          console.error('[Gemini proxy] text error:', error);
          return sendJson(res, 500, { error: 'AI 文本生成失败，请稍后重试。' });
        }
      });

      server.middlewares.use('/api/generate-speech', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
        if (!ai) return sendJson(res, 503, { error: 'AI 语音暂不可用：请在 .env.local 中设置 GEMINI_API_KEY，然后重启本地服务。' });

        try {
          const body = await readJsonBody(req);
          const text = typeof body.text === 'string' ? body.text : '';
          const voiceName = typeof body.voiceName === 'string' ? body.voiceName : 'Puck';
          if (!text.trim()) return sendJson(res, 400, { error: 'Missing text' });

          const result = await generateSpeechWithFallback(ai, text, voiceName);
          if ('audioBase64' in result) return sendJson(res, 200, result);

          console.error('[Gemini proxy] all speech models failed:', result.attempts);
          return sendJson(res, result.statusCode, {
            error: result.error,
            attempts: result.attempts,
          });
        } catch (error) {
          console.error('[Gemini proxy] speech error:', error);
          return sendJson(res, 500, { error: '三个 Gemini TTS 模型均不可用，请稍后重试。' });
        }
      });

      server.middlewares.use('/api/transcribe-audio', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
        if (!ai) return sendJson(res, 503, { error: 'AI 转写暂不可用：请在 .env.local 中设置 GEMINI_API_KEY，然后重启本地服务。' });

        try {
          const body = await readJsonBody(req);
          const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64 : '';
          const mimeType = typeof body.mimeType === 'string' ? body.mimeType : 'audio/webm';
          const targetText = typeof body.targetText === 'string' ? body.targetText : '';
          if (!audioBase64) return sendJson(res, 400, { error: 'Missing audioBase64' });

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `Transcribe the learner's English speech. Return only the spoken English words, no explanation. Target sentence for context: ${targetText}`,
                  },
                  {
                    inlineData: {
                      mimeType,
                      data: audioBase64,
                    },
                  },
                ],
              },
            ],
          });

          return sendJson(res, 200, { text: response.text || '' });
        } catch (error) {
          console.error('[Gemini proxy] audio transcription error:', error);
          return sendJson(res, 500, { error: 'AI 语音转写失败，请稍后重试。' });
        }
      });
    },
  };

  return {
    server: {
      port: 3000,
      host: '127.0.0.1',
    },
    plugins: [geminiProxy, react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
