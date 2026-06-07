import React, { useState, useRef, useEffect, useMemo } from 'react';
import { AlertCircle, Loader2, Pause, Volume2, X, Languages, CheckCircle, ChevronRight, Lightbulb, User, Bot, Highlighter, Send } from 'lucide-react';
import { generateText, GeminiVoice, isSpeechCachedInProject, playSpeech, SpeechPlayback, speechCacheKeyFor } from '../services/geminiService';
import { Episode, PatternItem, VocabularyItem, SelectionData, RoleplayResponse } from '../types';

// --- Audio Player Button ---
interface AudioPlayerButtonProps {
  text: string;
  voice?: GeminiVoice;
  className?: string;
  cachedUrl?: string | null;
  playbackSpeed?: number;
  persistAudio?: boolean;
}

export const AudioPlayerButton: React.FC<AudioPlayerButtonProps> = ({ text, voice = 'Puck', className = "", cachedUrl = null, playbackSpeed = 1.0, persistAudio = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [isProjectCached, setIsProjectCached] = useState(false);
  const playbackRef = useRef<SpeechPlayback | null>(null);
  const playbackRunRef = useRef(0);

  const clearErrorWhenCached = async (runId?: number) => {
    if (!persistAudio && !cachedUrl) return false;
    const cached = await isSpeechCachedInProject(text, voice);
    if (runId !== undefined && playbackRunRef.current !== runId) return cached;
    setIsProjectCached(cached);
    if (cached) setPlaybackError(false);
    return cached;
  };

  const showErrorOnlyAfterCacheMiss = async (runId: number) => {
    if (await clearErrorWhenCached(runId)) return;
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    if (playbackRunRef.current !== runId) return;
    if (await clearErrorWhenCached(runId)) return;
    if (playbackRunRef.current !== runId) return;
    setPlaybackError(true);
  };

  useEffect(() => () => {
    playbackRunRef.current += 1;
    playbackRef.current?.stop();
  }, []);

  useEffect(() => {
    let mounted = true;
    const cacheKey = speechCacheKeyFor(text, voice);

    setIsPlaying(false);
    setPlaybackError(false);
    setIsProjectCached(Boolean(cachedUrl));

    const checkProjectCache = async () => {
      if (!persistAudio) return;
      const cached = await isSpeechCachedInProject(text, voice);
      if (!mounted) return;
      setIsProjectCached(cached);
      if (cached) setPlaybackError(false);
    };

    const handleCacheUpdated = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key !== cacheKey) return;
      setIsProjectCached(true);
      setPlaybackError(false);
    };

    void checkProjectCache();
    window.addEventListener('englishpod-audio-cache-updated', handleCacheUpdated);

    return () => {
      mounted = false;
      window.removeEventListener('englishpod-audio-cache-updated', handleCacheUpdated);
    };
  }, [cachedUrl, persistAudio, text, voice]);

  useEffect(() => {
    if (!playbackError || (!persistAudio && !cachedUrl)) return;

    let mounted = true;
    const timer = window.setTimeout(async () => {
      const cached = await isSpeechCachedInProject(text, voice);
      if (!mounted || !cached) return;
      setIsProjectCached(true);
      setPlaybackError(false);
    }, 300);

    return () => {
      mounted = false;
      window.clearTimeout(timer);
    };
  }, [cachedUrl, persistAudio, playbackError, text, voice]);

  const handlePlay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      playbackRunRef.current += 1;
      playbackRef.current?.stop();
      playbackRef.current = null;
      setIsPlaying(false);
      return;
    }

    const runId = playbackRunRef.current + 1;
    playbackRunRef.current = runId;
    setIsLoading(true);
    setPlaybackError(false);
    try {
      let playback: SpeechPlayback | null = null;
      if (cachedUrl) {
        const audio = new Audio(cachedUrl);
        audio.playbackRate = playbackSpeed || 1;
        let markFailed: (() => void) | null = null;
        const failed = new Promise<void>((resolve) => {
          markFailed = resolve;
        });
        const finished = new Promise<void>((resolve) => {
          audio.onended = () => resolve();
          audio.onerror = () => {
            markFailed?.();
            resolve();
          };
        });
        await audio.play();
        playback = { stop: () => audio.pause(), finished, failed };
      } else {
        playback = await playSpeech(text, voice, playbackSpeed, { persist: persistAudio });
      }

      if (!playback) {
        setIsPlaying(false);
        await showErrorOnlyAfterCacheMiss(runId);
        return;
      }

      if (persistAudio || cachedUrl) setIsProjectCached(true);
      setPlaybackError(false);
      playbackRef.current = playback;
      setIsPlaying(true);
      playback.failed?.then(async () => {
        if (playbackRef.current !== playback) return;
        await showErrorOnlyAfterCacheMiss(runId);
      });
      playback.finished.finally(async () => {
        if (playbackRef.current === playback) {
          if (persistAudio || cachedUrl) {
            const cached = await isSpeechCachedInProject(text, voice);
            if (playbackRef.current !== playback) return;
            setIsProjectCached(cached);
            if (cached) setPlaybackError(false);
          }
          playbackRef.current = null;
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error("Playback failed", error);
      setIsPlaying(false);
      await showErrorOnlyAfterCacheMiss(runId);
    } finally {
      if (playbackRunRef.current === runId) setIsLoading(false);
    }
  };

  return (
    <button 
      onClick={handlePlay}
      disabled={isLoading}
      className={`p-2 rounded-full transition-colors ${
        playbackError ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'text-indigo-600 hover:bg-indigo-100'
      } ${className}`}
      title={
        playbackError
          ? '语音暂时无法播放：该内容尚未缓存，三个 Gemini TTS 模型或浏览器语音当前均不可用。点击重试。'
          : isProjectCached
            ? "Play cached audio"
            : persistAudio
            ? "Play and save audio locally"
            : cachedUrl
              ? "Play cached audio"
              : "Play audio"
      }
    >
      {isLoading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : playbackError ? (
        <AlertCircle size={18} />
      ) : isPlaying ? (
        <Pause size={18} fill="currentColor" />
      ) : (
        <Volume2 size={18} />
      )}
    </button>
  );
};

// --- Translation Popup ---
interface TranslationPopupProps {
  selection: SelectionData;
  onClose: () => void;
}

export const TranslationPopup: React.FC<TranslationPopupProps> = ({ selection, onClose }) => {
  const [translation, setTranslation] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchTranslation = async () => {
      setIsLoading(true);
      const prompt = `Translate the following English text to Chinese (Simplified). Keep it concise and natural. Text: "${selection.text}"`;
      const result = await generateText(prompt);
      if (mounted) {
        setTranslation(result);
        setIsLoading(false);
      }
    };
    fetchTranslation();
    return () => { mounted = false; };
  }, [selection.text]);

  const style: React.CSSProperties = {
    position: 'fixed',
    left: Math.min(Math.max(10, selection.rect.left), window.innerWidth - 310), 
    top: Math.max(10, selection.rect.top - 140), 
    zIndex: 50
  };

  return (
    <div 
      style={style} 
      className="bg-white rounded-xl shadow-xl border border-indigo-100 w-72 p-4 animate-in fade-in zoom-in duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-wider flex items-center gap-1">
          <Languages size={12} /> Translation
        </h4>
        <div className="flex gap-1">
           <AudioPlayerButton text={selection.text} className="p-1 h-6 w-6" />
           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1"><X size={14} /></button>
        </div>
      </div>
      
      <div className="mb-3">
        <p className="text-sm text-gray-500 line-clamp-2 italic border-l-2 border-gray-200 pl-2 mb-2">
          "{selection.text}"
        </p>
        {isLoading ? (
           <div className="flex items-center gap-2 text-gray-400 text-sm">
             <Loader2 size={14} className="animate-spin" /> Translating...
           </div>
        ) : (
           <p className="text-gray-800 font-medium text-base">
             {translation}
           </p>
        )}
      </div>
    </div>
  );
};

