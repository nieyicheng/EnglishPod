import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Gauge,
  GraduationCap,
  Highlighter,
  List,
  Loader2,
  Menu,
  MessageCircle,
  Mic,
  Play,
  RefreshCw,
  Sparkles,
  Star,
  StopCircle,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import { EPISODES_DATA } from './constants';
import { AudioPlayerButton, PatternPopup, RoleplayInterface, RoleplayState, VocabularyPopup } from './components/Components';
import { PatternItem, VocabularyItem } from './types';
import { checkSpeechCachedInProject, GEMINI_VOICES, GeminiVoice, generateSpeech, generateText, isSpeechCachedInProject, playSpeech, SpeechPlayback } from './services/geminiService';

type TabId = 'dialogue' | 'patterns' | 'vocab' | 'speaking' | 'roleplay' | 'quiz';

interface EpisodeProgress {
  viewed?: boolean;
  patterns?: boolean;
  speaking?: boolean;
  quiz?: boolean;
}

type ProgressMap = Record<string, EpisodeProgress>;

interface StudyGuideCacheEntry {
  promptVersion: number;
  text: string;
  updatedAt: string;
}

type StudyGuideCacheMap = Record<string, StudyGuideCacheEntry>;

interface SpeakingEpisodeProgress {
  scores: Record<number, number>;
  currentLine: number;
  completed: boolean;
}

type SpeakingProgressMap = Record<string, SpeakingEpisodeProgress>;
type EpisodeVoiceSettings = Record<string, Record<string, GeminiVoice>>;
type VoiceCacheSummary = Record<string, Partial<Record<GeminiVoice, { cached: number; total: number }>>>;

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<{ 0: { transcript: string }; isFinal?: boolean }> }) => void) | null;
  onerror: ((event?: { error?: string; message?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

type QuizItem =
  | {
      kind: 'vocab';
      prompt: string;
      answer: string;
      detail: string;
      options: string[];
    }
  | {
      kind: 'pattern';
      prompt: string;
      answer: string;
      detail: string;
      options: string[];
    };

const PROGRESS_KEY = 'englishpod-pilot-progress-v1';
const STUDY_GUIDE_CACHE_KEY = 'englishpod-study-guide-cache-v1';
const STUDY_GUIDE_PROMPT_VERSION = 3;
const SPEAKING_PROGRESS_KEY = 'englishpod-speaking-progress-v1';
const EPISODE_VOICE_SETTINGS_KEY = 'englishpod-episode-voice-settings-v1';
const DEFAULT_SPEAKER_VOICES: Record<string, GeminiVoice> = {
  A: 'Iapetus',
  B: 'Erinome',
};
const RESERVED_DEFAULT_VOICES = new Set<GeminiVoice>(['Iapetus', 'Erinome']);
const FALLBACK_SPEAKER_VOICES = GEMINI_VOICES.filter((voice) => !RESERVED_DEFAULT_VOICES.has(voice));

const isGeminiVoice = (value: unknown): value is GeminiVoice =>
  typeof value === 'string' && (GEMINI_VOICES as readonly string[]).includes(value);

const stableSpeakerVoice = (episodeId: string, speaker: string): GeminiVoice => {
  const explicitDefault = DEFAULT_SPEAKER_VOICES[speaker];
  if (explicitDefault) return explicitDefault;

  let hash = 0;
  const key = `${episodeId}:${speaker}`;
  for (let index = 0; index < key.length; index += 1) {
    hash = (hash * 31 + key.charCodeAt(index)) >>> 0;
  }
  return FALLBACK_SPEAKER_VOICES[hash % FALLBACK_SPEAKER_VOICES.length] || 'Kore';
};

const loadProgress = (): ProgressMap => {
  try {
    return JSON.parse(window.localStorage.getItem(PROGRESS_KEY) || '{}');
  } catch {
    return {};
  }
};

const saveProgress = (progress: ProgressMap) => {
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

const loadStudyGuideCache = (): StudyGuideCacheMap => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STUDY_GUIDE_CACHE_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object') return {};

    const cache: StudyGuideCacheMap = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([episodeId, entry]) => {
      if (!entry || typeof entry !== 'object') return;
      const candidate = entry as Partial<StudyGuideCacheEntry>;
      if (
        candidate.promptVersion === STUDY_GUIDE_PROMPT_VERSION &&
        typeof candidate.text === 'string' &&
        candidate.text.trim()
      ) {
        cache[episodeId] = {
          promptVersion: candidate.promptVersion,
          text: candidate.text,
          updatedAt: typeof candidate.updatedAt === 'string' ? candidate.updatedAt : '',
        };
      }
    });

    return cache;
  } catch {
    return {};
  }
};

const saveStudyGuideCache = (cache: StudyGuideCacheMap) => {
  try {
    window.localStorage.setItem(STUDY_GUIDE_CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.warn('Failed to save study guide cache:', error);
  }
};

const shouldCacheStudyGuide = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/(AI .*(暂不可用|失败)|No response generated|Gemini .*failed|request failed)/i.test(trimmed);
};

const loadSpeakingProgress = (): SpeakingProgressMap => {
  try {
    return JSON.parse(window.localStorage.getItem(SPEAKING_PROGRESS_KEY) || '{}');
  } catch {
    return {};
  }
};

const saveSpeakingEpisodeProgress = (episodeId: string, episodeProgress: SpeakingEpisodeProgress) => {
  const progress = loadSpeakingProgress();
  window.localStorage.setItem(
    SPEAKING_PROGRESS_KEY,
    JSON.stringify({
      ...progress,
      [episodeId]: episodeProgress,
    }),
  );
};

const loadEpisodeVoiceSettings = (): EpisodeVoiceSettings => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(EPISODE_VOICE_SETTINGS_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object') return {};

    const settings: EpisodeVoiceSettings = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([episodeId, voices]) => {
      if (!voices || typeof voices !== 'object') return;
      const episodeVoices: Record<string, GeminiVoice> = {};
      Object.entries(voices as Record<string, unknown>).forEach(([speaker, voice]) => {
        if (isGeminiVoice(voice)) episodeVoices[speaker] = voice;
      });
      if (Object.keys(episodeVoices).length > 0) settings[episodeId] = episodeVoices;
    });

    return settings;
  } catch {
    return {};
  }
};

const saveEpisodeVoiceSettings = (settings: EpisodeVoiceSettings) => {
  window.localStorage.setItem(EPISODE_VOICE_SETTINGS_KEY, JSON.stringify(settings));
};

const loadProjectVoiceSettings = async (): Promise<EpisodeVoiceSettings | null> => {
  try {
    const response = await fetch('/api/voice-settings');
    if (!response.ok) return null;
    const payload = await response.json();
    const rawSettings = payload?.settings;
    if (!rawSettings || typeof rawSettings !== 'object') return {};

    const settings: EpisodeVoiceSettings = {};
    Object.entries(rawSettings as Record<string, unknown>).forEach(([episodeId, voices]) => {
      if (!voices || typeof voices !== 'object') return;
      const episodeVoices: Record<string, GeminiVoice> = {};
      Object.entries(voices as Record<string, unknown>).forEach(([speaker, voice]) => {
        if (isGeminiVoice(voice)) episodeVoices[speaker] = voice;
      });
      if (Object.keys(episodeVoices).length > 0) settings[episodeId] = episodeVoices;
    });

    return settings;
  } catch {
    return null;
  }
};

const saveProjectVoiceSettings = async (settings: EpisodeVoiceSettings) => {
  try {
    await fetch('/api/voice-settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings }),
    });
  } catch {
    // LocalStorage still preserves the setting for the current browser.
  }
};

const shuffle = <T,>(items: T[]) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeSpeechText = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const mergeTranscript = (current: string, next: string) => {
  const cleanCurrent = current.replace(/\s+/g, ' ').trim();
  const cleanNext = next.replace(/\s+/g, ' ').trim();
  if (!cleanNext) return cleanCurrent;
  if (!cleanCurrent) return cleanNext;

  const currentWords = cleanCurrent.split(' ');
  const nextWords = cleanNext.split(' ');
  const maxOverlap = Math.min(currentWords.length, nextWords.length);

  for (let size = maxOverlap; size > 0; size -= 1) {
    const currentTail = currentWords.slice(-size).join(' ').toLowerCase();
    const nextHead = nextWords.slice(0, size).join(' ').toLowerCase();
    if (currentTail === nextHead) {
      return [...currentWords, ...nextWords.slice(size)].join(' ');
    }
  }

  if (cleanCurrent.toLowerCase().includes(cleanNext.toLowerCase())) return cleanCurrent;
  return `${cleanCurrent} ${cleanNext}`;
};

const similarityScore = (target: string, attempt: string) => {
  const targetWords = normalizeSpeechText(target).split(' ').filter(Boolean);
  const attemptWords = normalizeSpeechText(attempt).split(' ').filter(Boolean);
  if (targetWords.length === 0 || attemptWords.length === 0) return 0;

  const remaining = [...attemptWords];
  let matches = 0;
  targetWords.forEach((word) => {
    const index = remaining.indexOf(word);
    if (index >= 0) {
      matches += 1;
      remaining.splice(index, 1);
    }
  });

  return Math.round((matches / targetWords.length) * 100);
};

