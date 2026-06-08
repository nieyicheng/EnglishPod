export const GEMINI_VOICES = [
  'Zephyr',
  'Puck',
  'Charon',
  'Kore',
  'Fenrir',
  'Leda',
  'Orus',
  'Aoede',
  'Callirrhoe',
  'Autonoe',
  'Enceladus',
  'Iapetus',
  'Umbriel',
  'Algieba',
  'Despina',
  'Erinome',
  'Algenib',
  'Rasalgethi',
  'Laomedeia',
  'Achernar',
  'Alnilam',
  'Schedar',
  'Gacrux',
  'Pulcherrima',
  'Achird',
  'Zubenelgenubi',
  'Vindemiatrix',
  'Sadachbia',
  'Sadaltager',
  'Sulafat',
] as const;

export type GeminiVoice = (typeof GEMINI_VOICES)[number];

export interface SpeechPlayback {
  stop: () => void;
  finished: Promise<void>;
  failed?: Promise<void>;
}

interface SpeechOptions {
  persist?: boolean;
}

interface GeneratedSpeechResponse {
  audioBase64: string;
  sampleRate: number;
  modelUsed?: string;
}

const ttsCache = new Map<string, { url: string; lastUsed: number }>();
const MAX_TTS_CACHE = 200;
const AI_UNAVAILABLE_MESSAGE = 'AI 功能暂不可用：请在 .env.local 中设置 GEMINI_API_KEY 和 VITE_GEMINI_API_KEY，然后重启本地服务。';
const browserApiKey = import.meta.env?.VITE_GEMINI_API_KEY || '';
const GEMINI_REST_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const AUDIO_DB_NAME = 'englishpod-audio-cache-v1';
const AUDIO_STORE_NAME = 'audio';

export const speechCacheKeyFor = (text: string, voiceName: string) => `${voiceName}::${text}`;

const notifyProjectAudioCacheUpdated = (key: string) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('englishpod-audio-cache-updated', { detail: { key } }));
};

const touchCache = (key: string, url: string) => {
  ttsCache.set(key, { url, lastUsed: Date.now() });
  if (ttsCache.size <= MAX_TTS_CACHE) return;

  let oldestKey: string | null = null;
  let oldest = Number.MAX_SAFE_INTEGER;
  ttsCache.forEach((value, k) => {
    if (value.lastUsed < oldest) {
      oldest = value.lastUsed;
      oldestKey = k;
    }
  });

  if (!oldestKey) return;
  const evicted = ttsCache.get(oldestKey);
  if (evicted) URL.revokeObjectURL(evicted.url);
  ttsCache.delete(oldestKey);
};

const openAudioDb = (): Promise<IDBDatabase | null> => {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);

  return new Promise((resolve) => {
    const request = indexedDB.open(AUDIO_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(AUDIO_STORE_NAME)) {
        db.createObjectStore(AUDIO_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      console.warn('Failed to open audio cache database:', request.error);
      resolve(null);
    };
  });
};

const getPersistentAudioBlob = async (key: string): Promise<Blob | null> => {
  const db = await openAudioDb();
  if (!db) return null;

  return new Promise((resolve) => {
    const transaction = db.transaction(AUDIO_STORE_NAME, 'readonly');
    const request = transaction.objectStore(AUDIO_STORE_NAME).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => {
      console.warn('Failed to read cached audio:', request.error);
      resolve(null);
    };
    transaction.oncomplete = () => db.close();
    transaction.onerror = () => db.close();
  });
};

const savePersistentAudioBlob = async (key: string, blob: Blob) => {
  const db = await openAudioDb();
  if (!db) return;

  await new Promise<void>((resolve) => {
    const transaction = db.transaction(AUDIO_STORE_NAME, 'readwrite');
    transaction.objectStore(AUDIO_STORE_NAME).put(blob, key);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      console.warn('Failed to save cached audio:', transaction.error);
      db.close();
      resolve();
    };
  });
};

