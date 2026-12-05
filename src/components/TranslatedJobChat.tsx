import React, { useEffect, useRef, useState } from 'react';
import { Languages, Mic, Send, Volume2, Loader2 } from 'lucide-react';
import { AppMode, JobChatMessage, JobListing, LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES, speakGuidance } from '../data/voiceGuide';
import { UI_TRANSLATIONS } from '../data/i18n';

interface TranslatedJobChatProps {
  job: JobListing;
  viewerRole: AppMode;
  viewerName: string;
  viewerLanguage: LanguageCode;
  messages: JobChatMessage[];
  onSendMessage: (msg: JobChatMessage) => void;
  onShowToast?: (msg: string) => void;
}

const WORKER_QUICK_PHRASES: Array<Record<LanguageCode, string>> = [
  {
    'en-IN': 'I have left for the site and will reach in 20 minutes.',
    'hi-IN': 'मैं साइट के लिए निकल चुका हूँ और 20 मिनट में पहुँच जाऊँगा।',
    'kn-IN': 'ನಾನು ಸೈಟ್‌ಗೆ ಹೊರಟಿದ್ದೇನೆ, 20 ನಿಮಿಷಗಳಲ್ಲಿ ತಲುಪುತ್ತೇನೆ.',
    'ta-IN': 'நான் தளத்திற்குக் கிளம்பிவிட்டேன், 20 நிமிடத்தில் வந்துவிடுவேன்.',
    'te-IN': 'నేను సైట్‌కు బయలుదేరాను, 20 నిమిషాల్లో చేరుకుంటాను.',
    'mr-IN': 'मी साइटसाठी निघालो आहे आणि 20 मिनिटांत पोहोचेन.',
  },
  {
    'en-IN': 'Please share the gate number or landmark.',
    'hi-IN': 'कृपया गेट नंबर या पास का लैंडमार्क बताएं।',
    'kn-IN': 'ದಯವಿಟ್ಟು ಗೇಟ್ ಸಂಖ್ಯೆ ಅಥವಾ ಹತ್ತಿರದ ಗುರುತು ತಿಳಿಸಿ.',
    'ta-IN': 'தயவுசெய்து கேட் எண் அல்லது அடையாளத்தைத் தெரிவிக்கவும்.',
    'te-IN': 'దయచేసి గేట్ నంబర్ లేదా ల్యాండ్‌మార్క్ చెప్పండి.',
    'mr-IN': 'कृपया गेट क्रमांक किंवा जवळची खूण सांगा.',
  },
  {
    'en-IN': 'Work is complete, please verify check-in and pay via UPI.',
    'hi-IN': 'काम पूरा हो गया है, कृपया चेक-इन सत्यापित करें और UPI से भुगतान करें।',
    'kn-IN': 'ಕೆಲಸ ಪೂರ್ಣಗೊಂಡಿದೆ, ದಯವಿಟ್ಟು ಚೆಕ್-ಇನ್ ಪರಿಶೀಲಿಸಿ UPI ಪಾವತಿ ಮಾಡಿ.',
    'ta-IN': 'வேலை முடிந்துவிட்டது, வருகையை உறுதி செய்து UPI மூலம் பணம் அனுப்பவும்.',
    'te-IN': 'పని పూర్తయింది, దయచేసి చెక్-ఇన్ వెరిఫై చేసి UPI ద్వారా చెల్లించండి.',
    'mr-IN': 'काम पूर्ण झाले आहे, कृपया चेक-इन तपासा आणि UPI द्वारे पेमेंट करा.',
  },
];

