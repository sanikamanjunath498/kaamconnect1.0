import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Volume2,
  AlertCircle,
  Search,
  Sparkles,
  MapPin,
  Zap,
  ArrowUpDown,
} from 'lucide-react';
import { AppMode, JobListing, LanguageCode, RadiusOption, SortOption, TradeType } from '../types';
import { parseVoiceOrTextPrompt } from '../data/kaamData';
import { translateCity, translateTrade, UI_TRANSLATIONS } from '../data/i18n';

export interface LiveToolAction {
  action: 'filter_jobs' | 'open_job' | 'call_employer' | 'accept_job' | 'navigate_screen';
  summary?: string;
  jobId?: string;
  screen?: string;
  args?: {
    city?: string;
    area?: string;
    trade?: TradeType | string;
    sortBy?: SortOption;
    radiusKm?: RadiusOption;
  };
}

interface LiveVoiceModalProps {
  mode: AppMode;
  language: string;
  languageCode?: LanguageCode;
  jobs: JobListing[];
  onClose: () => void;
  onApplyVoiceFilter?: (spokenText: string) => void;
  onToolAction?: (toolAction: LiveToolAction) => void;
}

interface TranscriptEntry {
  id: string;
  role: 'user' | 'assistant' | 'action';
  text: string;
}