interface VocabularyPopupProps {
  item: VocabularyItem;
  rect: {
    top: number;
    bottom: number;
    left: number;
  };
  playbackSpeed: number;
  onClose: () => void;
}

export const VocabularyPopup: React.FC<VocabularyPopupProps> = ({ item, rect, playbackSpeed, onClose }) => {
  const popupHeight = 190;
  const top = rect.bottom + popupHeight < window.innerHeight ? rect.bottom + 8 : Math.max(10, rect.top - popupHeight - 8);
  const left = Math.min(Math.max(10, rect.left), window.innerWidth - 310);

  return (
    <div
      style={{ position: 'fixed', left, top, zIndex: 60 }}
      className="w-72 rounded-md border border-teal-200 bg-white p-4 shadow-xl"
      onMouseDown={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase text-teal-600">Key Vocabulary</p>
          <h4 className="mt-1 text-lg font-bold text-slate-900">{item.term}</h4>
        </div>
        <div className="flex items-center gap-1">
          <AudioPlayerButton text={item.term} voice="Kore" playbackSpeed={playbackSpeed} persistAudio className="bg-teal-50 text-teal-700" />
          <button onClick={onClose} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" title="Close vocabulary">
            <X size={16} />
          </button>
        </div>
      </div>
      <span className="inline-flex rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{item.type || 'Phrase'}</span>
      <p className="mt-3 text-sm leading-6 text-slate-700">{item.def}</p>
    </div>
  );
};

interface PatternPopupProps {
  item: PatternItem;
  rect: {
    top: number;
    bottom: number;
    left: number;
  };
  playbackSpeed: number;
  onClose: () => void;
}

export const PatternPopup: React.FC<PatternPopupProps> = ({ item, rect, playbackSpeed, onClose }) => {
  const popupWidth = Math.min(384, window.innerWidth - 20);
  const popupHeight = 380;
  const top = rect.bottom + popupHeight < window.innerHeight ? rect.bottom + 8 : Math.max(10, rect.top - popupHeight - 8);
  const left = Math.min(Math.max(10, rect.left), window.innerWidth - popupWidth - 10);

  return (
    <div
      style={{ position: 'fixed', left, top, zIndex: 60, width: popupWidth }}
      className="max-h-[calc(100vh-20px)] overflow-y-auto rounded-md border border-amber-200 bg-white p-4 shadow-xl"
      onMouseDown={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase text-amber-600">Common Pattern</p>
          <h4 className="mt-1 text-lg font-bold text-slate-900">{item.text}</h4>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <AudioPlayerButton text={item.text} voice="Kore" playbackSpeed={playbackSpeed} persistAudio className="bg-amber-50 text-amber-700" />
          <button onClick={onClose} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" title="Close pattern">
            <X size={16} />
          </button>
        </div>
      </div>
      <p className="font-medium text-slate-800">{item.meaningZh}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{item.usageZh}</p>
      {item.examples.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-amber-100 pt-4">
          <p className="text-xs font-bold uppercase text-amber-700">Examples</p>
          {item.examples.map((example) => (
            <div key={example} className="rounded bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
              {example}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Quiz Card ---
interface QuizCardProps {
  vocab: VocabularyItem;
  onNext: () => void;
  allVocab: VocabularyItem[];
}

export const QuizCard: React.FC<QuizCardProps> = ({ vocab, onNext, allVocab }) => {
  const [selected, setSelected] = useState<VocabularyItem | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const shuffle = <T,>(items: T[]) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const options = useMemo(() => {
    const others = allVocab.filter(v => v.term !== vocab.term);
    const sampledOthers = shuffle(others).slice(0, 2);
    return shuffle([vocab, ...sampledOthers]);
  }, [vocab, allVocab]);

  const handleCheck = (option: VocabularyItem) => {
    if (selected) return;
    setSelected(option);
    setIsCorrect(option.term === vocab.term);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-50 max-w-md mx-auto mt-8">
      <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wide mb-2">Definition Quiz</h3>
      <p className="text-xl font-medium text-gray-800 mb-6 min-h-[3rem]">
        "{vocab.def}"
      </p>
      
      <div className="space-y-3">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleCheck(opt)}
            className={`w-full text-left p-4 rounded-lg border transition-all duration-200 
              ${selected === opt 
                ? (opt.term === vocab.term 
                    ? "bg-green-50 border-green-500 text-green-800" 
                    : "bg-red-50 border-red-500 text-red-800")
                : "bg-white border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700"
              }`}
          >
            {opt.term}
            {selected === opt && opt.term === vocab.term && <CheckCircle className="inline ml-2 h-4 w-4"/>}
          </button>
        ))}
      </div>
    
      {selected && (
        <button 
          onClick={() => { setSelected(null); setIsCorrect(null); onNext(); }}
          className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
        >
          Next Question <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
};

// --- Roleplay Interface ---
export interface RoleplayState {
  messages: Array<{role: string, content: string, feedback?: string | null, chunks?: any[] | null}>;
  userInput: string;
  isLoading: boolean;
  selectedRole: string | null;
  episodeId: string;
}

interface RoleplayInterfaceProps {
  episode: Episode;
  roleplayState: RoleplayState;
  setRoleplayState: React.Dispatch<React.SetStateAction<RoleplayState>>;
  playbackSpeed: number;
}

export const RoleplayInterface: React.FC<RoleplayInterfaceProps> = ({ episode, roleplayState, setRoleplayState, playbackSpeed }) => {
  const updateState = (updates: Partial<RoleplayState>) => {
    setRoleplayState(prev => ({ ...prev, ...updates }));
  };

  const { messages, userInput, isLoading, selectedRole } = roleplayState;
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const playbackRef = useRef<SpeechPlayback | null>(null);

  useEffect(() => {
    return () => playbackRef.current?.stop();
  }, []);

  const playAiResponse = async (text: string, aiRole: string) => {
    const voice: GeminiVoice = aiRole === 'A' ? 'Puck' : 'Kore';
    try {
      playbackRef.current?.stop();
      playbackRef.current = await playSpeech(text, voice, playbackSpeed);
    } catch (e) {
      console.error("Failed to play roleplay audio", e);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Restore the highlight helper for AI response text
  const renderHighlightedText = (text: string, chunks?: any[] | null) => {
    if (!chunks || !Array.isArray(chunks) || chunks.length === 0) return text;
    
    // Sort by length descending to match longest phrases first
    const sortedChunks = [...chunks].sort((a, b) => b.text.length - a.text.length);
    
    // Escape regex characters
    const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    // Create pattern with capture groups to keep delimiters
    const pattern = new RegExp(`(${sortedChunks.map(c => escapeRegExp(c.text)).join('|')})`, 'gi');
    
    const parts = text.split(pattern);
    
    return parts.map((part, i) => {
      const matchedChunk = sortedChunks.find(c => c.text.toLowerCase() === part.toLowerCase());
      if (matchedChunk) {
        return (
          <span key={i} className="bg-indigo-100 text-indigo-800 px-1 rounded border-b-2 border-indigo-200 font-medium cursor-help transition-colors hover:bg-indigo-200" title={matchedChunk.meaning}>
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const startRoleplay = async (role: string) => {
    const aiRole = role === 'A' ? 'B' : 'A';
    const context = `You are roleplaying as character ${aiRole} from an English learning dialogue. 
    Context of the scene: ${episode.description}.
    Original Dialogue for context: ${JSON.stringify(episode.dialogue)}.
    Common patterns the learner should practice: ${JSON.stringify(episode.commonPatterns)}.
    The user is playing character ${role}. 
    Start the conversation naturally as your character (or respond if the user starts), but do not just copy the script word for word. 
    Keep the conversation going, be reactive, and help the user practice English. Whenever natural, invite the learner to use one of the common patterns from this episode. Keep responses concise (1-2 sentences).`;
    
    const initialMessages = [{ role: 'system', content: context }];
    
    const firstSpeaker = episode.dialogue[0].speaker;
    if (firstSpeaker === aiRole) {
      updateState({ selectedRole: role, messages: initialMessages, isLoading: true });
      
      // Updated prompt to request JSON structure even for the first message
      const prompt = `${context} 
    
      INSTRUCTION:
      Start the conversation now as ${aiRole}.
      **CRITICAL:** Break down your response into key Semantic Modules. Identify ONLY:
         - **Collocations**
         - **Fixed Phrases**
         - **Sentence Frames**
         Do NOT break down single common words unless they are part of these structures. Provide a Chinese meaning for each.
      
      Output in strict JSON format only:
      {
        "feedback": null,
        "response": "Your character's opening line",
        "chunks": [
          { "text": "chunk text", "meaning": "Chinese meaning" }
        ]
      }`;

      try {
        const responseText = await generateText(prompt);
        const cleanJson = responseText.replace(/```json|```/g, '').trim();
        
        let aiContent = responseText;
        let chunks = null;
      
        try {
          const json = JSON.parse(cleanJson);
          aiContent = json.response;
          chunks = json.chunks;
        } catch (e) {
          console.warn("Failed to parse AI JSON response for initial message, using raw text", e);
          aiContent = responseText; 
        }

        updateState({ 
          messages: [...initialMessages, { role: 'assistant', content: aiContent, chunks: chunks }],
          isLoading: false 
        });
        playAiResponse(aiContent, aiRole);
      } catch (error) {
        console.error("Roleplay start error", error);
        updateState({ isLoading: false });
      }
    } else {
      updateState({ selectedRole: role, messages: initialMessages });
    }
  };

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    
    const newMessages = [...messages, { role: 'user', content: userInput }];
    updateState({ messages: newMessages, userInput: '', isLoading: true });
    
    const conversationHistory = newMessages
      .filter(m => m.role !== 'system')
      .map(m => `${m.role === 'user' ? 'User' : 'AI'}: ${m.content}`)
      .join('\n');
    
    const prompt = `${messages[0].content}
    
    Current conversation History:
    ${conversationHistory}
    
    User's latest message: "${userInput}"
    
    INSTRUCTION:
    You are an English tutor roleplaying a character.
    1. Analyze the user's latest message ("${userInput}") for grammar mistakes, unnatural phrasing, or "Chinglish".
    2. Provide the next response as your character in English.
    3. If the user's reply naturally uses one of the episode's common patterns, mention that positively in Chinese feedback. If not, suggest one episode pattern they could use next.
    4. **CRITICAL:** Break down your (the character's) response into key Semantic Modules. Identify ONLY:
       - **Collocations** (e.g., "heavy rain", "make an effort", "take a seat")
       - **Fixed Phrases** (e.g., "in the long run", "out of order", "by the way")
       - **Sentence Frames** (e.g., "It is stated that...", "The reason is...", "There is no doubt that...")
       Do NOT break down single common words unless they are part of these structures. Provide a Chinese meaning for each.
    
    Output in strict JSON format only:
    {
      "feedback": "Suggestion in Chinese explaining user's error and how to improve (or null if good)",
      "response": "Your character's response in English",
      "chunks": [
        { "text": "chunk text in English", "meaning": "Chinese meaning (e.g. '搭配: 做出努力')" }
      ]
    }`;
    
    try {
      const responseText = await generateText(prompt);
      const cleanJson = responseText.replace(/```json|```/g, '').trim();
      
      let aiContent = responseText;
      let feedback = null;
      let chunks = null;
    
      try {
        const json = JSON.parse(cleanJson);
        aiContent = json.response;
        feedback = json.feedback;
        chunks = json.chunks;
      } catch (e) {
        console.warn("Failed to parse AI JSON response, using raw text", e);
        aiContent = responseText; 
      }
      
      updateState({ 
        messages: [...newMessages, { role: 'assistant', content: aiContent, feedback: feedback, chunks: chunks }],
        isLoading: false 
      });
    
      const aiRole = selectedRole === 'A' ? 'B' : 'A';
      playAiResponse(aiContent, aiRole);
    
    } catch (error) {
      console.error("Roleplay error", error);
      updateState({ isLoading: false });
    }
  };

  const endSession = () => {
     playbackRef.current?.stop();
     playbackRef.current = null;
     updateState({ 
       selectedRole: null, 
       messages: [], 
       userInput: '' 
     });
  };

  if (!selectedRole) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-6">
        <div className="bg-indigo-100 p-4 rounded-full">
          <Languages size={48} className="text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Start AI Roleplay</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Practice your English conversation skills by acting out the scene! 
            Choose a character to play, and Gemini will play the other part.
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => startRoleplay('A')}
            className="flex items-center gap-3 px-8 py-4 bg-white border-2 border-blue-500 rounded-xl hover:bg-blue-50 transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform">A</div>
            <span className="font-bold text-gray-700">Play as A</span>
          </button>
          <button 
            onClick={() => startRoleplay('B')}
            className="flex items-center gap-3 px-8 py-4 bg-white border-2 border-emerald-500 rounded-xl hover:bg-emerald-50 transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold group-hover:scale-110 transition-transform">B</div>
            <span className="font-bold text-gray-700">Play as B</span>
          </button>
        </div>
      </div>
    );
  }

  const aiRole = selectedRole === 'A' ? 'B' : 'A';
  const aiVoice = aiRole === 'A' ? 'Puck' : 'Kore';

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden my-4">
      <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">
          Roleplay: {episode.title}
        </span>
        <button onClick={endSession} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
          End Session
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/50">
        {messages.filter(m => m.role !== 'system').map((msg, idx) => (
          <div key={idx} className="flex flex-col w-full">
            {/* Feedback Bubble */}
            {msg.role === 'assistant' && msg.feedback && (
              <div className="mb-2 mx-12 p-3 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-200 flex gap-2 items-start shadow-sm animate-in slide-in-from-left-2 fade-in duration-300">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-amber-500" />
                <div>
                  <span className="font-bold block mb-1 text-amber-900">💡 Feedback:</span>
                  {msg.feedback}
                </div>
              </div>
            )}
    
            <div className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-gray-700 text-white' : 'bg-indigo-600 text-white'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              
              <div className={`p-3 rounded-lg max-w-[85%] text-sm relative group shadow-sm ${msg.role === 'user' ? 'bg-gray-700 text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'}`}>
                <div className="leading-relaxed text-base">
                   {msg.role === 'assistant' 
                    ? renderHighlightedText(msg.content, msg.chunks) 
                    : msg.content}
                </div>
                
                {/* Semantic Chunks Section (AI only) */}
                {msg.role === 'assistant' && msg.chunks && msg.chunks.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase mb-1.5">
                      <Highlighter size={10} /> Semantic Modules
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.chunks.map((chunk, cIdx) => (
                        <div key={cIdx} className="inline-flex items-center bg-indigo-50 border border-indigo-100 rounded px-2 py-1 text-xs group/chunk hover:bg-indigo-100 transition-colors cursor-default">
                          <span className="font-bold text-indigo-700 mr-1.5">{chunk.text}</span>
                          <span className="text-gray-500 text-[10px] border-l border-indigo-200 pl-1.5">{chunk.meaning}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
    
                {/* Audio Button */}
                {msg.role === 'assistant' && (
                  <div className="absolute -right-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <AudioPlayerButton 
                        text={msg.content} 
                        voice={aiVoice} 
                        className="bg-transparent hover:bg-white text-gray-400 hover:text-indigo-600 p-1" 
                        playbackSpeed={playbackSpeed}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
              <Loader2 size={16} className="animate-spin text-white" />
            </div>
            <div className="p-3 bg-white border border-gray-200 rounded-lg rounded-tl-none shadow-sm text-gray-400 text-sm">
              Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => updateState({ userInput: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                handleSendMessage();
              }
            }}
            placeholder={`Type your reply as character ${selectedRole}...`}
            className="flex-1 px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button 
            onClick={handleSendMessage}
            disabled={isLoading || !userInput.trim()}
            className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