const EMPLOYER_QUICK_PHRASES: Array<Record<LanguageCode, string>> = [
  {
    'en-IN': 'Come to the main gate and call me on arrival.',
    'hi-IN': 'मेन गेट पर आएं और पहुँचकर मुझे कॉल करें।',
    'kn-IN': 'ಮುಖ್ಯ ಗೇಟ್ ಬಳಿ ಬಂದು ತಲುಪಿದ ತಕ್ಷಣ ನನಗೆ ಕರೆ ಮಾಡಿ.',
    'ta-IN': 'மெயின் கேட்டுக்கு வந்து, வந்தவுடன் எனக்கு அழைக்கவும்.',
    'te-IN': 'మెయిన్ గేట్ వద్దకు వచ్చి చేరుకోగానే నాకు కాల్ చేయండి.',
    'mr-IN': 'मुख्य गेटवर या आणि पोहोचल्यावर मला कॉल करा.',
  },
  {
    'en-IN': 'Please bring your multimeter and insulation tape.',
    'hi-IN': 'कृपया अपना मल्टीमीटर और इंसुलेशन टेप साथ लाएं।',
    'kn-IN': 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮಲ್ಟಿಮೀಟರ್ ಮತ್ತು ಇನ್ಸುಲೇಶನ್ ಟೇಪ್ ತನ್ನಿ.',
    'ta-IN': 'தயவுசெய்து உங்கள் மல்டிமீட்டர் மற்றும் இன்சுலேஷன் டேப்பைக் கொண்டு வாருங்கள்.',
    'te-IN': 'దయచేసి మీ మల్టీమీటర్ మరియు ఇన్సులేషన్ టేప్ తీసుకురండి.',
    'mr-IN': 'कृपया तुमचे मल्टीमीटर आणि इन्सुलेशन टेप सोबत आणा.',
  },
  {
    'en-IN': 'Great work! Attendance verified and UPI payment sent.',
    'hi-IN': 'बहुत बढ़िया काम! उपस्थिति सत्यापित हो गई और UPI भुगतान भेज दिया गया।',
    'kn-IN': 'ಅತ್ಯುತ್ತಮ ಕೆಲಸ! ಹಾಜರಾತಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಮತ್ತು UPI ಪಾವತಿ ಕಳುಹಿಸಲಾಗಿದೆ.',
    'ta-IN': 'சிறப்பான வேலை! வருகை உறுதி செய்யப்பட்டு UPI பணம் அனுப்பப்பட்டது.',
    'te-IN': 'చాలా మంచి పని! హాజరు వెరిఫై చేయబడింది మరియు UPI చెల్లింపు పంపబడింది.',
    'mr-IN': 'उत्कृष्ट काम! हजेरी सत्यापित झाली आहे आणि UPI पेमेंट पाठवले आहे.',
  },
];

const EXTRA_CHAT_LABELS: Record<
  LanguageCode,
  { subtitle: (langLabel: string) => string; listen: string; voiceUnavailable: string }
> = {
  'en-IN': {
    subtitle: (l) => `Speak or type in ${l} — the other side reads in their language`,
    listen: 'Listen',
    voiceUnavailable: 'Voice input unavailable in this browser — type your message below.',
  },
  'hi-IN': {
    subtitle: (l) => `${l} में बोलें या लिखें — दूसरी तरफ उनकी भाषा में दिखेगा`,
    listen: 'सुनें',
    voiceUnavailable: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है — नीचे संदेश लिखें।',
  },
  'kn-IN': {
    subtitle: (l) => `${l} ನಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಬರೆಯಿರಿ — ಎದುರು ಭಾಗದವರಿಗೆ ಅವರ ಭಾಷೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ`,
    listen: 'ಕೇಳಿ',
    voiceUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ — ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
  },
  'ta-IN': {
    subtitle: (l) => `${l}-ல் பேசுங்கள் அல்லது எழுதுங்கள் — மறுபுறம் அவர்களின் மொழியில் படிப்பார்கள்`,
    listen: 'கேள்',
    voiceUnavailable: 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை — கீழே தட்டச்சு செய்க.',
  },
  'te-IN': {
    subtitle: (l) => `${l} లో మాట్లాడండి లేదా రాయండి — అవతలి వారికి వారి భాషలో కనిపిస్తుంది`,
    listen: 'వినండి',
    voiceUnavailable: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ లేదు — క్రింద సందేశం రాయండి.',
  },
  'mr-IN': {
    subtitle: (l) => `${l} मध्ये बोला किंवा लिहा — समोरच्या व्यक्तीला त्यांच्या भाषेत दिसेल`,
    listen: 'ऐका',
    voiceUnavailable: 'या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही — खाली संदेश लिहा.',
  },
};

