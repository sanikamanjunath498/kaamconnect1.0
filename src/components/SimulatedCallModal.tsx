import React, { useEffect, useState } from 'react';
import { Phone, PhoneCall, PhoneOff, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { JobListing, LanguageCode } from '../types';
import { formatRupeesDaily, translateDuration } from '../data/i18n';

interface SimulatedCallModalProps {
  job: JobListing;
  isAccepted: boolean;
  language?: LanguageCode;
  onClose: () => void;
  onAcceptAfterCall: (jobId: string) => void;
  onReportEmployer: (job: JobListing) => void;
}

type CallStage = 'ringing' | 'connected' | 'ended';

interface SimCallCopy {
  simVoiceCall: string;
  ringing: string;
  cancel: string;
  answerDemo: string;
  connected: string;
  liveConfirmation: string;
  workLabel: string;
  dailyPayAgreed: string;
  advanceWarning: string;
  zeroAdvanceNote: string;
  endCallConfirm: string;
  callCompleted: string;
  readyToLock: (title: string, employer: string) => string;
  scamAlertTitle: string;
  scamAlertBody: string;
  reportAdvanceBtn: string;
  acceptNote: string;
  alreadyAccepted: string;
  acceptUpdateBtn: string;
  close: string;
}

const SIM_CALL_TEXT: Record<LanguageCode, SimCallCopy> = {
  'en-IN': {
    simVoiceCall: 'Simulated Voice Call',
    ringing: 'Ringing employer...',
    cancel: 'Cancel',
    answerDemo: 'Answer Demo',
    connected: 'Connected',
    liveConfirmation: 'Live Call Confirmation',
    workLabel: 'Work:',
    dailyPayAgreed: 'Daily pay agreed:',
    advanceWarning: 'Warning: Employer asked for advance fee!',
    zeroAdvanceNote: 'Zero advance fee · Direct UPI/cash payout',
    endCallConfirm: 'End Call & Confirm Action',
    callCompleted: 'Call Completed',
    readyToLock: (title, employer) => `Ready to lock in ${title} with ${employer}?`,
    scamAlertTitle: 'Scam Guardrail Alert:',
    scamAlertBody: 'This listing is flagged for asking an advance fee. KaamConnect recommends reporting instead of accepting.',
    reportAdvanceBtn: 'Report Advance-Fee Listing',
    acceptNote: "Accepting updates the employer's listing to Accepted and adds +1 verified job to your Skill Passport.",
    alreadyAccepted: 'Already Accepted in Passport',
    acceptUpdateBtn: 'Accept Job & Update Skill Passport',
    close: 'Close',
  },
  'hi-IN': {
    simVoiceCall: 'सिमुलेटेड वॉइस कॉल',
    ringing: 'नियोक्ता को घंटी जा रही है...',
    cancel: 'रद्द करें',
    answerDemo: 'डेमो कॉल उठाएं',
    connected: 'कॉल जुड़ी हुई है',
    liveConfirmation: 'लाइव कॉल पुष्टि',
    workLabel: 'काम:',
    dailyPayAgreed: 'तय दैनिक वेतन:',
    advanceWarning: 'चेतावनी: नियोक्ता ने एडवांस फीस मांगी है!',
    zeroAdvanceNote: 'कोई एडवांस फीस नहीं · सीधा UPI/नकद भुगतान',
    endCallConfirm: 'कॉल समाप्त करें और पुष्टि करें',
    callCompleted: 'कॉल पूरी हुई',
    readyToLock: (title, employer) => `क्या आप ${employer} के साथ ${title} पक्का करने के लिए तैयार हैं?`,
    scamAlertTitle: 'स्कैम सुरक्षा चेतावनी:',
    scamAlertBody: 'यह काम एडवांस फीस मांगने के लिए चिह्नित है। KaamConnect इसे स्वीकार करने के बजाय रिपोर्ट करने की सलाह देता है।',
    reportAdvanceBtn: 'एडवांस-फीस काम रिपोर्ट करें',
    acceptNote: 'स्वीकार करने पर नियोक्ता की सूची स्वीकृत दिखेगी और आपके स्किल पासपोर्ट में +1 सत्यापित काम जुड़ जाएगा।',
    alreadyAccepted: 'पासपोर्ट में पहले से स्वीकृत',
    acceptUpdateBtn: 'काम स्वीकार करें और पासपोर्ट अपडेट करें',
    close: 'बंद करें',
  },
  'kn-IN': {
    simVoiceCall: 'ಸಿಮ್ಯುಲೇಟೆಡ್ ಧ್ವನಿ ಕರೆ',
    ringing: 'ಮಾಲೀಕರಿಗೆ ಕರೆ ಹೋಗುತ್ತಿದೆ...',
    cancel: 'ರದ್ದುಮಾಡಿ',
    answerDemo: 'ಡೆಮೋ ಕರೆ ಸ್ವೀಕರಿಸಿ',
    connected: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
    liveConfirmation: 'ಲೈವ್ ಕರೆ ದೃಢೀಕರಣ',
    workLabel: 'ಕೆಲಸ:',
    dailyPayAgreed: 'ಒಪ್ಪಿದ ದಿನಗೂಲಿ:',
    advanceWarning: 'ಎಚ್ಚರಿಕೆ: ಮಾಲೀಕರು ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳಿದ್ದಾರೆ!',
    zeroAdvanceNote: 'ಶೂನ್ಯ ಮುಂಗಡ ಶುಲ್ಕ · ನೇರ UPI/ನಗದು ಪಾವತಿ',
    endCallConfirm: 'ಕರೆ ಮುಗಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ',
    callCompleted: 'ಕರೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
    readyToLock: (title, employer) => `${employer} ಅವರೊಂದಿಗೆ ${title} ಲಾಕ್ ಮಾಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ?`,
    scamAlertTitle: 'ವಂಚನೆ ರಕ್ಷಣೆ ಎಚ್ಚರಿಕೆ:',
    scamAlertBody: 'ಈ ಪೋಸ್ಟ್ ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುತ್ತಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ. ಒಪ್ಪಿಕೊಳ್ಳುವ ಬದಲು ದೂರು ನೀಡಲು KaamConnect ಶಿಫಾರಸು ಮಾಡುತ್ತದೆ.',
    reportAdvanceBtn: 'ಮುಂಗಡ ಶುಲ್ಕ ಪೋಸ್ಟ್ ವರದಿ ಮಾಡಿ',
    acceptNote: 'ಒಪ್ಪಿಕೊಂಡರೆ ಮಾಲೀಕರ ಪಟ್ಟಿ ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ ಎಂದು ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್‌ಗೆ +1 ಕೆಲಸ ಸೇರುತ್ತದೆ.',
    alreadyAccepted: 'ಪಾಸ್‌ಪೋರ್ಟ್‌ನಲ್ಲಿ ಈಗಾಗಲೇ ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ',
    acceptUpdateBtn: 'ಕೆಲಸ ಒಪ್ಪಿಕೊಳ್ಳಿ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್ ನವೀಕರಿಸಿ',
    close: 'ಮುಚ್ಚಿ',
  },
  'ta-IN': {
    simVoiceCall: 'மாதிரி குரல் அழைப்பு',
    ringing: 'முதலாளிக்கு அழைப்பு செல்கிறது...',
    cancel: 'ரத்து செய்',
    answerDemo: 'டெமோ அழைப்பை எடு',
    connected: 'இணைக்கப்பட்டது',
    liveConfirmation: 'நேரலை அழைப்பு உறுதிப்படுத்தல்',
    workLabel: 'வேலை:',
    dailyPayAgreed: 'ஒப்புக்கொண்ட தினசரி கூலி:',
    advanceWarning: 'எச்சரிக்கை: முதலாளி முன்பணம் கேட்டார்!',
    zeroAdvanceNote: 'முன்பணம் இல்லை · நேரடி UPI/ரொக்கப் பணம்',
    endCallConfirm: 'அழைப்பை முடித்து உறுதி செய்',
    callCompleted: 'அழைப்பு முடிந்தது',
    readyToLock: (title, employer) => `${employer} உடன் ${title} வேலையை உறுதி செய்யத் தயாரா?`,
    scamAlertTitle: 'மோசடி பாதுகாப்பு எச்சரிக்கை:',
    scamAlertBody: 'இந்தப் பதிவு முன்பணம் கேட்பதாகக் குறிக்கப்பட்டுள்ளது. ஏற்பதற்குப் பதிலாக புகார் செய்ய KaamConnect பரிந்துரைக்கிறது.',
    reportAdvanceBtn: 'முன்பணப் பதிவைப் புகார் செய்',
    acceptNote: 'ஏற்றுக்கொண்டால் முதலாளி பட்டியல் ஏற்கப்பட்டது என மாறும், மேலும் உங்கள் திறன் பாஸ்போர்ட்டில் +1 வேலை சேரும்.',
    alreadyAccepted: 'பாஸ்போர்ட்டில் ஏற்கனவே ஏற்கப்பட்டது',
    acceptUpdateBtn: 'வேலையை ஏற்று பாஸ்போர்ட்டைப் புதுப்பி',
    close: 'மூடு',
  },
  'te-IN': {
    simVoiceCall: 'సిమ్యులేటెడ్ వాయిస్ కాల్',
    ringing: 'యజమానికి రింగ్ అవుతోంది...',
    cancel: 'రద్దు చేయండి',
    answerDemo: 'డెమో కాల్ ఎత్తండి',
    connected: 'కనెక్ట్ అయింది',
    liveConfirmation: 'లైవ్ కాల్ నిర్ధారణ',
    workLabel: 'పని:',
    dailyPayAgreed: 'అంగీకరించిన రోజువారీ వేతనం:',
    advanceWarning: 'హెచ్చరిక: యజమాని అడ్వాన్స్ ఫీజు అడిగారు!',
    zeroAdvanceNote: 'అడ్వాన్స్ ఫీజు లేదు · నేరుగా UPI/నగదు చెల్లింపు',
    endCallConfirm: 'కాల్ ముగించి నిర్ధారించండి',
    callCompleted: 'కాల్ పూర్తయింది',
    readyToLock: (title, employer) => `${employer} తో ${title} లాక్ చేయడానికి సిద్ధంగా ఉన్నారా?`,
    scamAlertTitle: 'మోసం రక్షణ హెచ్చరిక:',
    scamAlertBody: 'ఈ పోస్ట్ అడ్వాన్స్ ఫీజు అడుగుతున్నట్లు గుర్తించబడింది. అంగీకరించే బదులు రిపోర్ట్ చేయాలని KaamConnect సూచిస్తోంది.',
    reportAdvanceBtn: 'అడ్వాన్స్-ఫీజు పోస్ట్‌ను రిపోర్ట్ చేయండి',
    acceptNote: 'అంగీకరిస్తే యజమాని జాబితా అంగీకరించబడిందిగా మారుతుంది మరియు మీ స్కిల్ పాస్‌పోర్ట్‌కు +1 పని చేరుతుంది.',
    alreadyAccepted: 'పాస్‌పోర్ట్‌లో ఇప్పటికే అంగీకరించబడింది',
    acceptUpdateBtn: 'పని అంగీకరించి పాస్‌పోర్ట్ అప్‌డేట్ చేయండి',
    close: 'మూసివేయండి',
  },
  'mr-IN': {
    simVoiceCall: 'सिम्युलेटेड व्हॉइस कॉल',
    ringing: 'मालकाला रिंग जात आहे...',
    cancel: 'रद्द करा',
    answerDemo: 'डेमो कॉल उचला',
    connected: 'कनेक्ट झाले',
    liveConfirmation: 'लाइव्ह कॉल पडताळणी',
    workLabel: 'काम:',
    dailyPayAgreed: 'ठरलेली दैनिक मजुरी:',
    advanceWarning: 'इशारा: मालकाने अ‍ॅडव्हान्स फी मागितली आहे!',
    zeroAdvanceNote: 'शून्य अ‍ॅडव्हान्स फी · थेट UPI/रोख पेमेंट',
    endCallConfirm: 'कॉल संपवा आणि पुष्टी करा',
    callCompleted: 'कॉल पूर्ण झाला',
    readyToLock: (title, employer) => `${employer} सोबत ${title} लॉक करण्यासाठी तयार आहात का?`,
    scamAlertTitle: 'फसवणूक सुरक्षा इशारा:',
    scamAlertBody: 'ही जाहिरात अ‍ॅडव्हान्स फी मागण्यासाठी चिन्हांकित आहे. स्वीकारण्याऐवजी तक्रार नोंदवण्याची KaamConnect शिफारस करते.',
    reportAdvanceBtn: 'अ‍ॅडव्हान्स-फी जाहिरातीची तक्रार करा',
    acceptNote: 'स्वीकारल्यास मालकाची यादी स्वीकारली म्हणून अपडेट होईल आणि तुमच्या स्किल पासपोर्टमध्ये +1 सत्यापित काम जोडले जाईल.',
    alreadyAccepted: 'पासपोर्टमध्ये आधीच स्वीकारले आहे',
    acceptUpdateBtn: 'काम स्वीकारा आणि पासपोर्ट अपडेट करा',
    close: 'बंद करा',
  },
};

export const SimulatedCallModal: React.FC<SimulatedCallModalProps> = ({
  job,
  isAccepted,
  language = 'en-IN',
  onClose,
  onAcceptAfterCall,
  onReportEmployer,
}) => {
  const [stage, setStage] = useState<CallStage>('ringing');
  const [seconds, setSeconds] = useState(0);
  const t = SIM_CALL_TEXT[language] || SIM_CALL_TEXT['en-IN'];
  const localizedPay = formatRupeesDaily(job.pay, language);
  const localizedDuration = translateDuration(job.duration, language);

  useEffect(() => {
    if (stage === 'ringing') {
      const timer = setTimeout(() => {
        setStage('connected');
      }, 1700);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === 'connected') {
      const interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [stage]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view">
        {stage === 'ringing' && (
          <div className="text-center space-y-4 py-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              {t.simVoiceCall}
            </div>
            <div className="w-20 h-20 rounded-full bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center mx-auto mic-pulse border-2 border-[#1B1F6B]/20">
              <PhoneCall className="w-9 h-9 animate-bounce" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{job.employer.name}</h3>
              <p className="text-xs font-semibold text-[#64748B] tabular-nums mt-0.5">
                {job.employer.phone}
              </p>
              <p className="text-xs font-bold text-[#1B1F6B] mt-2">{t.ringing}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                onClick={onClose}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              >
                <PhoneOff className="w-4 h-4" />
                {t.cancel}
              </button>
              <button
                onClick={() => setStage('connected')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              >
                <Phone className="w-4 h-4" />
                {t.answerDemo}
              </button>
            </div>
          </div>
        )}

        {stage === 'connected' && (
          <div className="space-y-4 py-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                {t.connected}
              </span>
              <span className="text-xs font-bold text-[#1B1F6B] tabular-nums">
                {formatTimer(seconds)}
              </span>
            </div>

            <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              <div className="w-12 h-12 rounded-2xl bg-[#1B1F6B] text-white font-bold text-lg flex items-center justify-center shrink-0">
                {job.employer.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-extrabold text-slate-900 truncate">{job.employer.name}</h3>
                <p className="text-[11px] text-[#64748B] font-medium truncate">
                  {job.title} · {job.area} · {localizedPay}
                </p>
              </div>
            </div>

            <div className="bg-[#EEF0FA]/70 rounded-2xl p-3.5 space-y-2 border border-indigo-100">
              <p className="text-[11px] font-bold text-[#1B1F6B]">{t.liveConfirmation}</p>
              <div className="space-y-1.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    {t.workLabel} <strong>{job.title}</strong> ({localizedDuration})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    {t.dailyPayAgreed} <strong>{localizedPay}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {job.asksAdvanceFee ? (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5 text-red-600 shrink-0" />
                      <span className="text-red-700 font-bold">{t.advanceWarning}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{t.zeroAdvanceNote}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setStage('ended')}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-2xl text-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-transform"
            >
              <PhoneOff className="w-4 h-4" />
              {t.endCallConfirm}
            </button>
          </div>
        )}

        {stage === 'ended' && (
          <div className="text-center space-y-3.5 py-1">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1B1F6B]">
                {t.callCompleted} ({formatTimer(seconds)})
              </h3>
              <p className="text-xs text-[#64748B] mt-1">
                {t.readyToLock(job.title, job.employer.name)}
              </p>
            </div>

            {job.asksAdvanceFee ? (
              <div className="space-y-2.5 pt-1">
                <div className="bg-red-50 border border-red-200 rounded-2xl p-3 text-left text-xs text-red-800">
                  <strong>{t.scamAlertTitle}</strong> {t.scamAlertBody}
                </div>
                <button
                  onClick={() => onReportEmployer(job)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-2xl text-sm active:scale-95 transition-transform"
                >
                  {t.reportAdvanceBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 pt-1">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-left text-xs text-slate-700 flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#C2410C] shrink-0" />
                  <span>{t.acceptNote}</span>
                </div>
                <button
                  onClick={() => onAcceptAfterCall(job.id)}
                  disabled={isAccepted}
                  className={`w-full font-bold py-3.5 px-4 rounded-2xl text-sm shadow-md active:scale-95 transition-transform ${
                    isAccepted
                      ? 'bg-emerald-100 text-emerald-800 cursor-default'
                      : 'bg-[#C2410C] hover:bg-[#9A3412] text-white'
                  }`}
                >
                  {isAccepted ? t.alreadyAccepted : t.acceptUpdateBtn}
                </button>
              </div>
            )}

            <button
              onClick={onClose}
              className="w-full text-xs font-semibold text-[#64748B] py-1.5 hover:text-slate-900"
            >
              {t.close}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