function float32ToInt16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Int16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const float32 = new Float32Array(bytes.byteLength / 2);
  for (let i = 0; i < float32.length; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

export const LiveVoiceModal: React.FC<LiveVoiceModalProps> = ({
  mode,
  language,
  languageCode = 'en-IN',
  jobs,
  onClose,
  onApplyVoiceFilter,
  onToolAction,
}) => {
  const [status, setStatus] = useState<'connecting' | 'live' | 'error' | 'closed'>('connecting');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isModelSpeaking, setIsModelSpeaking] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const isMutedRef = useRef(false);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const jobsRef = useRef(jobs);
  const onToolActionRef = useRef(onToolAction);

  useEffect(() => {
    jobsRef.current = jobs;
    onToolActionRef.current = onToolAction;
  });

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcripts]);

  const stopPlaybackQueue = () => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // ignore already stopped
      }
    }
    activeSourcesRef.current = [];
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsModelSpeaking(false);
  };

  const schedulePcmPlayback = (base64Pcm: string) => {
    const outCtx = outputAudioCtxRef.current;
    if (!outCtx) return;

    if (outCtx.state === 'suspended') {
      void outCtx.resume();
    }

    const float32 = base64Int16ToFloat32(base64Pcm);
    const buffer = outCtx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const source = outCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(outCtx.destination);

    const now = outCtx.currentTime;
    if (nextStartTimeRef.current < now) {
      nextStartTimeRef.current = now + 0.02;
    }

    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += buffer.duration;
    setIsModelSpeaking(true);

    activeSourcesRef.current.push(source);
    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
      if (activeSourcesRef.current.length === 0) {
        setIsModelSpeaking(false);
      }
    };
  };

  const appendTranscript = (role: 'user' | 'assistant' | 'action', chunk: string) => {
    if (!chunk.trim()) return;
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (role !== 'action' && last && last.role === role) {
        return [
          ...prev.slice(0, -1),
          { ...last, text: `${last.text}${chunk}` },
        ];
      }
      return [
        ...prev,
        { id: `${Date.now()}-${Math.random()}`, role, text: chunk },
      ];
    });
  };

  const cleanupResources = () => {
    stopPlaybackQueue();
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // ignore
      }
      processorRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (inputAudioCtxRef.current) {
      void inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }
    if (outputAudioCtxRef.current) {
      void outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
    }
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.close();
    }
    wsRef.current = null;
  };

  useEffect(() => {
    let cancelled = false;

    const initLiveSession = async () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsUrl = `${protocol}//${window.location.host}/api/live?mode=${encodeURIComponent(
          mode
        )}&lang=${encodeURIComponent(language)}`;

        const outputCtx = new AudioContext({ sampleRate: 24000 });
        outputAudioCtxRef.current = outputCtx;

        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onmessage = (event) => {
          if (cancelled) return;
          const msg = JSON.parse(event.data);

          if (msg.type === 'ready') {
            setStatus('live');
            const compactJobs = jobsRef.current.map((j) => ({
              id: j.id,
              title: j.title,
              trade: j.trade,
              city: j.city,
              area: j.area,
              pay: j.pay,
              payLabel: j.payLabel,
              status: j.status,
              isFair: j.isFair,
              asksAdvanceFee: j.asksAdvanceFee,
              employerName: j.employer.name,
              verified: j.employer.verified,
              phone: j.employer.phone,
              distanceKm: j.distanceKm,
            }));
            ws.send(JSON.stringify({ type: 'context', jobs: compactJobs }));
            void startMicrophoneCapture(ws);
          } else if (msg.type === 'audio' && msg.data) {
            schedulePcmPlayback(msg.data);
          } else if (msg.type === 'inputTranscript' && msg.text) {
            appendTranscript('user', msg.text);
          } else if (msg.type === 'outputTranscript' && msg.text) {
            appendTranscript('assistant', msg.text);
          } else if (msg.type === 'toolAction') {
            const actionPayload: LiveToolAction = {
              action: msg.action,
              summary: msg.summary,
              jobId: msg.jobId,
              screen: msg.screen,
              args: msg.args,
            };
            appendTranscript('action', msg.summary || `Executed ${msg.action}`);
            onToolActionRef.current?.(actionPayload);
          } else if (msg.type === 'interrupted') {
            stopPlaybackQueue();
          } else if (msg.type === 'error') {
            setStatus('error');
            setErrorMsg(msg.message || 'Live API connection error.');
          } else if (msg.type === 'closed') {
            setStatus((prev) => (prev === 'error' ? prev : 'closed'));
          }
        };

        ws.onerror = () => {
          if (!cancelled) {
            setStatus('error');
            setErrorMsg('Unable to reach Live Voice WebSocket server.');
          }
        };

        ws.onclose = () => {
          if (!cancelled) {
            setStatus((prev) => (prev === 'error' ? prev : 'closed'));
          }
        };
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setErrorMsg(err instanceof Error ? err.message : 'Failed to initialize Live API.');
        }
      }
    };

    const startMicrophoneCapture = async (ws: WebSocket) => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        mediaStreamRef.current = stream;
        const inputCtx = new AudioContext({ sampleRate: 16000 });
        inputAudioCtxRef.current = inputCtx;

        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        source.connect(processor);
        processor.connect(inputCtx.destination);

        processor.onaudioprocess = (e) => {
          if (cancelled || isMutedRef.current || ws.readyState !== WebSocket.OPEN) return;
          const floatData = e.inputBuffer.getChannelData(0);
          const base64Audio = float32ToInt16Base64(floatData);
          ws.send(JSON.stringify({ type: 'audio', data: base64Audio }));
        };
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? `Microphone access unavailable (${err.message}). You can still type below.`
            : 'Microphone unavailable. You can still type below.'
        );
      }
    };

    void initLiveSession();

    return () => {
      cancelled = true;
      cleanupResources();
    };
  }, [mode, language]);

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = textInput.trim();
    if (!clean || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ type: 'text', text: clean }));
    appendTranscript('user', clean);
    setTextInput('');
  };

  const userSpeechCombined = transcripts
    .filter((t) => t.role === 'user')
    .map((t) => t.text)
    .join(' ')
    .trim();
  const detectedKeywords = parseVoiceOrTextPrompt(userSpeechCombined);
  const hasDetectedKeywords = Boolean(
    detectedKeywords.city ||
      detectedKeywords.area ||
      detectedKeywords.trade ||
      detectedKeywords.timing ||
      detectedKeywords.sortBy !== 'distance'
  );

  const tLive = UI_TRANSLATIONS[languageCode]?.liveVoice || UI_TRANSLATIONS['en-IN'].liveVoice;
  const highestPayLabel: Record<LanguageCode, string> = {
    'en-IN': 'Highest Pay',
    'hi-IN': 'सबसे ज़्यादा वेतन',
    'kn-IN': 'ಅತಿ ಹೆಚ್ಚು ಕೂಲಿ',
    'ta-IN': 'அதிக சம்பளம்',
    'te-IN': 'అత్యధిక వేతనం',
    'mr-IN': 'सर्वाधिक मजुरी',
  };
  const fairVerifiedLabel: Record<LanguageCode, string> = {
    'en-IN': 'Verified & Fair',
    'hi-IN': 'वेरिफाइड और उचित',
    'kn-IN': 'ವೆರಿಫೈಡ್ ಮತ್ತು ನ್ಯಾಯಯುತ',
    'ta-IN': 'சரிபார்க்கப்பட்டது & நியாயம்',
    'te-IN': 'వెరిఫైడ్ & న్యాయమైనది',
    'mr-IN': 'व्हेरिफाइड आणि योग्य',
  };
  const showSortedLabel: Record<LanguageCode, string> = {
    'en-IN': 'Show Sorted Matching Jobs',
    'hi-IN': 'छांटे गए काम दिखाएं',
    'kn-IN': 'ಹೊಂದಾಣಿಕೆಯ ಕೆಲಸಗಳನ್ನು ತೋರಿಸಿ',
    'ta-IN': 'பொருந்தும் வேலைகளைக் காட்டு',
    'te-IN': 'సరిపోయే పనులు చూపించు',
    'mr-IN': 'जुळणारी कामे दाखवा',
  };
  const filterUsingPrefix: Record<LanguageCode, string> = {
    'en-IN': 'Filter Jobs:',
    'hi-IN': 'काम छांटें:',
    'kn-IN': 'ಕೆಲಸ ಹುಡುಕಿ:',
    'ta-IN': 'வேலை தேடு:',
    'te-IN': 'పనులు ఫిల్టర్:',
    'mr-IN': 'कामे निवडा:',
  };

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl p-4 sm:p-5 shadow-2xl border border-slate-100 screen-view flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                status === 'live'
                  ? 'bg-[#C2410C] text-white mic-pulse'
                  : status === 'error'
                  ? 'bg-red-100 text-red-600'
                  : 'bg-[#EEF0FA] text-[#1B1F6B]'
              }`}
            >
              {isModelSpeaking ? (
                <Volume2 className="w-5 h-5 animate-pulse" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#1B1F6B] leading-tight">
                {tLive.title}
              </h3>
              <p className="text-[11px] font-semibold text-[#64748B]">
                {status === 'connecting' && tLive.connecting}
                {status === 'live' && (isModelSpeaking ? tLive.speaking : tLive.listening)}
                {status === 'error' && tLive.errorStatus}
                {status === 'closed' && tLive.standby}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              cleanupResources();
              if (mode === 'worker' && onApplyVoiceFilter && hasDetectedKeywords) {
                onApplyVoiceFilter(userSpeechCombined);
              }
              onClose();
            }}
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1 active:scale-95 transition-transform"
          >
            <PhoneOff className="w-3.5 h-3.5" />
            {tLive.endVoice}
          </button>
        </div>

        {/* Error Notice */}
        {errorMsg && (
          <div className="mt-2.5 bg-red-50 border border-red-200 rounded-2xl p-2.5 flex items-start gap-2 text-[11px] text-red-800 shrink-0">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Live Transcript Feed */}
        <div className="flex-1 overflow-y-auto scroll-area py-3 space-y-2.5 min-h-[190px]">
          {transcripts.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 text-center space-y-1.5 my-4">
              <p className="text-xs font-bold text-[#1B1F6B]">
                {status === 'live' ? tLive.speakPrompt : tLive.connecting}
              </p>
              <p className="text-[11px] text-[#64748B]">
                {tLive.trySaying} &quot;{tLive.sample1}&quot; · &quot;{tLive.sample2}&quot; · &quot;{tLive.sample3}&quot;
              </p>
            </div>
          ) : (
            transcripts.map((entry) =>
              entry.role === 'action' ? (
                <div key={entry.id} className="flex justify-center">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-3 py-1.5 text-[11px] font-bold">
                    <Zap className="w-3.5 h-3.5 text-[#C2410C]" />
                    <span>
                      {tLive.actionLabel}: {entry.text}
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  key={entry.id}
                  className={`flex ${entry.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      entry.role === 'user'
                        ? 'bg-[#DCF8C6] text-slate-900 rounded-br-sm border border-emerald-200'
                        : 'bg-[#EEF0FA] text-[#1B1F6B] rounded-bl-sm border border-indigo-200 font-medium'
                    }`}
                  >
                    <span className="block text-[9.5px] font-bold opacity-65 mb-0.5">
                      {entry.role === 'user' ? tLive.youLabel : tLive.helperLabel}
                    </span>
                    {entry.text}
                  </div>
                </div>
              )
            )
          )}
          <div ref={scrollRef} />
        </div>

        {/* Live Detected Keywords + Apply to Worker Job Filter */}
        {mode === 'worker' && onApplyVoiceFilter && userSpeechCombined && (
          <div className="mb-2.5 space-y-2 shrink-0">
            {hasDetectedKeywords && (
              <div className="flex flex-wrap gap-1.5 bg-[#EEF0FA]/70 border border-indigo-100 rounded-2xl p-2">
                {detectedKeywords.city && (
                  <span className="inline-flex items-center gap-1 bg-white text-[#1B1F6B] border border-indigo-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                    <MapPin className="w-3 h-3 text-[#C2410C]" />
                    {translateCity(detectedKeywords.city, languageCode)}
                  </span>
                )}
                {detectedKeywords.area && (
                  <span className="inline-flex items-center gap-1 bg-white text-[#1B1F6B] border border-indigo-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                    <MapPin className="w-3 h-3 text-[#C2410C]" />
                    {detectedKeywords.area}
                  </span>
                )}
                {detectedKeywords.trade && (
                  <span className="inline-flex items-center gap-1 bg-white text-[#1B1F6B] border border-indigo-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                    <Zap className="w-3 h-3 text-[#C2410C]" />
                    {translateTrade(detectedKeywords.trade, languageCode)}
                  </span>
                )}
                {detectedKeywords.sortBy !== 'distance' && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                    <ArrowUpDown className="w-3 h-3" />
                    {detectedKeywords.sortBy === 'pay-high'
                      ? highestPayLabel[languageCode]
                      : fairVerifiedLabel[languageCode]}
                  </span>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                cleanupResources();
                onApplyVoiceFilter(userSpeechCombined);
                onClose();
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
            >
              <Search className="w-3.5 h-3.5" />
              {hasDetectedKeywords
                ? showSortedLabel[languageCode]
                : `${filterUsingPrefix[languageCode]} "${userSpeechCombined.slice(0, 28)}${userSpeechCombined.length > 28 ? '...' : ''}"`}
            </button>
          </div>
        )}

        {/* Controls: Mic Mute + Type Turn */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsMuted((m) => !m)}
            disabled={status !== 'live'}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isMuted
                ? 'bg-red-100 text-red-700'
                : 'bg-[#1B1F6B] text-white'
            } disabled:opacity-40`}
            title={isMuted ? tLive.tapToStart : tLive.listeningNow}
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <form onSubmit={handleSendText} className="flex-1 flex items-center gap-1.5">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              disabled={status !== 'live'}
              placeholder={tLive.placeholder}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-[#1B1F6B] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={status !== 'live' || !textInput.trim()}
              className="w-10 h-10 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white flex items-center justify-center shrink-0 disabled:opacity-40 active:scale-95 transition-transform"
              aria-label={tLive.placeholder}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
