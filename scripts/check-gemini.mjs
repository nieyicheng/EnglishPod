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
    model: 'gemini-2.5-flash',
    contents: [{ role: 'user', parts: [{ text: 'Reply with only OK' }] }],
  });

  console.log(`TEXT_OK: ${(textResponse.text || '').trim()}`);
} catch (error) {
  console.error('TEXT_FAIL:', error?.message || error);
  if (error?.cause) console.error('TEXT_CAUSE:', error.cause?.message || error.cause);
  process.exitCode = 1;
}

console.log('Testing Gemini TTS model...');

try {
  const speechResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-preview-tts',
    contents: [{ role: 'user', parts: [{ text: 'Hello, this is an EnglishPod voice test.' }] }],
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
    console.error('TTS_FAIL: no audio data returned');
    process.exitCode = 1;
  } else {
    console.log(`TTS_OK: received ${audioBase64.length} base64 chars`);
  }
} catch (error) {
  console.error('TTS_FAIL:', error?.message || error);
  if (error?.cause) console.error('TTS_CAUSE:', error.cause?.message || error.cause);
  process.exitCode = 1;
}

console.log('Testing text model with direct REST fetch...');

try {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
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