export default function EnglishPodApp() {
  const [currentEpisodeId, setCurrentEpisodeId] = useState(EPISODES_DATA[0].id);
  const [activeTab, setActiveTab] = useState<TabId>('dialogue');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hideKeywords, setHideKeywords] = useState(false);
  const [vocabularyPopup, setVocabularyPopup] = useState<{
    item: VocabularyItem;
    rect: { top: number; bottom: number; left: number };
  } | null>(null);
  const [patternPopup, setPatternPopup] = useState<{
    item: PatternItem;
    rect: { top: number; bottom: number; left: number };
  } | null>(null);
  const [hoveredDialoguePatternId, setHoveredDialoguePatternId] = useState<string | null>(null);
  const [pinnedDialoguePatternId, setPinnedDialoguePatternId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [quizIndex, setQuizIndex] = useState(0);
  const [wrongQuizChoices, setWrongQuizChoices] = useState<string[]>([]);
  const [correctQuizChoice, setCorrectQuizChoice] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [playingLineIndex, setPlayingLineIndex] = useState<number | null>(null);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [practiceAttempt, setPracticeAttempt] = useState('');
  const [interimAttempt, setInterimAttempt] = useState('');
  const [practiceRecordingUrl, setPracticeRecordingUrl] = useState<string | null>(null);
  const [speakingScores, setSpeakingScores] = useState<Record<number, number>>({});
  const [speakingCompleted, setSpeakingCompleted] = useState(false);
  const [showSpeakingCompletion, setShowSpeakingCompletion] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speechRecognitionStatus, setSpeechRecognitionStatus] = useState('Browser speech recognition idle');
  const [recordingSupported, setRecordingSupported] = useState(true);
  const [isCachingAudio, setIsCachingAudio] = useState(false);
  const [cacheProgress, setCacheProgress] = useState<{ cached: number; total: number; failed: number } | null>(null);
  const [studyGuideCache, setStudyGuideCache] = useState<StudyGuideCacheMap>(() => loadStudyGuideCache());
  const [episodeVoiceSettings, setEpisodeVoiceSettings] = useState<EpisodeVoiceSettings>(() => loadEpisodeVoiceSettings());
  const [voiceCacheSummary, setVoiceCacheSummary] = useState<VoiceCacheSummary>({});
  const [isLoadingVoiceCacheSummary, setIsLoadingVoiceCacheSummary] = useState(false);
  const [roleplayState, setRoleplayState] = useState<RoleplayState>({
    messages: [],
    userInput: '',
    isLoading: false,
    selectedRole: null,
    episodeId: EPISODES_DATA[0].id,
  });

  const currentEpisode = EPISODES_DATA.find((ep) => ep.id === currentEpisodeId) || EPISODES_DATA[0];
  const currentPatternsById = useMemo(
    () => new Map(currentEpisode.commonPatterns.map((pattern) => [pattern.id, pattern])),
    [currentEpisode],
  );
  const allVocabulary = useMemo(
    () => [...currentEpisode.vocabulary, ...(currentEpisode.supplementaryVocabulary || [])],
    [currentEpisode],
  );
  const highlightedVocabulary = useMemo(() => currentEpisode.vocabulary, [currentEpisode]);
  const activeDialoguePatternId = hoveredDialoguePatternId || pinnedDialoguePatternId;
  const currentEpisodeSpeakers = useMemo(
    () => Array.from(new Set(currentEpisode.dialogue.map((line) => line.speaker))).sort(),
    [currentEpisode],
  );
  const getSpeakerVoice = (speaker: string, episodeId = currentEpisode.id): GeminiVoice =>
    episodeVoiceSettings[episodeId]?.[speaker] || stableSpeakerVoice(episodeId, speaker);
  const cachedStudyGuide = studyGuideCache[currentEpisode.id]?.text || null;
  const updateSpeakerVoice = (speaker: string, voice: GeminiVoice) => {
    setEpisodeVoiceSettings((prev) => {
      const next = {
        ...prev,
        [currentEpisode.id]: {
          ...(prev[currentEpisode.id] || {}),
          [speaker]: voice,
        },
      };
      saveEpisodeVoiceSettings(next);
      saveProjectVoiceSettings(next);
      setCacheProgress(null);
      return next;
    });
  };
  const randomizeEpisodeVoices = () => {
    const voices = shuffle([...GEMINI_VOICES]);
    const episodeVoices = currentEpisodeSpeakers.reduce<Record<string, GeminiVoice>>((next, speaker, index) => {
      next[speaker] = voices[index % voices.length];
      return next;
    }, {});

    setEpisodeVoiceSettings((prev) => {
      const next = {
        ...prev,
        [currentEpisode.id]: episodeVoices,
      };
      saveEpisodeVoiceSettings(next);
      saveProjectVoiceSettings(next);
      setCacheProgress(null);
      return next;
    });
  };
  const resetEpisodeVoices = () => {
    setEpisodeVoiceSettings((prev) => {
      const next = { ...prev };
      delete next[currentEpisode.id];
      saveEpisodeVoiceSettings(next);
      saveProjectVoiceSettings(next);
      setCacheProgress(null);
      return next;
    });
  };
  const mainRef = useRef<HTMLElement | null>(null);
  const playAllStoppedRef = useRef(false);
  const currentPlaybackRef = useRef<SpeechPlayback | null>(null);
  const speakingPlaybackRef = useRef<SpeechPlayback | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordingChunksRef = useRef<Blob[]>([]);
  const recordingUrlRef = useRef<string | null>(null);
  const recordingAudioRef = useRef<HTMLAudioElement | null>(null);
  const practiceLineRef = useRef(currentEpisode.dialogue[0]);
  const patternHoverClearTimerRef = useRef<number | null>(null);
  const voiceCacheRefreshTimerRef = useRef<number | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const silenceSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const silenceAnalyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const isRecordingRef = useRef(false);

  const updateEpisodeProgress = (episodeId: string, patch: EpisodeProgress) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [episodeId]: {
          ...(prev[episodeId] || {}),
          ...patch,
        },
      };
      saveProgress(next);
      return next;
    });
  };

  useEffect(() => {
    if (activeTab === 'dialogue') updateEpisodeProgress(currentEpisodeId, { viewed: true });
    if (activeTab === 'patterns') updateEpisodeProgress(currentEpisodeId, { patterns: true });
    if (activeTab === 'speaking') updateEpisodeProgress(currentEpisodeId, { speaking: true });
  }, [activeTab, currentEpisodeId]);

  useEffect(() => {
    let cancelled = false;

    const syncProjectVoiceSettings = async () => {
      const projectSettings = await loadProjectVoiceSettings();
      if (cancelled || !projectSettings) return;
      setEpisodeVoiceSettings(projectSettings);
      saveEpisodeVoiceSettings(projectSettings);
    };

    syncProjectVoiceSettings();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const savedSpeakingProgress = loadSpeakingProgress()[currentEpisodeId];
    const restoredPracticeIndex = Math.min(
      Math.max(0, savedSpeakingProgress?.currentLine ?? 0),
      Math.max(0, currentEpisode.dialogue.length - 1),
    );

    setAnalysis(null);
    setVocabularyPopup(null);
    setPatternPopup(null);
    setHoveredDialoguePatternId(null);
    setPinnedDialoguePatternId(null);
    setQuizIndex(0);
    setWrongQuizChoices([]);
    setCorrectQuizChoice(null);
    setCacheProgress(null);
    setPracticeIndex(restoredPracticeIndex);
    setPracticeAttempt('');
    setSpeakingScores(savedSpeakingProgress?.scores || {});
    setSpeakingCompleted(savedSpeakingProgress?.completed || false);
    setShowSpeakingCompletion(savedSpeakingProgress?.completed || false);
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    recordingUrlRef.current = null;
    setPracticeRecordingUrl(null);
    stopPlayAll();
    setRoleplayState({
      messages: [],
      userInput: '',
      isLoading: false,
      selectedRole: null,
      episodeId: currentEpisodeId,
    });
    mainRef.current?.scrollTo({ top: 0 });
  }, [currentEpisodeId, currentEpisode.dialogue.length]);

  useEffect(() => {
    let cancelled = false;

    const refreshVoiceCacheSummary = async (showLoading = true) => {
      if (showLoading) setIsLoadingVoiceCacheSummary(true);
      const next: VoiceCacheSummary = {};

      for (const speaker of currentEpisodeSpeakers) {
        const speakerLines = currentEpisode.dialogue.filter((line) => line.speaker === speaker);
        const voiceStatuses = await Promise.all(
          GEMINI_VOICES.map(async (voice) => {
            const cachedChecks = await Promise.all(speakerLines.map((line) => checkSpeechCachedInProject(line.text, voice)));
            return [
              voice,
              {
                cached: cachedChecks.filter(Boolean).length,
                total: speakerLines.length,
              },
            ] as const;
          }),
        );

        if (cancelled) return;
        next[speaker] = {};
        voiceStatuses.forEach(([voice, status]) => {
          if (status.cached > 0) next[speaker][voice] = status;
        });
      }

      if (!cancelled) {
        setVoiceCacheSummary(next);
        if (showLoading) setIsLoadingVoiceCacheSummary(false);
      }
    };

    const scheduleRefresh = () => {
      if (voiceCacheRefreshTimerRef.current) window.clearTimeout(voiceCacheRefreshTimerRef.current);
      voiceCacheRefreshTimerRef.current = window.setTimeout(() => {
        voiceCacheRefreshTimerRef.current = null;
        refreshVoiceCacheSummary(false);
      }, 250);
    };

    refreshVoiceCacheSummary();
    window.addEventListener('englishpod-audio-cache-updated', scheduleRefresh);

    return () => {
      cancelled = true;
      if (voiceCacheRefreshTimerRef.current) {
        window.clearTimeout(voiceCacheRefreshTimerRef.current);
        voiceCacheRefreshTimerRef.current = null;
      }
      window.removeEventListener('englishpod-audio-cache-updated', scheduleRefresh);
    };
  }, [currentEpisode.id, currentEpisode.dialogue, currentEpisodeSpeakers]);

  useEffect(() => {
    const closeLearningPopups = () => {
      setVocabularyPopup(null);
      setPatternPopup(null);
      setPinnedDialoguePatternId(null);
    };
    document.addEventListener('mousedown', closeLearningPopups);
    return () => document.removeEventListener('mousedown', closeLearningPopups);
  }, []);

  useEffect(() => {
    return () => {
      if (patternHoverClearTimerRef.current) window.clearTimeout(patternHoverClearTimerRef.current);
      stopSilenceDetection();
      recorderRef.current?.stream.getTracks().forEach((track) => track.stop());
      recordingAudioRef.current?.pause();
      if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    };
  }, []);

  const quizItems = useMemo<QuizItem[]>(() => {
    const vocabItems = allVocabulary.map((item) => {
      const others = allVocabulary.filter((candidate) => candidate.term !== item.term);
      return {
        kind: 'vocab' as const,
        prompt: item.def,
        answer: item.term,
        detail: item.type || 'Vocabulary',
        options: shuffle([item.term, ...shuffle(others).slice(0, 2).map((candidate) => candidate.term)]),
      };
    });

    const patternItems = currentEpisode.commonPatterns.map((pattern) => {
      const others = currentEpisode.commonPatterns.filter((candidate) => candidate.id !== pattern.id);
      return {
        kind: 'pattern' as const,
        prompt: `${pattern.meaningZh} ${pattern.usageZh}`,
        answer: pattern.text,
        detail: pattern.tags.join(' / '),
        options: shuffle([pattern.text, ...shuffle(others).slice(0, 2).map((candidate) => candidate.text)]),
      };
    });

    return shuffle([...vocabItems, ...patternItems]);
  }, [allVocabulary, currentEpisode]);

  const activeQuizItem = quizItems[quizIndex];
  const quizComplete = quizIndex >= quizItems.length;
  const progressPercent = quizItems.length > 0 ? Math.round((Math.min(quizIndex + 1, quizItems.length) / quizItems.length) * 100) : 0;
  const practiceLine = currentEpisode.dialogue[practiceIndex] || currentEpisode.dialogue[0];
  const practiceScore = practiceAttempt ? similarityScore(practiceLine.text, practiceAttempt) : null;
  const displayedPracticeScore = practiceScore ?? speakingScores[practiceIndex] ?? null;
  const canGoToPreviousPracticeLine = practiceIndex > 0 && !isListening;
  const canGoToNextPracticeLine =
    !isListening &&
    (speakingCompleted
      ? practiceIndex < currentEpisode.dialogue.length - 1
      : Boolean(practiceRecordingUrl && practiceScore !== null && practiceScore >= 80));
  const speakingAverageScore = Math.round(
    Object.values(speakingScores).reduce((total, score) => total + score, 0) / Math.max(1, currentEpisode.dialogue.length),
  );
  const SpeechRecognitionConstructor = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : undefined;

  useEffect(() => {
    practiceLineRef.current = practiceLine;
  }, [practiceLine]);

  useEffect(() => {
    if (practiceScore === null) return;
    setSpeakingScores((prev) => {
      const next = { ...prev, [practiceIndex]: practiceScore };
      saveSpeakingEpisodeProgress(currentEpisodeId, {
        scores: next,
        currentLine: practiceIndex,
        completed: speakingCompleted,
      });
      return next;
    });
  }, [currentEpisodeId, practiceIndex, practiceScore, speakingCompleted]);

  useEffect(() => {
    if (activeTab !== 'speaking' || !practiceLine) {
      speakingPlaybackRef.current?.stop();
      speakingPlaybackRef.current = null;
      return;
    }

    let cancelled = false;
    const playPracticeLine = async () => {
      speakingPlaybackRef.current?.stop();
      const voice = getSpeakerVoice(practiceLine.speaker);
      const playback = await playSpeech(practiceLine.text, voice, playbackSpeed, { persist: true });
      if (cancelled) {
        playback?.stop();
        return;
      }
      speakingPlaybackRef.current = playback;
    };

    playPracticeLine();

    return () => {
      cancelled = true;
      speakingPlaybackRef.current?.stop();
      speakingPlaybackRef.current = null;
    };
  }, [activeTab, currentEpisodeId, practiceIndex, playbackSpeed, episodeVoiceSettings]);

  useEffect(() => {
    if (quizComplete && quizItems.length > 0) updateEpisodeProgress(currentEpisodeId, { quiz: true });
  }, [quizComplete, quizItems.length, currentEpisodeId]);

  const handleAnalysis = async () => {
    if (analysis || isAnalyzing) return;
    if (cachedStudyGuide) {
      setAnalysis(cachedStudyGuide);
      return;
    }

    setIsAnalyzing(true);
    const prompt = `You are an English tutor for Chinese learners.

Episode title:
${currentEpisode.title}

Dialogue:
${JSON.stringify(currentEpisode.dialogue)}

Common patterns:
${JSON.stringify(currentEpisode.commonPatterns)}

Create a compact study guide for this episode.

Main goal:
Help a Chinese learner notice, understand, and practice all useful spoken American English patterns from this episode.

Output format:

**1. Scene in one sentence**
Write one natural English sentence that summarizes the real-life situation in this episode.

**2. Useful spoken patterns**
Extract all useful spoken English patterns from the dialogue and commonPatterns.
Do not limit the number to 3.
Include every pattern that is useful, reusable, and natural in daily American English.
Skip very basic single words unless they are part of a useful phrase.

For each pattern, include:

**Pattern:** the English phrase or sentence pattern
**Meaning:** explain the meaning in simple English
**When to use it:** explain the situation in simple English
**Examples:** give 2-3 natural American English examples

Rules for examples:
- Examples should be short and useful in daily life.
- Examples should sound like casual spoken American English.
- Do not translate the examples into Chinese.
- Avoid stiff textbook sentences.
- Use contractions when natural, such as I'm, you're, don't, I'll.

**3. Common Chinese learner mistakes**
Point out 1-3 likely mistakes Chinese learners may make when using these patterns.
For each one, include:
- The unnatural version
- The natural version
- A short explanation in Chinese

**4. Self-talk practice**
Create 5 short self-talk sentences using the key patterns from this episode.
The sentences should be useful for daily life and easy to say out loud.
Do not translate them into Chinese.

Rules:
- Keep the guide concise.
- Use mostly simple English.
- Use Chinese only when explaining Chinese learner mistakes.
- Focus on chunks and real usage, not grammar theory.
- Do not include a "今日使用提醒" section.
- Do not use horizontal lines like "---".
- Do not add extra sections.
- Keep the guide short and easy to review.
- Do not invent content unrelated to the episode.
- Use clean markdown with bold section headings.`;
    try {
      const result = await generateText(prompt);
      setAnalysis(result);
      if (shouldCacheStudyGuide(result)) {
        setStudyGuideCache((prev) => {
          const next = {
            ...prev,
            [currentEpisode.id]: {
              promptVersion: STUDY_GUIDE_PROMPT_VERSION,
              text: result,
              updatedAt: new Date().toISOString(),
            },
          };
          saveStudyGuideCache(next);
          return next;
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const formatAnalysisHtml = (value: string) => {
    const escaped = value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    let isInExamples = false;
    return escaped
      .split('\n')
      .map((line) => {
        if (/^\*\*Pattern:\*\*/.test(line)) {
          isInExamples = false;
          return line.replace(/\*\*(Pattern:)\*\*(.*)/, '<strong class="text-base font-extrabold text-teal-800">$1</strong><span class="text-base font-bold text-slate-900">$2</span>');
        }

        if (/^\*\*Examples:\*\*/.test(line)) {
          isInExamples = true;
          return line.replace(/\*\*(Examples:)\*\*/, '<strong class="text-base font-extrabold text-teal-800">$1</strong>');
        }

        if (/^\*\*(Meaning|When to use it):\*\*/.test(line) || /^\*\*\d+\./.test(line)) {
          isInExamples = false;
        }

        const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        if (isInExamples && formattedLine.trim().startsWith('* ')) {
          return `<span class="text-base font-medium text-slate-800">${formattedLine}</span>`;
        }

        return formattedLine;
      })
      .join('<br />');
  };

  const maskVocabulary = (text: string) => {
    if (!hideKeywords) return text;
    let masked = text;
    currentEpisode.vocabulary.forEach((vocab) => {
      [vocab.term, ...(vocab.dialogueForms || [])].forEach((form) => {
        masked = masked.replace(new RegExp(escapeRegExp(form), 'gi'), '???');
      });
    });
    return masked;
  };

  const renderLearningText = (
    text: string,
    patternIds?: string[],
    patternStyle: 'filled' | 'outline' | 'none' = 'filled',
    focusedPatternId?: string | null,
  ) => {
    const patternIdsToRender = patternStyle === 'outline'
      ? focusedPatternId && patternIds?.includes(focusedPatternId)
        ? [focusedPatternId]
        : []
      : patternIds || [];
    const patterns = patternStyle !== 'none'
      ? patternIdsToRender
          .map((id) => currentPatternsById.get(id))
          .filter((pattern): pattern is PatternItem => Boolean(pattern))
          .sort((a, b) => b.text.length - a.text.length)
      : [];

    type PatternRange = { start: number; end: number; pattern: PatternItem };
    type VocabularyRange = { start: number; end: number; vocabulary: VocabularyItem };
    type HighlightRange =
      | (PatternRange & { kind: 'pattern' })
      | (VocabularyRange & { kind: 'vocabulary' });

    const patternRanges: PatternRange[] = [];
    const vocabularyRanges: VocabularyRange[] = [];
    const lower = text.toLowerCase();
    const overlapsRange = <T extends { start: number; end: number }>(ranges: T[], start: number, end: number) =>
      ranges.some((range) => start < range.end && end > range.start);
    const hasWordBoundaries = (start: number, end: number) => {
      const before = start > 0 ? lower[start - 1] : '';
      const after = end < lower.length ? lower[end] : '';
      return !/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after);
    };

    patterns.forEach((pattern) => {
      const form = pattern.text.toLowerCase();
      let start = lower.indexOf(form);
      while (start >= 0) {
        const end = start + form.length;
        if (!overlapsRange(patternRanges, start, end)) patternRanges.push({ start, end, pattern });
        start = lower.indexOf(form, start + form.length);
      }
    });

    highlightedVocabulary
      .flatMap((vocabulary) =>
        [vocabulary.term, ...(vocabulary.dialogueForms || [])].map((form) => ({
          vocabulary,
          form,
        })),
      )
      .sort((a, b) => b.form.length - a.form.length)
      .forEach(({ vocabulary, form }) => {
        const lowerForm = form.toLowerCase();
        let start = lower.indexOf(lowerForm);
        while (start >= 0) {
          const end = start + lowerForm.length;
          const blockedByFilledPattern = patternStyle === 'filled' && overlapsRange(patternRanges, start, end);
          if (hasWordBoundaries(start, end) && !blockedByFilledPattern && !overlapsRange(vocabularyRanges, start, end)) {
            vocabularyRanges.push({ start, end, vocabulary });
          }
          start = lower.indexOf(lowerForm, start + lowerForm.length);
        }
      });

    if (patternStyle === 'outline') {
      if (patternRanges.length === 0 && vocabularyRanges.length === 0) return maskVocabulary(text);

      const sortedPatternRanges = [...patternRanges].sort((a, b) => a.start - b.start);
      const sortedVocabularyRanges = [...vocabularyRanges].sort((a, b) => a.start - b.start);
      const parts: React.ReactNode[] = [];

      const openVocabularyPopup = (event: React.MouseEvent<HTMLElement>, vocabulary: VocabularyItem) => {
        event.stopPropagation();
        const rect = event.currentTarget.getBoundingClientRect();
        setPatternPopup(null);
        setVocabularyPopup({
          item: vocabulary,
          rect: { top: rect.top, bottom: rect.bottom, left: rect.left },
        });
      };

      const renderVocabularySegments = (start: number, end: number, keyPrefix: string, suppressVocabularyHighlight = false) => {
        const segmentParts: React.ReactNode[] = [];
        let segmentCursor = start;
        sortedVocabularyRanges
          .filter((range) => range.start >= start && range.end <= end)
          .forEach((range, index) => {
            if (range.start > segmentCursor) segmentParts.push(maskVocabulary(text.slice(segmentCursor, range.start)));
            const highlightedText = text.slice(range.start, range.end);
            if (suppressVocabularyHighlight) {
              segmentParts.push(
                <button
                  key={`${keyPrefix}-vocab-${index}`}
                  type="button"
                  tabIndex={-1}
                  className="pointer-events-none rounded bg-transparent px-1 py-0.5 font-semibold text-inherit ring-1 ring-transparent"
                  aria-hidden="true"
                >
                  {hideKeywords ? '???' : highlightedText}
                </button>,
              );
            } else if (hideKeywords) {
              segmentParts.push(
                <span key={`${keyPrefix}-vocab-${index}`} className="rounded bg-teal-100 px-1 py-0.5 font-semibold text-teal-900 ring-1 ring-teal-200">
                  ???
                </span>,
              );
            } else {
              segmentParts.push(
                <button
                  key={`${keyPrefix}-vocab-${index}`}
                  type="button"
                  className="rounded bg-teal-100 px-1 py-0.5 font-semibold text-teal-900 ring-1 ring-teal-200 hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  title={`${range.vocabulary.type}: ${range.vocabulary.def}`}
                  onClick={(event) => openVocabularyPopup(event, range.vocabulary)}
                >
                  {highlightedText}
                </button>,
              );
            }
            segmentCursor = range.end;
          });
        if (segmentCursor < end) segmentParts.push(maskVocabulary(text.slice(segmentCursor, end)));
        return segmentParts;
      };

      let cursor = 0;
      sortedPatternRanges.forEach((range, index) => {
        if (range.start > cursor) parts.push(...renderVocabularySegments(cursor, range.start, `gap-${index}`));

        parts.push(
          <span
            key={`${range.pattern.id}-${range.start}-${range.end}`}
            className="box-decoration-clone rounded text-inherit outline outline-1 -outline-offset-1 outline-amber-300 shadow-[0_0_0_1px_rgba(252,211,77,0.35)] transition-colors hover:bg-amber-50 focus:outline-2 focus:outline-amber-400"
            title={`${range.pattern.meaningZh} - ${range.pattern.usageZh}`}
          >
            {renderVocabularySegments(range.start, range.end, `pattern-${index}`, true)}
          </span>,
        );
        cursor = range.end;
      });

      if (cursor < text.length) parts.push(...renderVocabularySegments(cursor, text.length, 'tail'));

      return parts;
    }

    const ranges: HighlightRange[] = [
      ...patternRanges.map((range) => ({ ...range, kind: 'pattern' as const })),
      ...vocabularyRanges.map((range) => ({ ...range, kind: 'vocabulary' as const })),
    ];
    if (ranges.length === 0) return maskVocabulary(text);
    ranges.sort((a, b) => a.start - b.start);

    const parts: React.ReactNode[] = [];
    let cursor = 0;
    ranges.forEach((range, index) => {
      if (range.start > cursor) parts.push(maskVocabulary(text.slice(cursor, range.start)));
      const highlightedText = text.slice(range.start, range.end);

      if (range.kind === 'pattern') {
        parts.push(
          <span
            key={`${range.pattern.id}-${index}`}
            className="rounded bg-amber-100 px-1 py-0.5 font-semibold text-amber-900 ring-1 ring-amber-200"
            title={`${range.pattern.meaningZh} - ${range.pattern.usageZh}`}
          >
            {maskVocabulary(highlightedText)}
          </span>,
        );
      } else if (hideKeywords) {
        parts.push(
          <span key={`${range.vocabulary.term}-${index}`} className="rounded bg-teal-100 px-1 py-0.5 font-semibold text-teal-900 ring-1 ring-teal-200">
            ???
          </span>,
        );
      } else {
        parts.push(
          <button
            key={`${range.vocabulary.term}-${index}`}
            type="button"
            className="rounded bg-teal-100 px-1 py-0.5 font-semibold text-teal-900 ring-1 ring-teal-200 hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
            title={`${range.vocabulary.type}: ${range.vocabulary.def}`}
            onClick={(event) => {
              event.stopPropagation();
              const rect = event.currentTarget.getBoundingClientRect();
              setPatternPopup(null);
              setVocabularyPopup({
                item: range.vocabulary,
                rect: { top: rect.top, bottom: rect.bottom, left: rect.left },
              });
            }}
          >
            {highlightedText}
          </button>,
        );
      }
      cursor = range.end;
    });
    if (cursor < text.length) parts.push(maskVocabulary(text.slice(cursor)));

    return parts;
  };

  const renderPatternChips = (patternIds?: string[]) => {
    const patterns = (patternIds || [])
      .map((id) => currentPatternsById.get(id))
      .filter((pattern): pattern is PatternItem => Boolean(pattern));
    if (patterns.length === 0) return null;

    const focusPatternChip = (patternId: string) => {
      if (patternHoverClearTimerRef.current) window.clearTimeout(patternHoverClearTimerRef.current);
      patternHoverClearTimerRef.current = null;
      setHoveredDialoguePatternId(patternId);
    };

    const clearPatternChipFocusSoon = (patternId: string) => {
      if (patternHoverClearTimerRef.current) window.clearTimeout(patternHoverClearTimerRef.current);
      patternHoverClearTimerRef.current = window.setTimeout(() => {
        setHoveredDialoguePatternId((currentId) => (currentId === patternId ? null : currentId));
        patternHoverClearTimerRef.current = null;
      }, 160);
    };

    return (
      <div className="mt-3 flex flex-wrap gap-2 border-t border-gray-100 pt-3">
        {patterns.map((pattern) => (
          <button
            key={pattern.id}
            type="button"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
              activeDialoguePatternId === pattern.id
                ? 'bg-amber-100 text-amber-900 ring-amber-300'
                : 'bg-amber-50 text-amber-800 ring-amber-200 hover:bg-amber-100'
            }`}
            title={`${pattern.meaningZh} - 点击查看句式解释`}
            onMouseEnter={() => focusPatternChip(pattern.id)}
            onMouseLeave={() => clearPatternChipFocusSoon(pattern.id)}
            onClick={(event) => {
              event.stopPropagation();
              if (patternHoverClearTimerRef.current) window.clearTimeout(patternHoverClearTimerRef.current);
              patternHoverClearTimerRef.current = null;
              const rect = event.currentTarget.getBoundingClientRect();
              setVocabularyPopup(null);
              setPinnedDialoguePatternId(pattern.id);
              setPatternPopup({
                item: pattern,
                rect: { top: rect.top, bottom: rect.bottom, left: rect.left },
              });
            }}
          >
            <Highlighter size={12} />
            {pattern.text}
          </button>
        ))}
      </div>
    );
  };

  const selectEpisode = (episodeId: string) => {
    setCurrentEpisodeId(episodeId);
    setActiveTab('dialogue');
    setSidebarOpen(false);
  };

  const progressCount = (episodeId: string) => {
    const item = progress[episodeId] || {};
    return [item.viewed, item.patterns, item.speaking, item.quiz].filter(Boolean).length;
  };

  const stopPlayAll = () => {
    playAllStoppedRef.current = true;
    currentPlaybackRef.current?.stop();
    currentPlaybackRef.current = null;
    setIsPlayingAll(false);
    setPlayingLineIndex(null);
  };

  const playAllDialogue = async () => {
    if (isPlayingAll) {
      stopPlayAll();
      return;
    }

    playAllStoppedRef.current = false;
    setIsPlayingAll(true);

    for (let index = 0; index < currentEpisode.dialogue.length; index += 1) {
      if (playAllStoppedRef.current) break;

      const line = currentEpisode.dialogue[index];
      setPlayingLineIndex(index);
      const voice = getSpeakerVoice(line.speaker);
      currentPlaybackRef.current = await playSpeech(line.text, voice, playbackSpeed, { persist: true });
      await currentPlaybackRef.current?.finished;
      await new Promise((resolve) => window.setTimeout(resolve, 250));
    }

    if (!playAllStoppedRef.current) stopPlayAll();
  };

  const stopSilenceDetection = () => {
    if (silenceTimerRef.current) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    silenceSourceRef.current?.disconnect();
    silenceAnalyserRef.current?.disconnect();
    silenceSourceRef.current = null;
    silenceAnalyserRef.current = null;
    audioContextRef.current?.close().catch(() => undefined);
    audioContextRef.current = null;
  };

  const startSilenceDetection = (stream: MediaStream) => {
    stopSilenceDetection();

    const AudioContextConstructor = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextConstructor) return;

    const audioContext = new AudioContextConstructor();
    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 1024;
    source.connect(analyser);

    audioContextRef.current = audioContext;
    silenceSourceRef.current = source;
    silenceAnalyserRef.current = analyser;

    const data = new Uint8Array(analyser.fftSize);
    const silenceThreshold = 8;
    const silenceMs = 3000;

    const detect = () => {
      analyser.getByteTimeDomainData(data);
      let total = 0;
      for (const value of data) {
        const centered = value - 128;
        total += centered * centered;
      }
      const rms = Math.sqrt(total / data.length);

      if (rms < silenceThreshold) {
        if (!silenceTimerRef.current) {
          silenceTimerRef.current = window.setTimeout(() => {
            stopListening();
          }, silenceMs);
        }
      } else if (silenceTimerRef.current) {
        window.clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }

      animationFrameRef.current = window.requestAnimationFrame(detect);
    };

    detect();
  };

  const startListening = async () => {
    if (!SpeechRecognitionConstructor) {
      setSpeechSupported(false);
    }

    speakingPlaybackRef.current?.stop();
    recordingAudioRef.current?.pause();
    recognitionRef.current?.stop();
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    stopSilenceDetection();
    isRecordingRef.current = false;
    setPracticeAttempt('');
    setInterimAttempt('');
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    recordingUrlRef.current = null;
    setPracticeRecordingUrl(null);
    if (SpeechRecognitionConstructor) setSpeechSupported(true);

    let stream: MediaStream | null = null;

    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setRecordingSupported(false);
      } else {
        setRecordingSupported(true);
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        recordingChunksRef.current = [];
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) recordingChunksRef.current.push(event.data);
        };
        recorder.onstop = () => {
          stopSilenceDetection();
          stream.getTracks().forEach((track) => track.stop());
          const blob = new Blob(recordingChunksRef.current, { type: recorder.mimeType || 'audio/webm' });
          if (blob.size > 0) {
            const url = URL.createObjectURL(blob);
            recordingUrlRef.current = url;
            setPracticeRecordingUrl(url);
            const audio = new Audio(url);
            recordingAudioRef.current = audio;
            audio.play().catch((error) => console.warn('Failed to autoplay recording:', error));
          }
        };
        recorderRef.current = recorder;
        recorder.start();
        startSilenceDetection(stream);
      }
    } catch (error) {
      console.error('Recording failed:', error);
      setRecordingSupported(false);
      setIsListening(false);
      return;
    }

    isRecordingRef.current = true;
    setIsListening(true);

    if (!SpeechRecognitionConstructor) {
      return;
    }

    const createRecognition = () => {
      const recognition = new SpeechRecognitionConstructor();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.onresult = (event) => {
        const results = Array.from(event.results);
        const finalTranscript = results
          .filter((result) => result.isFinal)
          .map((result) => result[0]?.transcript || '')
          .join(' ')
          .trim();
        const interimTranscript = results
          .filter((result) => !result.isFinal)
          .map((result) => result[0]?.transcript || '')
          .join(' ')
          .trim();

        if (finalTranscript) {
          setPracticeAttempt((prev) => mergeTranscript(prev, finalTranscript));
          setInterimAttempt('');
          setSpeechRecognitionStatus('Browser recognition captured text');
        } else if (interimTranscript) {
          setInterimAttempt(interimTranscript);
          setSpeechRecognitionStatus('Browser recognition listening');
        }
      };
      recognition.onerror = (event) => {
        setSpeechRecognitionStatus(`Browser recognition issue: ${event?.error || event?.message || 'unknown'}`);
      };
      recognition.onend = () => {
        if (!isRecordingRef.current) return;
        setSpeechRecognitionStatus('Browser recognition restarting after pause');
        window.setTimeout(() => {
          if (!isRecordingRef.current) return;
          const nextRecognition = createRecognition();
          recognitionRef.current = nextRecognition;
          try {
            nextRecognition.start();
          } catch {
            setSpeechRecognitionStatus('Browser recognition could not restart');
          }
        }, 250);
      };
      return recognition;
    };

    const recognition = createRecognition();
    recognitionRef.current = recognition;
    isRecordingRef.current = true;
    setSpeechRecognitionStatus('Browser recognition listening');
    try {
      recognition.start();
    } catch {
      setSpeechRecognitionStatus('Browser recognition could not start');
    }
  };

  const stopListening = () => {
    isRecordingRef.current = false;
    recognitionRef.current?.stop();
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop();
    }
    stopSilenceDetection();
    setIsListening(false);
  };

  const nextPracticeLine = () => {
    if (!canGoToNextPracticeLine) return;
    recordingAudioRef.current?.pause();

    if (speakingCompleted) {
      setPracticeAttempt('');
      setInterimAttempt('');
      if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
      recordingUrlRef.current = null;
      setPracticeRecordingUrl(null);
      const nextIndex = Math.min(practiceIndex + 1, currentEpisode.dialogue.length - 1);
      setPracticeIndex(nextIndex);
      saveSpeakingEpisodeProgress(currentEpisodeId, {
        scores: speakingScores,
        currentLine: nextIndex,
        completed: true,
      });
      return;
    }

    if (practiceScore === null) return;
    const nextScores = { ...speakingScores, [practiceIndex]: practiceScore };
    const isLastLine = practiceIndex === currentEpisode.dialogue.length - 1;
    setSpeakingScores(nextScores);
    saveSpeakingEpisodeProgress(currentEpisodeId, {
      scores: nextScores,
      currentLine: practiceIndex,
      completed: isLastLine,
    });

    if (isLastLine) {
      setSpeakingCompleted(true);
      setShowSpeakingCompletion(true);
      return;
    }

    setPracticeAttempt('');
    setInterimAttempt('');
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    recordingUrlRef.current = null;
    setPracticeRecordingUrl(null);
    const nextIndex = (practiceIndex + 1) % currentEpisode.dialogue.length;
    setPracticeIndex(nextIndex);
    saveSpeakingEpisodeProgress(currentEpisodeId, {
      scores: nextScores,
      currentLine: nextIndex,
      completed: false,
    });
  };

  const previousPracticeLine = () => {
    if (!canGoToPreviousPracticeLine) return;
    recordingAudioRef.current?.pause();
    setPracticeAttempt('');
    setInterimAttempt('');
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    recordingUrlRef.current = null;
    setPracticeRecordingUrl(null);
    const previousIndex = Math.max(0, practiceIndex - 1);
    setPracticeIndex(previousIndex);
    saveSpeakingEpisodeProgress(currentEpisodeId, {
      scores: speakingScores,
      currentLine: previousIndex,
      completed: speakingCompleted,
    });
  };

  const restartSpeakingPractice = () => {
    recordingAudioRef.current?.pause();
    setSpeakingCompleted(false);
    setShowSpeakingCompletion(false);
    setSpeakingScores({});
    setPracticeAttempt('');
    setInterimAttempt('');
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    recordingUrlRef.current = null;
    setPracticeRecordingUrl(null);
    setPracticeIndex(0);
    saveSpeakingEpisodeProgress(currentEpisodeId, {
      scores: {},
      currentLine: 0,
      completed: false,
    });
  };

  useEffect(() => {
    const isLastPracticeLine = practiceIndex === currentEpisode.dialogue.length - 1;
    if (activeTab !== 'speaking' || !isLastPracticeLine || !canGoToNextPracticeLine || practiceScore === null) return;

    setSpeakingScores((prev) => {
      const next = { ...prev, [practiceIndex]: practiceScore };
      saveSpeakingEpisodeProgress(currentEpisodeId, {
        scores: next,
        currentLine: practiceIndex,
        completed: true,
      });
      return next;
    });
    setSpeakingCompleted(true);
    setShowSpeakingCompletion(true);
  }, [activeTab, canGoToNextPracticeLine, practiceIndex, practiceScore, currentEpisode.dialogue.length, currentEpisodeId]);

  useEffect(() => {
    if (activeTab !== 'speaking' || showSpeakingCompletion) return;

    const handleSpeakingShortcut = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.repeat) return;

      const target = event.target as HTMLElement | null;
      const isEditing =
        target?.isContentEditable ||
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (isEditing) return;

      if (event.key === 'Enter') {
        event.preventDefault();
        if (isListening) {
          stopListening();
        } else {
          void startListening();
        }
      } else if (event.key === 'ArrowRight') {
        if (canGoToNextPracticeLine) {
          event.preventDefault();
          nextPracticeLine();
        }
      } else if (event.key === 'ArrowLeft') {
        if (canGoToPreviousPracticeLine) {
          event.preventDefault();
          previousPracticeLine();
        }
      }
    };

    window.addEventListener('keydown', handleSpeakingShortcut);
    return () => window.removeEventListener('keydown', handleSpeakingShortcut);
  });

  const cacheCurrentEpisodeAudio = async () => {
    if (isCachingAudio) return;

    const items = currentEpisode.dialogue.map((line) => ({
      text: line.text,
      voice: getSpeakerVoice(line.speaker),
    }));
    const uniqueItems = Array.from(new Map(items.map((item) => [`${item.voice}::${item.text}`, item])).values());

    setIsCachingAudio(true);
    const cachedStatuses = await Promise.all(uniqueItems.map((item) => isSpeechCachedInProject(item.text, item.voice)));
    const missingItems = uniqueItems.filter((_, index) => !cachedStatuses[index]);
    let cached = uniqueItems.length - missingItems.length;
    let failed = 0;
    setCacheProgress({ cached, total: uniqueItems.length, failed });

    for (let index = 0; index < missingItems.length; index += 1) {
      const item = missingItems[index];
      const audioUrl = await generateSpeech(item.text, item.voice, { persist: true });
      const persisted = audioUrl ? await isSpeechCachedInProject(item.text, item.voice) : false;
      if (persisted) {
        cached += 1;
      } else {
        failed += missingItems.length - index;
        setCacheProgress({ cached, total: uniqueItems.length, failed });
        break;
      }
      setCacheProgress({ cached, total: uniqueItems.length, failed });
    }

    setIsCachingAudio(false);
  };

  const answerQuiz = (option: string) => {
    if (!activeQuizItem || correctQuizChoice) return;

    if (option === activeQuizItem.answer) {
      setCorrectQuizChoice(option);
      window.setTimeout(() => {
        setWrongQuizChoices([]);
        setCorrectQuizChoice(null);
        setQuizIndex((prev) => prev + 1);
      }, 650);
      return;
    }

    setWrongQuizChoices((prev) => (prev.includes(option) ? prev : [...prev, option]));
  };

  const resetQuiz = () => {
    setWrongQuizChoices([]);
    setCorrectQuizChoice(null);
    setQuizIndex(0);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans text-slate-800">
      {vocabularyPopup && (
        <VocabularyPopup
          item={vocabularyPopup.item}
          rect={vocabularyPopup.rect}
          playbackSpeed={playbackSpeed}
          onClose={() => setVocabularyPopup(null)}
        />
      )}
      {patternPopup && (
        <PatternPopup
          item={patternPopup.item}
          rect={patternPopup.rect}
          playbackSpeed={playbackSpeed}
          onClose={() => {
            setPatternPopup(null);
            setPinnedDialoguePatternId(null);
          }}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 md:static md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-slate-100 bg-teal-700 p-5 text-white">
          <div className="flex items-center gap-2">
            <BookOpen size={24} />
            <div>
              <h1 className="text-lg font-bold leading-tight">EnglishPod Pilot</h1>
              <p className="text-xs text-teal-100">Episodes 1-20</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="rounded p-1 hover:bg-teal-600 md:hidden">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          <div className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">试点课程</div>
          {EPISODES_DATA.map((episode) => {
            const done = progressCount(episode.id);
            return (
              <button
                key={episode.id}
                onClick={() => selectEpisode(episode.id)}
                className={`w-full rounded-md p-3 text-left transition-colors ${
                  currentEpisodeId === episode.id
                    ? 'border-l-4 border-teal-600 bg-teal-50 text-teal-800'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">{episode.id}</span>
                  <span className="text-[10px] font-bold uppercase text-slate-400">{episode.category}</span>
                </div>
                <div className="truncate font-semibold">{episode.title}</div>
                <div className="mt-2 flex items-center gap-1.5">
                  {[0, 1, 2, 3].map((index) => (
                    <span key={index} className={`h-1.5 flex-1 rounded-full ${index < done ? 'bg-teal-500' : 'bg-slate-200'}`} />
                  ))}
                    <span className="ml-1 text-[10px] font-semibold text-slate-400">{done}/4</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="border-t border-slate-100 bg-slate-50 p-4 text-center text-xs text-slate-400">
          对话、句式、测验进度保存在本机
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-10 flex min-h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 shadow-sm">
          <div className="flex min-w-0 items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="rounded-md p-2 text-slate-600 hover:bg-slate-100 md:hidden">
              <Menu size={24} />
            </button>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold leading-tight text-slate-900 md:text-lg">{currentEpisode.title}</h2>
              <p className="truncate text-xs text-slate-500">{currentEpisode.category} · {currentEpisode.commonPatterns.length} common patterns</p>
            </div>
          </div>

          <div className="flex min-w-0 shrink-0 items-center gap-2">
            <div className="hidden items-center rounded-md border border-slate-200 bg-white px-2 py-1 sm:flex">
              <Gauge size={16} className="mr-1.5 text-slate-400" />
              <select
                value={playbackSpeed}
                onChange={(event) => setPlaybackSpeed(Number(event.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none"
                title="Playback Speed"
              >
                <option value="0.85">0.85x</option>
                <option value="1">1.0x</option>
                <option value="1.25">1.25x</option>
                <option value="1.5">1.5x</option>
              </select>
            </div>
            <nav className="flex max-w-[56vw] items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1">
              {[
                ['dialogue', MessageCircle, 'Dialogue'],
                ['patterns', Highlighter, 'Patterns'],
                ['vocab', List, 'Vocab'],
                ['speaking', Mic, 'Speaking'],
                ['roleplay', Sparkles, 'Roleplay'],
                ['quiz', GraduationCap, 'Quiz'],
              ].map(([id, Icon, label]) => (
                <button
                  key={id as string}
                  onClick={() => setActiveTab(id as TabId)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    activeTab === id ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {React.createElement(Icon as typeof MessageCircle, { size: 17 })}
                  <span className="hidden lg:inline">{label as string}</span>
                </button>
              ))}
            </nav>
          </div>
        </header>

        <main ref={mainRef} className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dialogue' && (
            <section className="mx-auto max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Transcript</h3>
                  <p className="text-sm text-slate-500">青绿色为 Key Vocabulary，悬停或点击下方标签可定位常用句式。</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={playAllDialogue}
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
                      isPlayingAll ? 'bg-rose-600 text-white hover:bg-rose-700' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {isPlayingAll ? <StopCircle size={16} /> : <Play size={16} />}
                    {isPlayingAll ? 'Stop' : 'Play All'}
                  </button>
                  <button
                    onClick={cacheCurrentEpisodeAudio}
                    disabled={isCachingAudio || Boolean(cacheProgress && cacheProgress.failed === 0 && cacheProgress.cached === cacheProgress.total)}
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-70"
                  >
                    {isCachingAudio ? <Loader2 size={16} className="animate-spin" /> : <Volume2 size={16} />}
                    {cacheProgress
                      ? cacheProgress.failed > 0
                        ? `${cacheProgress.cached}/${cacheProgress.total} cached · ${cacheProgress.failed} failed`
                        : `${cacheProgress.cached}/${cacheProgress.total} cached`
                      : 'Cache Audio'}
                  </button>
                  <button
                    onClick={handleAnalysis}
                    disabled={isAnalyzing}
                    className="inline-flex items-center gap-2 rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-70"
                  >
                    {isAnalyzing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                    {isAnalyzing ? 'Analyzing...' : 'AI Study Guide'}
                  </button>
                  <button
                    onClick={() => setHideKeywords((value) => !value)}
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
                      hideKeywords ? 'bg-slate-800 text-white hover:bg-slate-700' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Star size={16} fill={hideKeywords ? 'currentColor' : 'none'} />
                    {hideKeywords ? 'Reveal Words' : 'Hide Keywords'}
                  </button>
                </div>
              </div>

              <div className="mb-6 flex flex-wrap items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <span className="mr-1 text-xs font-bold uppercase tracking-wide text-slate-500">Voice</span>
                <button
                  type="button"
                  onClick={randomizeEpisodeVoices}
                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  title="Random voices for this episode"
                >
                  <RefreshCw size={12} />
                  Random
                </button>
                <button
                  type="button"
                  onClick={resetEpisodeVoices}
                  className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  title="Reset to default voices"
                >
                  Default
                </button>
                {currentEpisodeSpeakers.map((speaker) => {
                  const selectedVoice = getSpeakerVoice(speaker);
                  const speakerLineCount = currentEpisode.dialogue.filter((line) => line.speaker === speaker).length;
                  const selectedVoiceCache = voiceCacheSummary[speaker]?.[selectedVoice] || { cached: 0, total: speakerLineCount };
                  const cachedVoiceEntries = Object.entries(voiceCacheSummary[speaker] || {})
                    .filter(([, status]) => status && status.cached > 0)
                    .sort(([, a], [, b]) => (b?.cached || 0) - (a?.cached || 0));

                  return (
                    <div key={speaker} className="rounded-md bg-slate-50 px-2 py-1">
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white ${speaker === 'A' ? 'bg-sky-600' : 'bg-emerald-600'}`}>
                          {speaker}
                        </span>
                        <select
                          value={selectedVoice}
                          onChange={(event) => {
                            const voice = event.target.value;
                            if (isGeminiVoice(voice)) updateSpeakerVoice(speaker, voice);
                          }}
                          className="min-w-28 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
                          title={`Voice for ${speaker}`}
                        >
                          {GEMINI_VOICES.map((voice) => (
                            <option key={voice} value={voice}>
                              {voice}
                            </option>
                          ))}
                        </select>
                      </label>
                      <div className="mt-1 flex max-w-64 flex-wrap items-center gap-1 text-[11px] leading-4 text-slate-500" title={cachedVoiceEntries.map(([voice, status]) => `${voice} ${status?.cached || 0}/${status?.total || speakerLineCount}`).join(', ')}>
                        {isLoadingVoiceCacheSummary
                          ? 'checking cache...'
                          : `${selectedVoiceCache.cached}/${selectedVoiceCache.total} cached`}
                        {!isLoadingVoiceCacheSummary && cachedVoiceEntries.length > 0 && (
                          <span className="inline-flex flex-wrap items-center gap-1 text-slate-400">
                            <span>· 已缓存:</span>
                            {cachedVoiceEntries.slice(0, 4).map(([voice, status]) => (
                              <button
                                key={voice}
                                type="button"
                                onClick={() => updateSpeakerVoice(speaker, voice as GeminiVoice)}
                                className={`rounded px-1.5 py-0.5 font-semibold transition-colors ${
                                  selectedVoice === voice ? 'bg-teal-100 text-teal-700' : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-100'
                                }`}
                                title={`${voice} ${status?.cached || 0}/${status?.total || speakerLineCount} cached`}
                              >
                                {voice}
                              </button>
                            ))}
                            {cachedVoiceEntries.length > 4 ? <span>+{cachedVoiceEntries.length - 4}</span> : null}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {analysis && (
                <div className="mb-8 rounded-md border border-teal-100 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="flex items-center gap-2 font-bold text-slate-800">
                      <Sparkles className="text-teal-600" size={18} />
                      AI Study Guide
                    </h4>
                    <button onClick={() => setAnalysis(null)} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                      <X size={18} />
                    </button>
                  </div>
                  <div className="rounded-md bg-teal-50 p-4 text-sm leading-7 text-slate-700" dangerouslySetInnerHTML={{ __html: formatAnalysisHtml(analysis) }} />
                </div>
              )}

              <div className="space-y-5 pb-10">
                {currentEpisode.dialogue.map((line, index) => (
                  <div key={`${currentEpisode.id}-${index}`} className={`flex items-start gap-4 ${line.speaker === 'B' ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white ${line.speaker === 'A' ? 'bg-sky-600' : 'bg-emerald-600'}`}>
                      {line.speaker}
                    </div>
                    <div className={`group relative max-w-[82%] rounded-md border bg-white p-4 shadow-sm ${
                      line.speaker === 'A' ? 'rounded-tl-none border-sky-100' : 'rounded-tr-none border-emerald-100'
                    } ${playingLineIndex === index ? 'ring-2 ring-teal-400' : ''}`}>
                      <div className={`absolute top-2 ${line.speaker === 'B' ? '-left-11' : '-right-11'}`}>
                        <AudioPlayerButton
                          text={line.text}
                          voice={getSpeakerVoice(line.speaker)}
                          playbackSpeed={playbackSpeed}
                          persistAudio
                          className="bg-white opacity-40 shadow-sm group-hover:opacity-100"
                        />
                      </div>
                      <p className="text-lg leading-relaxed text-slate-800">{renderLearningText(line.text, line.patternIds, 'outline', activeDialoguePatternId)}</p>
                      {renderPatternChips(line.patternIds)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'patterns' && (
            <section className="mx-auto max-w-4xl">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-800">Common Patterns</h3>
                <p className="text-sm text-slate-500">先理解句式，再回到对话和角色扮演里使用。</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {currentEpisode.commonPatterns.map((pattern) => (
                  <article key={pattern.id} className="rounded-md border border-amber-100 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-bold text-amber-900">{pattern.text}</h4>
                        <p className="mt-1 text-sm font-medium text-slate-700">{pattern.meaningZh}</p>
                      </div>
                      <AudioPlayerButton text={pattern.text} voice="Kore" playbackSpeed={playbackSpeed} persistAudio />
                    </div>
                    <p className="mb-4 text-sm leading-6 text-slate-600">{pattern.usageZh}</p>
                    <div className="space-y-2">
                      {pattern.examples.map((example) => (
                        <div key={example} className="rounded bg-slate-50 px-3 py-2 text-sm text-slate-700">
                          {example}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {pattern.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'vocab' && (
            <section className="mx-auto max-w-3xl">
              {[
                {
                  title: 'Key Vocabulary',
                  description: '本集核心词汇，优先掌握并尝试在对话中使用。',
                  items: currentEpisode.vocabulary,
                  accent: 'text-teal-700',
                },
                {
                  title: 'Supplementary Vocabulary',
                  description: '教材补充词汇，用于扩展同一场景下的表达。',
                  items: currentEpisode.supplementaryVocabulary || [],
                  accent: 'text-sky-700',
                },
              ].map((group) =>
                group.items.length > 0 ? (
                  <div key={group.title} className="mb-10 last:mb-0">
                    <div className="mb-5">
                      <h3 className="text-xl font-bold text-slate-800">{group.title}</h3>
                      <p className="text-sm text-slate-500">{group.description}</p>
                    </div>
                    <div className="grid gap-4">
                      {group.items.map((item: VocabularyItem) => (
                        <article key={`${group.title}-${item.term}-${item.def}`} className="rounded-md border border-slate-100 bg-white p-4 shadow-sm">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className={`text-lg font-bold ${group.accent}`}>{item.term}</h4>
                              <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{item.type || 'Phrase'}</span>
                            </div>
                            <AudioPlayerButton text={item.term} voice="Kore" playbackSpeed={playbackSpeed} persistAudio />
                          </div>
                          <p className="mt-3 text-sm leading-6 text-slate-600">{item.def}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : null,
              )}
            </section>
          )}

          {activeTab === 'speaking' && (
            <section className="mx-auto max-w-3xl">
              <div className="mb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-800">Speaking Practice</h3>
                  {speakingCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700">
                      <CheckCircle size={13} />
                      All lines unlocked
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500">
                  {speakingCompleted ? '本集已通关，可以自由切换句子并继续跟读。' : '先听原句，再跟读。浏览器支持时会自动识别你的朗读并给出匹配度。'}
                </p>
              </div>

              <div className="rounded-md border border-slate-100 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-white ${practiceLine.speaker === 'A' ? 'bg-sky-600' : 'bg-emerald-600'}`}>
                      {practiceLine.speaker}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Line {practiceIndex + 1} of {currentEpisode.dialogue.length}</p>
                      <p className="text-xs text-slate-400">{currentEpisode.title}</p>
                    </div>
                  </div>
                  <AudioPlayerButton
                    text={practiceLine.text}
                    voice={getSpeakerVoice(practiceLine.speaker)}
                    playbackSpeed={playbackSpeed}
                    persistAudio
                    className="bg-teal-50 text-teal-700"
                  />
                </div>

                <p className="mb-5 rounded-md bg-slate-50 p-4 text-xl leading-8 text-slate-900">{renderLearningText(practiceLine.text, practiceLine.patternIds)}</p>

                <div className="mb-4 flex flex-wrap gap-2">
                  <button
                    onClick={previousPracticeLine}
                    disabled={!canGoToPreviousPracticeLine}
                    aria-keyshortcuts="ArrowLeft"
                    title="Previous line (Left Arrow)"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
                  >
                    <ChevronLeft size={16} /> Previous Line
                  </button>
                  <button
                    onClick={isListening ? stopListening : startListening}
                    aria-keyshortcuts="Enter"
                    title={isListening ? 'Stop recording (Enter)' : 'Record my voice (Enter)'}
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
                      isListening ? 'bg-rose-600 text-white hover:bg-rose-700' : 'bg-teal-700 text-white hover:bg-teal-800'
                    }`}
                  >
                    <Mic size={16} />
                    {isListening ? 'Stop Listening' : 'Record My Voice'}
                  </button>
                  {canGoToNextPracticeLine && (
                    <button
                      onClick={nextPracticeLine}
                      aria-keyshortcuts="ArrowRight"
                      title={!speakingCompleted && practiceIndex === currentEpisode.dialogue.length - 1 ? 'Finish speaking practice (Right Arrow)' : 'Next line (Right Arrow)'}
                      className="inline-flex items-center gap-2 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      {!speakingCompleted && practiceIndex === currentEpisode.dialogue.length - 1 ? 'Finish Speaking' : 'Next Line'} <ChevronRight size={16} />
                    </button>
                  )}
                </div>

                <div className="mb-4 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-500">
                  {speechRecognitionStatus}
                </div>

                {!speechSupported && (
                  <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    当前浏览器不支持语音识别。你可以手动输入自己的跟读内容来做文本对照。
                  </div>
                )}

                {!recordingSupported && (
                  <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    当前浏览器没有开放录音权限，无法保存你的跟读录音。请允许麦克风权限后再试。
                  </div>
                )}

                {practiceRecordingUrl && (
                  <div className="mb-4 rounded-md border border-teal-100 bg-teal-50 p-4">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-teal-900">My recording</span>
                      <span className="text-xs text-teal-700">可回放刚才的跟读</span>
                    </div>
                    <audio controls src={practiceRecordingUrl} className="w-full" />
                  </div>
                )}

                <label className="mb-2 block text-sm font-semibold text-slate-600">My attempt</label>
                <textarea
                  value={interimAttempt ? `${practiceAttempt}${practiceAttempt ? ' ' : ''}${interimAttempt}` : practiceAttempt}
                  onChange={(event) => setPracticeAttempt(event.target.value)}
                  placeholder="Your spoken text will appear here, or type it manually..."
                  className="min-h-24 w-full rounded-md border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />

                {displayedPracticeScore !== null && (
                  <div className="mt-4 rounded-md border border-slate-100 bg-slate-50 p-4">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-700">
                        Match score {practiceScore === null ? <span className="font-normal text-slate-400">(saved)</span> : null}
                      </span>
                      <span className={`font-bold ${displayedPracticeScore >= 80 ? 'text-emerald-700' : displayedPracticeScore >= 55 ? 'text-amber-700' : 'text-rose-700'}`}>
                        {displayedPracticeScore}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className={`h-full ${displayedPracticeScore >= 80 ? 'bg-emerald-600' : displayedPracticeScore >= 55 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${displayedPracticeScore}%` }} />
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      {practiceScore === null
                        ? '这是上次保存的成绩。重新录制本句后可继续练习。'
                        : displayedPracticeScore >= 80
                          ? '很接近原句，可以继续下一句。'
                          : displayedPracticeScore >= 55
                            ? '大意接近，建议再听一遍重点句式。'
                            : '差距较大，先慢速听一句再跟读。'}
                    </p>
                  </div>
                )}
              </div>

              {showSpeakingCompletion && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-slate-950/65 p-4 backdrop-blur-sm">
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    {Array.from({ length: 32 }, (_, index) => (
                      <span
                        key={index}
                        className="speaking-confetti absolute top-[-10%] block h-3 w-2"
                        style={{
                          left: `${(index * 37) % 100}%`,
                          backgroundColor: ['#0d9488', '#f59e0b', '#0ea5e9', '#e11d48', '#22c55e'][index % 5],
                          animationDelay: `${(index % 8) * 0.14}s`,
                          animationDuration: `${2.4 + (index % 5) * 0.35}s`,
                        }}
                      />
                    ))}
                  </div>

                  <div className="speaking-complete-card relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-md bg-white p-6 shadow-2xl sm:p-8">
                    <div className="text-center">
                      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                        <Trophy size={42} />
                      </div>
                      <p className="text-sm font-bold uppercase text-teal-700">Speaking Complete</p>
                      <h4 className="mt-1 text-2xl font-bold text-slate-900">{currentEpisode.title}</h4>
                      <p className="mt-2 text-sm text-slate-500">你已经完成本集全部 {currentEpisode.dialogue.length} 句跟读。</p>
                      <div className="mx-auto my-6 flex h-32 w-32 flex-col items-center justify-center rounded-full border-8 border-emerald-100 bg-emerald-50">
                        <span className="text-4xl font-bold text-emerald-700">{speakingAverageScore}</span>
                        <span className="text-xs font-semibold uppercase text-emerald-700">Average</span>
                      </div>
                      <p className="font-semibold text-slate-700">
                        {speakingAverageScore >= 95 ? 'Excellent pronunciation!' : speakingAverageScore >= 88 ? 'Great job!' : 'Speaking practice passed!'}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-5 gap-2 sm:grid-cols-10">
                      {currentEpisode.dialogue.map((_, index) => (
                        <div key={index} className="rounded-md bg-slate-50 px-2 py-2 text-center">
                          <div className="text-[10px] font-semibold uppercase text-slate-400">Line {index + 1}</div>
                          <div className="mt-1 text-sm font-bold text-emerald-700">{speakingScores[index] ?? 0}%</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <button onClick={restartSpeakingPractice} className="inline-flex items-center gap-2 rounded-md bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">
                        <RefreshCw size={17} />
                        Practice Again
                      </button>
                      <button onClick={() => setShowSpeakingCompletion(false)} className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">
                        Review Scores
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === 'roleplay' && (
            <RoleplayInterface
              episode={currentEpisode}
              roleplayState={roleplayState}
              setRoleplayState={setRoleplayState}
              playbackSpeed={playbackSpeed}
            />
          )}

          {activeTab === 'quiz' && (
            <section className="mx-auto flex min-h-full max-w-2xl flex-col justify-center">
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold text-slate-800">Vocabulary + Pattern Quiz</h3>
                <p className="mt-2 text-sm text-slate-500">
                  {quizComplete ? '本集测验已完成' : `Question ${quizIndex + 1} of ${quizItems.length}`}
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full bg-teal-600 transition-all duration-300" style={{ width: `${quizComplete ? 100 : progressPercent}%` }} />
                </div>
              </div>

              {!quizComplete && activeQuizItem && (
                <div className="rounded-md border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="mb-2 inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-bold uppercase text-slate-500">
                    {activeQuizItem.kind === 'vocab' ? 'Vocabulary' : 'Pattern'} · {activeQuizItem.detail}
                  </div>
                  <p className="mb-6 min-h-16 text-xl font-semibold leading-8 text-slate-800">{activeQuizItem.prompt}</p>
                  <div className="space-y-3">
                    {activeQuizItem.options.map((option) => {
                      const selectedWrong = wrongQuizChoices.includes(option);
                      const selectedCorrect = correctQuizChoice === option;
                      const correct = option === activeQuizItem.answer;
                      return (
                        <button
                          key={option}
                          onClick={() => answerQuiz(option)}
                          className={`w-full rounded-md border p-4 text-left transition-colors ${
                            selectedCorrect
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                              : selectedWrong
                                ? 'border-rose-500 bg-rose-50 text-rose-800'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50'
                          }`}
                        >
                          {option}
                          {selectedCorrect && correct && <CheckCircle className="ml-2 inline h-4 w-4" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {quizComplete && (
                <div className="rounded-md border border-emerald-100 bg-white p-8 text-center shadow-sm">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle size={34} />
                  </div>
                  <h4 className="mb-2 text-2xl font-bold text-slate-800">Quiz Complete</h4>
                  <p className="mb-6 text-slate-600">词汇和常用句式都已经复习过一轮。</p>
                  <button onClick={resetQuiz} className="inline-flex items-center gap-2 rounded-md bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800">
                    <RefreshCw size={18} />
                    Restart Quiz
                  </button>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