function base64ToWav(base64: string, sampleRate = 24000): Blob {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const buffer = new ArrayBuffer(44 + len);
  const view = new DataView(buffer);

  function writeString(offset: number, value: string) {
    for (let i = 0; i < value.length; i++) {
      view.setUint8(offset + i, value.charCodeAt(i));
    }
  }

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + len, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, len, true);

  const dataView = new Uint8Array(buffer, 44);
  for (let i = 0; i < len; i++) {
    dataView[i] = binaryString.charCodeAt(i);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

const blobToBase64 = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      resolve(result.includes(',') ? result.split(',')[1] : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

const getProjectCachedAudioUrl = async (key: string): Promise<string | null> => {
  try {
    const result = await postJson<{ url: string }>('/api/audio-cache-status', { key });
    return result.url || null;
  } catch {
    return null;
  }
};

export const checkSpeechCachedInProject = async (text: string, voiceName: GeminiVoice = 'Puck') => {
  const key = speechCacheKeyFor(text, voiceName);
  return Boolean(await getProjectCachedAudioUrl(key));
};

export const isSpeechCachedInProject = async (text: string, voiceName: GeminiVoice = 'Puck') => {
  const key = speechCacheKeyFor(text, voiceName);
  const cached = await checkSpeechCachedInProject(text, voiceName);
  if (cached) notifyProjectAudioCacheUpdated(key);
  return cached;
};

const saveProjectCachedAudio = async (key: string, blob: Blob): Promise<string | null> => {
  try {
    const audioBase64 = await blobToBase64(blob);
    const result = await postJson<{ url: string }>('/api/cache-audio', { key, audioBase64 });
    if (result.url) notifyProjectAudioCacheUpdated(key);
    return result.url || null;
  } catch (error) {
    console.warn('Failed to save project audio cache:', error);
    return null;
  }
};

async function postJson<T>(url: string, body: Record<string, unknown>): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || AI_UNAVAILABLE_MESSAGE);
  }

  return payload as T;
}

async function callGeminiRest(model: string, body: Record<string, unknown>) {
  if (!browserApiKey) throw new Error(AI_UNAVAILABLE_MESSAGE);

  const response = await fetch(`${GEMINI_REST_BASE}/${model}:generateContent?key=${encodeURIComponent(browserApiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload?.error?.message || payload?.error || `Gemini REST request failed with ${response.status}`;
    throw new Error(message);
  }

  return payload;
}

async function generateTextFromBrowser(prompt: string): Promise<string> {
  const payload = await callGeminiRest('gemini-2.5-flash', {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  return payload?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || '').join('') || '';
}

async function transcribeAudioFromBrowser(blob: Blob, targetText: string): Promise<string> {
  const audioBase64 = await blobToBase64(blob);
  const payload = await callGeminiRest('gemini-2.5-flash', {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Transcribe the learner's English speech. Return only the spoken English words, no explanation. Target sentence for context: ${targetText}`,
          },
          {
            inlineData: {
              mimeType: blob.type || 'audio/webm',
              data: audioBase64,
            },
          },
        ],
      },
    ],
  });

  return payload?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || '').join('').trim() || '';
}

