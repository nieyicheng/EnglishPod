import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { GoogleGenAI, Modality } from '@google/genai';

type JsonPayload = Record<string, unknown>;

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

const audioCacheFileName = (key: string) => `${crypto.createHash('sha256').update(key).digest('hex')}.wav`;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  const geminiProxy = {
    name: 'englishpod-gemini-proxy',
    configureServer(server: import('vite').ViteDevServer) {
      const audioCacheDir = path.resolve(server.config.root, 'public', 'audio-cache');

      server.middlewares.use('/api/audio-cache-status', async (req, res) => {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

        try {
          const body = await readJsonBody(req);
          const key = typeof body.key === 'string' ? body.key : '';
          if (!key) return sendJson(res, 400, { error: 'Missing key' });

          const fileName = audioCacheFileName(key);
          const filePath = path.join(audioCacheDir, fileName);
          if (fs.existsSync(filePath)) {
            return sendJson(res, 200, { url: `/audio-cache/${fileName}` });
          }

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

          fs.mkdirSync(audioCacheDir, { recursive: true });
          const fileName = audioCacheFileName(key);
          const filePath = path.join(audioCacheDir, fileName);
          if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, Buffer.from(audioBase64, 'base64'));
          }

          return sendJson(res, 200, { url: `/audio-cache/${fileName}` });
        } catch (error) {
          console.error('[Audio cache] save error:', error);
          return sendJson(res, 500, { error: 'Audio cache save failed' });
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

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-preview-tts',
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
          if (!audioBase64) return sendJson(res, 502, { error: 'No audio data returned' });

          return sendJson(res, 200, { audioBase64, sampleRate: 24000 });
        } catch (error) {
          console.error('[Gemini proxy] speech error:', error);
          return sendJson(res, 500, { error: 'AI 语音生成失败，请稍后重试。' });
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