function buildFallbackTranslations(
  text: string,
  sourceLang: LanguageCode
): Partial<Record<LanguageCode, string>> {
  const clean = text.trim();
  const allRows = [...WORKER_QUICK_PHRASES, ...EMPLOYER_QUICK_PHRASES];
  const matched = allRows.find((row) =>
    Object.values(row).some((val) => val.toLowerCase() === clean.toLowerCase())
  );
  if (matched) {
    return { ...matched };
  }
  const result: Partial<Record<LanguageCode, string>> = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    result[lang.code] = clean;
  }
  result[sourceLang] = clean;
  return result;
}

export const TranslatedJobChat: React.FC<TranslatedJobChatProps> = ({
  job,
  viewerRole,
  viewerName,
  viewerLanguage,
  messages,
  onSendMessage,
  onShowToast,
}) => {
  const [activeLang, setActiveLang] = useState<LanguageCode>(viewerLanguage);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const recRef = useRef<{ stop: () => void; abort: () => void } | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveLang(viewerLanguage);
  }, [viewerLanguage]);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.abort();
      } catch {
        // ignore
      }
    };
  }, []);

  const tChat = UI_TRANSLATIONS[activeLang]?.translatedChat || UI_TRANSLATIONS['en-IN'].translatedChat;
  const extra = EXTRA_CHAT_LABELS[activeLang] || EXTRA_CHAT_LABELS['en-IN'];
  const quickRows = viewerRole === 'worker' ? WORKER_QUICK_PHRASES : EMPLOYER_QUICK_PHRASES;

  const handleSend = async (rawText?: string) => {
    const clean = (rawText ?? draft).trim();
    if (!clean || sending) return;
    setDraft('');
    setSending(true);

    let translations: Partial<Record<LanguageCode, string>> = buildFallbackTranslations(
      clean,
      activeLang
    );
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 6500);
      const res = await fetch('/api/translate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          text: clean,
          sourceLang: activeLang,
          targetLangs: SUPPORTED_LANGUAGES.map((l) => l.code),
        }),
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as {
          translations?: Partial<Record<LanguageCode, string>>;
        };
        if (data.translations && typeof data.translations === 'object') {
          translations = {
            ...translations,
            ...data.translations,
            [activeLang]: clean,
          };
        }
      }
    } catch {
      // Seamless fallback translations preserved
    } finally {
      setSending(false);
    }

    const message: JobChatMessage = {
      id: `msg-${Date.now()}`,
      jobId: job.id,
      senderUid: 'local',
      senderName: viewerName,
      senderRole: viewerRole,
      originalText: clean,
      sourceLang: activeLang,
      translations,
      createdAtLabel: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    onSendMessage(message);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  const toggleVoiceInput = () => {
    if (listening) {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (ev: { results: ArrayLike<{ isFinal?: boolean; 0?: { transcript?: string } }> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
        abort: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (ev: { results: ArrayLike<{ isFinal?: boolean; 0?: { transcript?: string } }> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
        abort: () => void;
      };
    };

    const RecClass = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!RecClass) {
      onShowToast?.(extra.voiceUnavailable);
      return;
    }

    const rec = new RecClass();
    rec.lang = activeLang;
    rec.interimResults = true;
    rec.continuous = false;
    recRef.current = rec;
    let latest = '';

    rec.onresult = (ev) => {
      let combined = '';
      for (let i = 0; i < ev.results.length; i++) {
        combined += ev.results[i]?.[0]?.transcript || '';
      }
      latest = combined.trim();
      setDraft(latest);
    };
    rec.onerror = () => {
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
      if (latest) {
        void handleSend(latest);
      }
    };

    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const activeLangOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === activeLang) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-xl bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center shrink-0">
            <Languages className="w-4 h-4 text-[#C2410C]" />
          </span>
          <div className="min-w-0">
            <h4 className="text-xs font-extrabold text-[#1B1F6B] truncate">
              {tChat.title} · {job.title}
            </h4>
            <p className="text-[10.5px] text-[#64748B] truncate">
              {extra.subtitle(activeLangOption.nativeLabel)}
            </p>
          </div>
        </div>

        <select
          value={activeLang}
          onChange={(e) => setActiveLang(e.target.value as LanguageCode)}
          className="text-[11px] font-bold bg-[#EEF0FA] text-[#1B1F6B] border border-indigo-200 rounded-xl px-2.5 py-1.5 outline-none"
          aria-label={tChat.viewingIn}
        >
          {SUPPORTED_LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.nativeLabel} ({l.label})
            </option>
          ))}
        </select>
      </div>

      {/* Message Thread */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 max-h-56 overflow-y-auto space-y-2.5">
        {messages.length === 0 ? (
          <p className="text-[11px] text-[#64748B] text-center py-4">{tChat.emptyState}</p>
        ) : (
          messages.map((m) => {
            const isMine = m.senderRole === viewerRole;
            const translated = m.translations[activeLang] || m.originalText;
            const showOriginal = translated !== m.originalText;

            return (
              <div
                key={m.id}
                className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs space-y-1 shadow-2xs ${
                    isMine
                      ? 'bg-[#1B1F6B] text-white'
                      : 'bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] opacity-80 font-bold">
                    <span>
                      {m.senderName} ({m.senderRole === 'worker' ? tChat.roleWorker : tChat.roleEmployer})
                    </span>
                    <span>{m.createdAtLabel}</span>
                  </div>
                  <p className="font-semibold leading-snug">{translated}</p>
                  {showOriginal && (
                    <p
                      className={`text-[10px] pt-1 border-t ${
                        isMine ? 'border-white/20 text-indigo-200' : 'border-slate-100 text-slate-500'
                      }`}
                    >
                      {tChat.originalLabel} ({m.sourceLang}): {m.originalText}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => speakGuidance(translated, activeLang)}
                    className={`inline-flex items-center gap-1 text-[10px] font-bold mt-0.5 ${
                      isMine ? 'text-orange-300' : 'text-[#C2410C]'
                    }`}
                  >
                    <Volume2 className="w-3 h-3" />
                    {extra.listen}
                  </button>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Phrases */}
      <div className="flex flex-wrap gap-1.5">
        {quickRows.map((row, idx) => {
          const phrase = row[activeLang] || row['en-IN'];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => void handleSend(phrase)}
              className="text-[10.5px] font-semibold bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] px-2.5 py-1 rounded-xl text-left transition-colors"
            >
              {phrase}
            </button>
          );
        })}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleSend();
        }}
        className="flex items-center gap-1.5"
      >
        <button
          type="button"
          onClick={toggleVoiceInput}
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
            listening
              ? 'bg-red-600 text-white animate-pulse'
              : 'bg-[#EEF0FA] text-[#1B1F6B] hover:bg-indigo-100'
          }`}
          aria-label={activeLangOption.nativeLabel}
          title={activeLangOption.nativeLabel}
        >
          <Mic className="w-4 h-4" />
        </button>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={tChat.placeholder(activeLangOption.nativeLabel)}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium outline-none focus:border-[#1B1F6B]"
        />
        <button
          type="submit"
          disabled={!draft.trim() || sending}
          className="bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-50 text-white px-3 h-9 rounded-xl text-xs font-bold inline-flex items-center gap-1 shrink-0"
        >
          {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          <span>{sending ? tChat.sending : tChat.send}</span>
        </button>
      </form>
    </div>
  );
};