async function generateSpeechFromBrowser(text: string, voiceName: GeminiVoice): Promise<GeneratedSpeechResponse> {
  const payload = await callGeminiRest('gemini-3.1-flash-tts-preview', {
    contents: [{ role: 'user', parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const audioBase64 = payload?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!audioBase64) throw new Error('Gemini TTS did not return audio data.');
  return { audioBase64, sampleRate: 24000 };
}

export async function generateText(prompt: string): Promise<string> {
  try {
    const result = await postJson<{ text: string }>('/api/generate-text', { prompt });
    return result.text || 'No response generated.';
  } catch (error) {
    console.error('Gemini text proxy error:', error);
    try {
      const result = await generateTextFromBrowser(prompt);
      return result || 'No response generated.';
    } catch (browserError) {
      console.error('Gemini browser text error:', browserError);
      return browserError instanceof Error ? browserError.message : AI_UNAVAILABLE_MESSAGE;
    }
  }
}

export async function transcribeAudio(blob: Blob, targetText: string): Promise<string> {
  try {
    const audioBase64 = await blobToBase64(blob);
    const result = await postJson<{ text: string }>('/api/transcribe-audio', {
      audioBase64,
      mimeType: blob.type || 'audio/webm',
      targetText,
    });
    return result.text || '';
  } catch (error) {
    console.error('Gemini transcription proxy error:', error);
    try {
      return await transcribeAudioFromBrowser(blob, targetText);
    } catch (browserError) {
      console.error('Gemini browser transcription error:', browserError);
      return '';
    }
  }
}

export async function generateSpeech(
  text: string,
  voiceName: GeminiVoice = 'Puck',
  options: SpeechOptions = {},
): Promise<string | null> {
  const cacheKey = speechCacheKeyFor(text, voiceName);
  const cached = ttsCache.get(cacheKey);
  if (cached && !options.persist) {
    cached.lastUsed = Date.now();
    return cached.url;
  }

  try {
    if (options.persist) {
      const projectCachedUrl = await getProjectCachedAudioUrl(cacheKey);
      if (projectCachedUrl) {
        touchCache(cacheKey, projectCachedUrl);
        notifyProjectAudioCacheUpdated(cacheKey);
        return projectCachedUrl;
      }

      const persistentBlob = await getPersistentAudioBlob(cacheKey);
      if (persistentBlob && persistentBlob.size > 44) {
        const projectCachedUrl = await saveProjectCachedAudio(cacheKey, persistentBlob);
        if (projectCachedUrl) {
          touchCache(cacheKey, projectCachedUrl);
          return projectCachedUrl;
        }
        const url = URL.createObjectURL(persistentBlob);
        touchCache(cacheKey, url);
        return url;
      }

      if (cached) {
        try {
          const cachedBlob = await fetch(cached.url).then((response) => {
            if (!response.ok) throw new Error(`Cached audio request failed with ${response.status}`);
            return response.blob();
          });
          if (cachedBlob.size > 44) {
            const projectCachedUrl = await saveProjectCachedAudio(cacheKey, cachedBlob);
            if (projectCachedUrl) {
              touchCache(cacheKey, projectCachedUrl);
              return projectCachedUrl;
            }
          }
        } catch {
          ttsCache.delete(cacheKey);
        }
      }
    }

    const result = await postJson<GeneratedSpeechResponse>('/api/generate-speech', {
      text,
      voiceName,
    });

    const wavBlob = base64ToWav(result.audioBase64, result.sampleRate || 24000);
    let projectCachedUrl: string | null = null;
    if (options.persist) {
      await savePersistentAudioBlob(cacheKey, wavBlob);
      projectCachedUrl = await saveProjectCachedAudio(cacheKey, wavBlob);
    }
    if (projectCachedUrl) {
      touchCache(cacheKey, projectCachedUrl);
      return projectCachedUrl;
    }
    const url = URL.createObjectURL(wavBlob);
    touchCache(cacheKey, url);
    return url;
  } catch (error) {
    console.error('Gemini speech proxy error:', error);
    return null;
  }
}

const voiceGenderHint: Partial<Record<GeminiVoice, 'male' | 'female'>> = {
  Puck: 'male',
  Charon: 'male',
  Fenrir: 'male',
  Orus: 'male',
  Enceladus: 'male',
  Iapetus: 'male',
  Algieba: 'male',
  Algenib: 'male',
  Rasalgethi: 'male',
  Alnilam: 'male',
  Achird: 'male',
  Sadaltager: 'male',
  Kore: 'female',
  Zephyr: 'female',
  Leda: 'female',
  Aoede: 'female',
  Callirrhoe: 'female',
  Autonoe: 'female',
  Umbriel: 'female',
  Despina: 'female',
  Erinome: 'female',
  Laomedeia: 'female',
  Achernar: 'female',
  Schedar: 'female',
  Gacrux: 'female',
  Pulcherrima: 'female',
  Zubenelgenubi: 'female',
  Vindemiatrix: 'female',
  Sadachbia: 'female',
  Sulafat: 'female',
};

function chooseBrowserVoice(voiceName: GeminiVoice): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;

  const englishVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : voices;
  const hint = voiceGenderHint[voiceName];
  const femalePattern = /(female|woman|samantha|victoria|karen|zira|susan|ava|kore|zephyr)/i;
  const malePattern = /(male|man|daniel|alex|david|fred|tom|puck|charon|fenrir)/i;

  return (
    pool.find((voice) => (hint === 'female' ? femalePattern.test(voice.name) : malePattern.test(voice.name))) ||
    pool.find((voice) => voice.lang.toLowerCase().startsWith('en-us')) ||
    pool[0]
  );
}

const applyAudioPlaybackSettings = (audio: HTMLAudioElement, playbackSpeed: number) => {
  audio.playbackRate = playbackSpeed || 1;

  if ('preservesPitch' in audio) {
    (audio as any).preservesPitch = true;
  } else if ('mozPreservesPitch' in audio) {
    (audio as any).mozPreservesPitch = true;
  } else if ('webkitPreservesPitch' in audio) {
    (audio as any).webkitPreservesPitch = true;
  }
};

const bustProjectCacheUrl = (audioUrl: string) =>
  audioUrl.startsWith('/audio-cache/') ? `${audioUrl}${audioUrl.includes('?') ? '&' : '?'}retry=${Date.now()}` : audioUrl;

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

async function createAudioPlayback(audioUrl: string, playbackSpeed: number): Promise<SpeechPlayback> {
  let audio: HTMLAudioElement | null = null;
  let stopped = false;
  let settled = false;
  let retried = false;
  let playbackStarted = false;
  let markFailed: (() => void) | null = null;
  let resolveFinished: (() => void) | null = null;

  const failed = new Promise<void>((resolve) => {
    markFailed = resolve;
  });
  const finished = new Promise<void>((resolve) => {
    resolveFinished = resolve;
  });

  const finish = () => {
    if (settled) return;
    settled = true;
    resolveFinished?.();
  };

  const start = async (url: string): Promise<void> => {
    audio = new Audio(url);
    applyAudioPlaybackSettings(audio, playbackSpeed);

    audio.onplaying = () => {
      playbackStarted = true;
    };
    audio.ontimeupdate = () => {
      if (audio && audio.currentTime > 0) playbackStarted = true;
    };
    audio.onended = finish;
    audio.onerror = async () => {
      if (playbackStarted) {
        finish();
        return;
      }

      if (!retried && !stopped) {
        retried = true;
        await wait(350);
        try {
          await start(bustProjectCacheUrl(audioUrl));
          return;
        } catch {
          // Fall through to the final failure path below.
        }
      }
      markFailed?.();
      finish();
    };

    try {
      await audio.play();
      playbackStarted = true;
    } catch (error) {
      if (!retried && !stopped) {
        retried = true;
        await wait(350);
        await start(bustProjectCacheUrl(audioUrl));
        return;
      }
      throw error;
    }
  };

  await start(audioUrl);

  return {
    stop: () => {
      stopped = true;
      audio?.pause();
      finish();
    },
    finished,
    failed,
  };
}

export function speakWithBrowser(
  text: string,
  voiceName: GeminiVoice = 'Puck',
  playbackSpeed = 1,
): SpeechPlayback | null {
  if (typeof window === 'undefined' || !window.speechSynthesis || !text.trim()) return null;

  const synth = window.speechSynthesis;
  synth.cancel();
  const voice = chooseBrowserVoice(voiceName);
  if (!voice) return null;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = Math.min(1.6, Math.max(0.75, playbackSpeed || 1));
  utterance.pitch = voiceGenderHint[voiceName] === 'female' ? 1.08 : 0.94;
  utterance.voice = voice;

  let settled = false;
  let markFailed: (() => void) | null = null;
  const failed = new Promise<void>((resolve) => {
    markFailed = resolve;
  });
  const finished = new Promise<void>((resolve) => {
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    utterance.onend = done;
    utterance.onerror = () => {
      markFailed?.();
      done();
    };
  });

  synth.speak(utterance);

  return {
    stop: () => {
      if (!settled) {
        settled = true;
        synth.cancel();
      }
    },
    finished,
    failed,
  };
}

export async function playSpeech(
  text: string,
  voiceName: GeminiVoice = 'Puck',
  playbackSpeed = 1,
  options: SpeechOptions = {},
): Promise<SpeechPlayback | null> {
  const audioUrl = await generateSpeech(text, voiceName, options);
  if (audioUrl) {
    return createAudioPlayback(audioUrl, playbackSpeed);
  }

  return speakWithBrowser(text, voiceName, playbackSpeed);
}
