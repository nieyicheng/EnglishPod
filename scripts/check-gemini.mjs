import fs from 'node:fs';
import { GoogleGenAI, Modality } from '@google/genai';

const envPath = new URL('../.env.local', import.meta.url);
const envText = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
const env = Object.fromEntries(
  envText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .map((line) => {
      const index = line.indexOf('=');
      return [line.slice(0, index), line.slice(index + 1).trim()];
    }),
);

const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error('FAIL: GEMINI_API_KEY is missing in .env.local');
  process.exit(1);
}

console.log(`GEMINI_API_KEY found. Length: ${apiKey.length}.`);
console.log(env.VITE_GEMINI_API_KEY ? `VITE_GEMINI_API_KEY found. Length: ${env.VITE_GEMINI_API_KEY.length}.` : 'VITE_GEMINI_API_KEY missing.');
console.log('Testing text model with Node SDK...');

const ai = new GoogleGenAI({ apiKey });

try {
  const textResponse = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: [{ role: 'user', parts: [{ text: 'Reply with only OK' }] }],
  });

  console.log(`TEXT_OK: ${(textResponse.text || '').trim()}`);
} catch (error) {
  console.error('TEXT_FAIL:', error?.message || error);
  if (error?.cause) console.error('TEXT_CAUSE:', error.cause?.message || error.cause);
  process.exitCode = 1;
}

const ttsModels = [
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts',
  'gemini-2.5-pro-preview-tts',
];

const summarizeTtsError = (error) => {
  const rawMessage = error?.message || String(error);
  try {
    const payload = JSON.parse(rawMessage)?.error;
    const retryDelay = payload?.details?.find((detail) => detail?.retryDelay)?.retryDelay;
    return `${payload?.status || payload?.code || 'ERROR'}: ${payload?.message || rawMessage}${retryDelay ? ` | retryDelay=${retryDelay}` : ''}`;
  } catch {
    return rawMessage;
  }
};

console.log('Testing Gemini TTS models...');

let ttsSuccesses = 0;
for (const model of ttsModels) {
  try {
    const speechResponse = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: 'Say: Hello.' }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const audioBase64 = speechResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!audioBase64) {
      console.error(`TTS_FAIL [${model}]: no audio data returned`);
    } else {
      ttsSuccesses += 1;
      console.log(`TTS_OK [${model}]: received ${audioBase64.length} base64 chars`);
    }
  } catch (error) {
    console.error(`TTS_FAIL [${model}]: ${summarizeTtsError(error)}`);
  }
}

if (ttsSuccesses === 0) process.exitCode = 1;

console.log('Testing text model with direct REST fetch...');

try {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: 'Reply with only OK' }] }],
    }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error('REST_TEXT_FAIL:', response.status, payload?.error?.message || payload);
    process.exitCode = 1;
  } else {
    const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('').trim();
    console.log(`REST_TEXT_OK: ${text}`);
  }
} catch (error) {
  console.error('REST_TEXT_FAIL:', error?.message || error);
  if (error?.cause) console.error('REST_TEXT_CAUSE:', error.cause?.message || error.cause);
  process.exitCode = 1;
}
