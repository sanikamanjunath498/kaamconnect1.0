import { JobListing, LanguageCode, LanguageOption, VoiceFilter, WorkerProfile } from '../types';
import { translateCity, translateTrade, translateVerificationTag, translateWageStatus } from './i18n';

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en-IN', label: 'English', nativeLabel: 'English', shortLabel: 'EN' },
  { code: 'hi-IN', label: 'Hindi', nativeLabel: 'हिन्दी', shortLabel: 'हि' },
  { code: 'kn-IN', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', shortLabel: 'ಕ' },
  { code: 'ta-IN', label: 'Tamil', nativeLabel: 'தமிழ்', shortLabel: 'த' },
  { code: 'te-IN', label: 'Telugu', nativeLabel: 'తెలుగు', shortLabel: 'తె' },
  { code: 'mr-IN', label: 'Marathi', nativeLabel: 'मराठी', shortLabel: 'म' },
];

export type GuidanceStep =
  | 'chat'
  | 'gps'
  | 'jobs'
  | 'trust'
  | 'confirmed'
  | 'passport'
  | 'alerts'
  | 'employer';

export function detectLanguageFromText(text: string): LanguageCode | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  // Script-based detection
  if (/[\u0C80-\u0CFF]/.test(trimmed)) return 'kn-IN'; // Kannada
  if (/[\u0B80-\u0BFF]/.test(trimmed)) return 'ta-IN'; // Tamil
  if (/[\u0C00-\u0C7F]/.test(trimmed)) return 'te-IN'; // Telugu
  if (/[\u0900-\u097F]/.test(trimmed)) {
    if (/(माझ्या|पाहिजे|कामगार|पुणे|मुंबई|आहे|मला|कृपया|कोणत्या|मजुरी|पडताळणी|व्हेरिफाइड|दाखवा)/.test(trimmed)) return 'mr-IN';
    return 'hi-IN';
  }

  const lower = trimmed.toLowerCase();
  if (/(pahije|mala|kamgar|mazya|kothe|kitida)/.test(lower)) return 'mr-IN';
  if (/(chahiye|mujhe|kaam|kitna|paisa|batao|kal|aaj|hai)/.test(lower)) return 'hi-IN';
  if (/(kelsa|beku|eshtu|illi|nimma|bengaluru)/.test(lower)) return 'kn-IN';
  if (/(velai|venum|evvalavu|irukku|nalla)/.test(lower)) return 'ta-IN';
  if (/(pani|kavali|entha|ekkada|manchi)/.test(lower)) return 'te-IN';

  return null;
}

const STEP_GUIDANCE: Record<GuidanceStep, Record<LanguageCode, string>> = {
  chat: {
    'en-IN': 'Tap the mic or say your name, trade, and location like "I am Raju, Electrician in BTM Layout", or ask any question about fair jobs, employer verification, or contact details.',
    'hi-IN': 'माइक दबाएं या अपना नाम, काम और इलाका बोलें जैसे "I am Raju, Electrician in BTM Layout"। आप उचित वेतन या मालिक की जांच के बारे में भी पूछ सकते हैं।',
    'kn-IN': 'ಮೈಕ್ ಒತ್ತಿ ನಿಮ್ಮ ಹೆಸರು, ಕೆಲಸ ಮತ್ತು ಸ್ಥಳ ಹೇಳಿ (ಉದಾ: "BTM Layout Electrician"), ಅಥವಾ ನ್ಯಾಯಯುತ ಸಂಬಳ ಮತ್ತು ಮಾಲೀಕರ ಪರಿಶೀಲನೆ ಬಗ್ಗೆ ಕೇಳಿ.',
    'ta-IN': 'மைக்கைத் தட்டி உங்கள் பெயர், தொழில் மற்றும் பகுதியைச் சொல்லுங்கள், அல்லது நியாயமான சம்பளம் மற்றும் முதலாளி சரிபார்ப்பு பற்றி கேளுங்கள்.',
    'te-IN': 'మైక్ నొక్కి మీ పేరు, పని మరియు ప్రాంతం చెప్పండి, లేదా న్యాయమైన వేతనం మరియు యజమాని వెరిఫికేషన్ గురించి అడగండి.',
    'mr-IN': 'माईक दाबा आणि तुमचे नाव, काम व परिसर सांगा, किंवा योग्य मजुरी व मालक पडताळणीबद्दल विचारा.',
  },
  gps: {
    'en-IN': 'Allow GPS to plot a 5 km radius on Google Maps for nearby jobs, or skip GPS and tell me your name, trade, and location.',
    'hi-IN': 'Google Maps पर 5 किमी के अंदर काम देखने के लिए GPS चालू करें, या Skip करके अपना नाम, काम और इलाका बताएं।',
    'kn-IN': 'Google Maps ನಲ್ಲಿ 5 ಕಿ.ಮೀ ಒಳಗಿನ ಕೆಲಸ ನೋಡಲು GPS ಅನುಮತಿಸಿ, ಅಥವಾ Skip ಮಾಡಿ ನಿಮ್ಮ ಹೆಸರು, ಕೆಲಸ ಮತ್ತು ಸ್ಥಳ ತಿಳಿಸಿ.',
    'ta-IN': 'Google Maps-ல் 5 கி.மீ சுற்றளவில் வேலை பார்க்க GPS அனுமதிக்கவும், அல்லது Skip செய்து உங்கள் விவரத்தைச் சொல்லவும்.',
    'te-IN': 'Google Maps లో 5 కి.మీ లోపల పనులు చూడటానికి GPS అనుమతించండి, లేదా Skip చేసి మీ వివరాలు చెప్పండి.',
    'mr-IN': 'Google Maps वर 5 किमी परिघातील कामे पाहण्यासाठी GPS चालू करा, किंवा Skip करून तुमचा तपशील सांगा.',
  },
  jobs: {
    'en-IN': 'See matching jobs plotted inside the 5 km Google Maps circle. Compare Fair rate vs Below market, check verified badges, and tap a job for contact details.',
    'hi-IN': '5 किमी के Google Maps दायरे में काम देखें। Fair rate, वेरिफिकेशन बैज और मालिक का नंबर देखने के लिए किसी काम पर टैप करें।',
    'kn-IN': '5 ಕಿ.ಮೀ Google Maps ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಕೆಲಸಗಳನ್ನು ನೋಡಿ. Fair rate ಮತ್ತು ಮಾಲೀಕರ ಫೋನ್ ನಂಬರ್‌ಗಾಗಿ ಕೆಲಸವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
    'ta-IN': '5 கி.மீ Google Maps வட்டத்தில் உள்ள வேலைகளைப் பாருங்கள். Fair rate மற்றும் தொடர்பு எண்ணுக்கு வேலையைத் தட்டவும்.',
    'te-IN': '5 కి.మీ Google Maps పరిధిలో ఉన్న పనులను చూడండి. Fair rate మరియు యజమాని నంబర్ కోసం పనిపై ట్యాప్ చేయండి.',
    'mr-IN': '5 किमी Google Maps परिघातील कामे पहा. Fair rate आणि मालकाचा नंबर पाहण्यासाठी कामावर टॅप करा.',
  },
  trust: {
    'en-IN': 'Check how the employer is verified and compare pay. Call or Simulate Call, then Accept job to lock in the daily wage and increment your Skill Passport.',
    'hi-IN': 'मालिक कैसे वेरिफाइड है और वेतन देखें। कॉल करें, फिर Accept job दबाएं — वेतन लॉक हो जाएगा और Skill Passport बढ़ेगा।',
    'kn-IN': 'ಮಾಲೀಕರು ಹೇಗೆ ವೆರಿಫೈಡ್ ಆಗಿದ್ದಾರೆ ಎಂದು ಪರಿಶೀಲಿಸಿ. ಕರೆ ಮಾಡಿ Accept job ಒತ್ತಿ — ಸಂಬಳ ಲಾಕ್ ಆಗುತ್ತದೆ.',
    'ta-IN': 'முதலாளி எப்படி சரிபார்க்கப்பட்டார் எனப் பாருங்கள். அழைத்து Accept job தட்டுங்கள் — சம்பளம் லாக் செய்யப்படும்.',
    'te-IN': 'యజమాని ఎలా వెరిఫై చేయబడ్డారో చూడండి. కాల్ చేసి Accept job నొక్కండి — వేతనం లాక్ అవుతుంది.',
    'mr-IN': 'मालक कसे व्हेरिफाइड आहेत ते तपासा. कॉल करून Accept job दाबा — मजुरी लॉक होईल आणि Skill Passport वाढेल.',
  },
  confirmed: {
    'en-IN': 'Job confirmed and daily wage is locked in! Your Skill Passport verified jobs count increased. If the employer alters locked pay, file a complaint to ban their account.',
    'hi-IN': 'काम पक्का और वेतन लॉक हो गया! अगर मालिक बाद में तय पैसे बदले, तो शिकायत दर्ज कर उसका अकाउंट बैन कर सकते हैं।',
    'kn-IN': 'ಕೆಲಸ ಖಚಿತ ಮತ್ತು ದಿನಗೂಲಿ ಲಾಕ್ ಆಗಿದೆ! ಮಾಲೀಕರು ಸಂಬಳ ಬದಲಾಯಿಸಿದರೆ ದೂರು ನೀಡಿ ಖಾತೆ ಬ್ಯಾನ್ ಮಾಡಬಹುದು.',
    'ta-IN': 'வேலை உறுதியாகி சம்பளம் லாக் செய்யப்பட்டது! முதலாளி சம்பளத்தை மாற்றினால் புகார் அளித்து கணக்கைத் தடை செய்யலாம்.',
    'te-IN': 'పని ఖరారైంది మరియు వేతనం లాక్ చేయబడింది! యజమాని వేతనం మారిస్తే ఫిర్యాదు చేసి ఖాతాను బ్యాన్ చేయవచ్చు.',
    'mr-IN': 'काम निश्चित झाले आणि मजुरी लॉक झाली! मालकाने नंतर पैसे बदलल्यास तक्रार नोंदवून त्यांचे खाते बॅन करता येते.',
  },
  passport: {
    'en-IN': 'Your Verified Skill Passport grows with every accepted job. Share your QR code and profile link directly with employers.',
    'hi-IN': 'हर काम के साथ आपका Skill Passport मजबूत होता है। अपना QR कोड और प्रोफाइल लिंक मालिकों के साथ शेयर करें।',
    'kn-IN': 'ಪ್ರತಿ ಕೆಲಸದೊಂದಿಗೆ ನಿಮ್ಮ Skill Passport ಬೆಳೆಯುತ್ತದೆ. ನಿಮ್ಮ QR ಕೋಡ್ ಮತ್ತು ಪ್ರೊಫೈಲ್ ಹಂಚಿಕೊಳ್ಳಿ.',
    'ta-IN': 'ஒவ்வொரு வேலையிலும் உங்கள் Skill Passport உயர்கிறது. உங்கள் QR குறியீட்டைப் பகிரவும்.',
    'te-IN': 'ప్రతి పనితో మీ Skill Passport పెరుగుతుంది. మీ QR కోడ్ మరియు ప్రొఫైల్‌ను షేర్ చేయండి.',
    'mr-IN': 'प्रत्येक कामासह तुमचा Skill Passport वाढतो. तुमचा QR कोड आणि प्रोफाइल लिंक शेअर करा.',
  },
  alerts: {
    'en-IN': 'Check urgent nearby alerts and multi-worker team hiring requests. Tap Accept or Confirm Team Crew to lock them in.',
    'hi-IN': 'तुरंत पास वाले अलर्ट और टीम वाले काम देखें। Accept या Confirm Team Crew दबाकर काम लें।',
    'kn-IN': 'ತುರ್ತು ಹತ್ತಿರದ ಅಲರ್ಟ್‌ಗಳು ಮತ್ತು ತಂಡದ ಕೆಲಸಗಳನ್ನು ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    'ta-IN': 'அவசர அருகிலுள்ள வேலை அறிவிப்புகளையும் குழு வேலைகளையும் இங்கே சரிபார்க்கவும்.',
    'te-IN': 'అత్యవసర సమీప అలర్ట్‌లు మరియు టీమ్ పనులను ఇక్కడ తనిఖీ చేయండి.',
    'mr-IN': 'तात्काळ जवळचे अलर्ट आणि टीमची कामे येथे पहा आणि Accept दाबा.',
  },
  employer: {
    'en-IN': 'Verify your Homeowner OTP/RWA or Contractor GSTIN, then post a job. Once a worker accepts, the daily wage is locked in and protected.',
    'hi-IN': 'Homeowner OTP/RWA या Contractor GSTIN वेरिफाई करके काम पोस्ट करें। वर्कर के काम लेने पर तय पैसा लॉक हो जाता है।',
    'kn-IN': 'Homeowner OTP/RWA ಅಥವಾ Contractor GSTIN ವೆರಿಫೈ ಮಾಡಿ ಕೆಲಸ ಪೋಸ್ಟ್ ಮಾಡಿ. ಕೆಲಸ ಒಪ್ಪಿಕೊಂಡ ನಂತರ ಸಂಬಳ ಲಾಕ್ ಆಗುತ್ತದೆ.',
    'ta-IN': 'Homeowner OTP/RWA அல்லது Contractor GSTIN சரிபார்த்து வேலை பதிவிடவும். தொழிலாளி ஏற்றதும் சம்பளம் லாக் ஆகும்.',
    'te-IN': 'Homeowner OTP/RWA లేదా Contractor GSTIN వెరిఫై చేసి పని పోస్ట్ చేయండి. కార్మికుడు అంగీకరించాక వేతనం లాక్ అవుతుంది.',
    'mr-IN': 'Homeowner OTP/RWA किंवा Contractor GSTIN व्हेरिफाय करून काम पोस्ट करा. काम स्वीकारल्यावर मजुरी लॉक होते.',
  },
};

export function getVoiceGuidance(step: GuidanceStep, lang: LanguageCode): string {
  const map = STEP_GUIDANCE[step] || STEP_GUIDANCE.chat;
  return map[lang] || map['en-IN'];
}

let speakTimer: number | null = null;

export function speakGuidance(text: string, lang: LanguageCode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    if (speakTimer) {
      window.clearTimeout(speakTimer);
      speakTimer = null;
    }
    window.speechSynthesis.cancel();
    speakTimer = window.setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 0.98;
        const voices = window.speechSynthesis.getVoices();
        const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
        const prefix = voices.find((v) =>
          v.lang.toLowerCase().startsWith(lang.split('-')[0].toLowerCase())
        );
        if (exact) utterance.voice = exact;
        else if (prefix) utterance.voice = prefix;
        window.speechSynthesis.speak(utterance);
      } catch {
        // Ignore speechSynthesis errors safely
      }
    }, 45);
  } catch {
    // Ignore speechSynthesis browser errors safely
  }
}

export function buildLocalAssistantReply(
  query: string,
  lang: LanguageCode,
  matchingJobs: JobListing[],
  filter: VoiceFilter,
  workerProfile?: WorkerProfile,
  allJobs?: JobListing[]
): string {
  const lower = query.toLowerCase();
  const pool = matchingJobs.length > 0 ? matchingJobs : allJobs || [];
  const fairJobs = pool.filter((j) => j.isFair && j.employer.verified && !j.asksAdvanceFee && j.status !== 'Banned');
  const riskyJobs = pool.filter((j) => !j.isFair || j.asksAdvanceFee || !j.employer.verified);
  const topJob = fairJobs[0] || pool[0];
  const locCity = filter.city ? translateCity(filter.city, lang) : '';
  const locFallback: Record<LanguageCode, string> = {
    'en-IN': 'your 5 km area',
    'hi-IN': 'आपके 5 किमी क्षेत्र',
    'kn-IN': 'ನಿಮ್ಮ 5 ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿ',
    'ta-IN': 'உங்கள் 5 கி.மீ பகுதி',
    'te-IN': 'మీ 5 కి.మీ ప్రాంతం',
    'mr-IN': 'तुमच्या 5 किमी परिसर',
  };
  const allTradesFallback: Record<LanguageCode, string> = {
    'en-IN': 'all trades',
    'hi-IN': 'सभी काम',
    'kn-IN': 'ಎಲ್ಲಾ ಕೆಲಸಗಳು',
    'ta-IN': 'அனைத்து தொழில்கள்',
    'te-IN': 'అన్ని పనులు',
    'mr-IN': 'सर्व कामे',
  };
  const locationLabel = [filter.area, locCity].filter(Boolean).join(', ') || locFallback[lang];
  const tradeLabel = filter.trade ? translateTrade(filter.trade, lang) : allTradesFallback[lang];
  const greetingName = filter.extractedName || workerProfile?.name || 'Friend';
  const isRadiusLimited = filter.radiusKm !== undefined ? filter.radiusKm > 0 : Boolean(filter.nearbyOnly);
  const radiusDesc = isRadiusLimited ? `${filter.radiusKm || 5} km` : 'All City';

  // 1. Wage lock-in / complaint / ban question
  if (/(\block\b|wage lock|change pay|reduce pay|\bcomplaint\b|\bban\b|\bbanned\b|report employer|लॉक|शिकायत|तक्रार|बैन|ಬ್ಯಾನ್|ದೂರು|தடை|புகார்|బ్యాన్|ఫిర్యాదు)/.test(lower)) {
    const lockReplies: Record<LanguageCode, string> = {
      'en-IN': `Once you accept a job, the daily wage is locked in on KaamConnect so the employer cannot lower it later. If an employer tries to change the locked amount, tap "File Wage Complaint" on the confirmed job to report them and ban their account immediately.`,
      'hi-IN': `काम स्वीकार करने के बाद दैनिक वेतन लॉक हो जाता है ताकि मालिक बाद में पैसे कम न कर सके। अगर मालिक पैसा बदलने की कोशिश करे, तो शिकायत दर्ज करें — उनका अकाउंट तुरंत बैन हो जाएगा।`,
      'kn-IN': `ನೀವು ಕೆಲಸ ಒಪ್ಪಿಕೊಂಡ ನಂತರ ದಿನಗೂಲಿ ಲಾಕ್ ಆಗುತ್ತದೆ. ಮಾಲೀಕರು ಹಣವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿದರೆ ತಕ್ಷಣ ದೂರು ದಾಖಲಿಸಿ — ಅವರ ಖಾತೆ ಬ್ಯಾನ್ ಆಗುತ್ತದೆ.`,
      'ta-IN': `வேலையை ஏற்றதும் தினசரி சம்பளம் லாக் செய்யப்படும். முதலாளி சம்பளத்தை குறைத்தால் புகார் அளிக்கவும் — அவர்களின் கணக்கு உடனே தடை செய்யப்படும்.`,
      'te-IN': `మీరు పనిని అంగీకరించిన తర్వాత రోజువారీ వేతనం లాక్ అవుతుంది. యజమాని డబ్బు తగ్గించడానికి ప్రయత్నిస్తే ఫిర్యాదు చేయండి — వారి ఖాతా వెంటనే బ్యాన్ అవుతుంది.`,
      'mr-IN': `काम स्वीकारल्यानंतर मजुरी लॉक होते. मालकाने नंतर पैसे कमी करण्याचा प्रयत्न केल्यास तक्रार नोंदवा — त्यांचे खाते लगेच बॅन केले जाईल.`,
    };
    return lockReplies[lang] || lockReplies['en-IN'];
  }

  // 2. Employer contact / phone number request
  if (/(\bcontact\b|\bphone\b|\bnumber\b|\bcall\b|\bmobile\b|employer number|नंबर|संपर्क|फ़ोन|फोन|ನಂಬರ್|ಫೋನ್|ಸಂಪರ್ಕ|தொடர்பு|எண்|அழைப்பு|నంబర్|ఫోన్|సంప్రదించ)/.test(lower)) {
    if (topJob) {
      const verTag = translateVerificationTag(topJob.verificationTag, lang);
      const contactReplies: Record<LanguageCode, string> = {
        'en-IN': `Verified employer ${topJob.employer.name} (${topJob.title}, ${topJob.area}) can be reached at ${topJob.employer.phone}. Verification: ${verTag} (${topJob.employer.rating}★, ${topJob.employer.jobsPosted} completed jobs). Never pay any advance fee.`,
        'hi-IN': `वेरिफाइड मालिक ${topJob.employer.name} (${topJob.title}, ${topJob.area}) का नंबर ${topJob.employer.phone} है। वेरिफिकेशन: ${verTag} (${topJob.employer.rating}★)। कोई एडवांस पैसा न दें।`,
        'kn-IN': `ವೆರಿಫೈಡ್ ಮಾಲೀಕ ${topJob.employer.name} (${topJob.title}) ಅವರ ನಂಬರ್ ${topJob.employer.phone}. ವಿಧಾನ: ${verTag} (${topJob.employer.rating}★).`,
        'ta-IN': `சரிபார்க்கப்பட்ட முதலாளி ${topJob.employer.name} (${topJob.title}) எண்: ${topJob.employer.phone}. சரிபார்ப்பு: ${verTag}.`,
        'te-IN': `వెరిఫైడ్ యజమాని ${topJob.employer.name} (${topJob.title}) ఫోన్ నంబర్: ${topJob.employer.phone}. వెరిఫికేషన్: ${verTag}.`,
        'mr-IN': `व्हेरिफाइड मालक ${topJob.employer.name} (${topJob.title}) यांचा नंबर ${topJob.employer.phone} आहे. पडताळणी: ${verTag}.`,
      };
      return contactReplies[lang] || contactReplies['en-IN'];
    }
  }

  // 3. Employer verification / trust question
  if (/(how verified|\bverified\b|\bverification\b|\btrust\b|\bsafe\b|\bgenuine\b|\bscam\b|\badvance\b|\bfraud\b|वेरिफाइड|व्हेरिफाइड|जांच|पडताळणी|भरोसा|ವೆರಿಫೈಡ್|ಪರಿಶೀಲನೆ|ನಂಬಿಕೆ|சரிபார்ப்பு|நம்பிக்கை|వెరిఫై|వెరిఫికేషన్|నమ్మకం)/.test(lower)) {
    if (topJob) {
      const verTag = translateVerificationTag(topJob.verificationTag, lang);
      const riskyNote =
        riskyJobs.length > 0
          ? ` Avoid ${riskyJobs[0].employer.name} (${riskyJobs[0].payLabel}) which is flagged: ${(riskyJobs[0].employer.unverifiedReasons || ['Below market']).join(', ')}.`
          : '';
      const verReplies: Record<LanguageCode, string> = {
        'en-IN': `${topJob.employer.name} is ${verTag} (${topJob.employer.verificationMethod || 'Identity & payment verified'}), rated ${topJob.employer.rating}★ with ${topJob.employer.jobsPosted} past payouts and zero advance fee.${riskyNote}`,
        'hi-IN': `${topJob.employer.name} की जांच ${verTag} से हुई है (${topJob.employer.rating}★, ${topJob.employer.jobsPosted} सफल भुगतान, कोई एडवांस फीस नहीं)।${riskyJobs.length > 0 ? ` सावधान: ${riskyJobs[0].employer.name} से बचें।` : ''}`,
        'kn-IN': `${topJob.employer.name} ಅವರು ${verTag} ಮೂಲಕ ವೆರಿಫೈಡ್ ಆಗಿದ್ದಾರೆ (${topJob.employer.rating}★, ಅಡ್ವಾನ್ಸ್ ಶುಲ್ಕ ಇಲ್ಲ).`,
        'ta-IN': `${topJob.employer.name} ${verTag} மூலம் சரிபார்க்கப்பட்டவர் (${topJob.employer.rating}★, முன்பணம் இல்லை).`,
        'te-IN': `${topJob.employer.name} గారు ${verTag} ద్వారా వెరిఫై చేయబడ్డారు (${topJob.employer.rating}★, అడ్వాన్స్ ఫీజు లేదు).`,
        'mr-IN': `${topJob.employer.name} हे ${verTag} द्वारे व्हेरिफाइड आहेत (${topJob.employer.rating}★, अ‍ॅडव्हान्स फी नाही).`,
      };
      return verReplies[lang] || verReplies['en-IN'];
    }
  }

  // 4. Fair rate comparison question
  if (/(\bwhich job\b|\bfair\b|\bbest job\b|\bmarket rate\b|\bpay\b|\bwage\b|\bsalary\b|\bcompare\b|वेतन|मज़दूरी|मजुरी|उचित|सही|योग्य|ಕೂಲಿ|ನ್ಯಾಯಯುತ|ಸಂಬಳ|சம்பளம்|நியாயமான|వేతనం|న్యాయమైన)/.test(lower) && topJob) {
    const verTag = translateVerificationTag(topJob.verificationTag, lang);
    const compareReplies: Record<LanguageCode, string> = {
      'en-IN': `Best Fair Rate match: ${topJob.title} by ${topJob.employer.name} in ${topJob.area} paying ${topJob.payLabel} (Benchmark: ${topJob.marketRate}/day, ${verTag}). Contact: ${topJob.employer.phone}.${riskyJobs.length > 0 ? ` Skip ${riskyJobs[0].title} (${riskyJobs[0].payLabel} - Below market).` : ''}`,
      'hi-IN': `सबसे उचित वेतन वाला काम: ${topJob.title} (${topJob.area}) — ₹${topJob.pay}/दिन (बाज़ार दर: ${topJob.marketRate}/दिन, ${verTag})। संपर्क: ${topJob.employer.phone}।`,
      'kn-IN': `ಉತ್ತಮ ನ್ಯಾಯಯುತ ಕೂಲಿ ಕೆಲಸ: ${topJob.title} (${topJob.area}) — ₹${topJob.pay}/ದಿನ (${verTag}). ಸಂಪರ್ಕ: ${topJob.employer.phone}.`,
      'ta-IN': `சிறந்த நியாயமான சம்பள வேலை: ${topJob.title} (${topJob.area}) — ₹${topJob.pay}/நாள் (${verTag}). தொடர்பு: ${topJob.employer.phone}.`,
      'te-IN': `ఉత్తమ న్యాయమైన వేతన పని: ${topJob.title} (${topJob.area}) — ₹${topJob.pay}/రోజు (${verTag}). ఫోన్: ${topJob.employer.phone}.`,
      'mr-IN': `सर्वोत्तम योग्य मजुरीचे काम: ${topJob.title} (${topJob.area}) — ₹${topJob.pay}/दिवस (${verTag}). संपर्क: ${topJob.employer.phone}.`,
    };
    return compareReplies[lang] || compareReplies['en-IN'];
  }

  // 5. Passport / Share question
  if (/(\bpassport\b|\bshare\b|\bprofile\b|\bqr\b|\brating\b|पासपोर्ट|ಪಾಸ್‌ಪೋರ್ಟ್|பாஸ்போர்ட்|పాస్‌పోర్ట్)/.test(lower) && workerProfile) {
    const passportReplies: Record<LanguageCode, string> = {
      'en-IN': `${workerProfile.name}, your Skill Passport (${workerProfile.passportCode}) currently shows ${workerProfile.verifiedJobs} verified jobs and a ${workerProfile.rating}★ rating. Accepting another job increments your count automatically, and you can share your QR profile in the Passport tab.`,
      'hi-IN': `${workerProfile.name}, आपके स्किल पासपोर्ट (${workerProfile.passportCode}) में अभी ${workerProfile.verifiedJobs} सत्यापित काम और ${workerProfile.rating}★ रेटिंग है। आप पासपोर्ट टैब से अपना QR कोड शेयर कर सकते हैं।`,
      'kn-IN': `${workerProfile.name}, ನಿಮ್ಮ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ (${workerProfile.passportCode}) ನಲ್ಲಿ ${workerProfile.verifiedJobs} ಪರಿಶೀಲಿಸಿದ ಕೆಲಸಗಳು ಮತ್ತು ${workerProfile.rating}★ ರೇಟಿಂಗ್ ಇದೆ.`,
      'ta-IN': `${workerProfile.name}, உங்கள் திறன் பாஸ்போர்ட்டில் (${workerProfile.passportCode}) ${workerProfile.verifiedJobs} சரிபார்க்கப்பட்ட வேலைகள் மற்றும் ${workerProfile.rating}★ மதிப்பீடு உள்ளது.`,
      'te-IN': `${workerProfile.name}, మీ స్కిల్ పాస్‌పోర్ట్ (${workerProfile.passportCode}) లో ${workerProfile.verifiedJobs} వెరిఫైడ్ పనులు మరియు ${workerProfile.rating}★ రేటింగ్ ఉన్నాయి.`,
      'mr-IN': `${workerProfile.name}, तुमच्या स्किल पासपोर्टवर (${workerProfile.passportCode}) ${workerProfile.verifiedJobs} सत्यापित कामे आणि ${workerProfile.rating}★ रेटिंग आहे.`,
    };
    return passportReplies[lang] || passportReplies['en-IN'];
  }

  const count = matchingJobs.length;
  if (count === 0) {
    const noneReplies: Record<LanguageCode, string> = {
      'en-IN': `Hi ${greetingName}, no open ${tradeLabel} jobs matched "${query}" in ${locationLabel}. Try "All City" or check Pune, Bengaluru, Mumbai, Delhi, Hyderabad, or Chennai.`,
      'hi-IN': `${greetingName}, ${locationLabel} में "${query}" के लिए अभी कोई काम नहीं मिला। पूरा शहर (All City) या Pune, Bengaluru, Mumbai, Delhi में देखें।`,
      'kn-IN': `${greetingName}, ${locationLabel} ನಲ್ಲಿ "${query}" ಗೆ ಸದ್ಯಕ್ಕೆ ಕೆಲಸ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು Pune, Bengaluru, BTM Layout ಅಥವಾ Mumbai ಹುಡುಕಿ.`,
      'ta-IN': `${greetingName}, ${locationLabel}-ல் "${query}"-க்கு வேலை இல்லை. Pune, Bengaluru, Mumbai-ல் தேடிப் பாருங்கள்.`,
      'te-IN': `${greetingName}, ${locationLabel} లో "${query}" కోసం పనులు లేవు. Pune, Bengaluru, Mumbai లో వెతకండి.`,
      'mr-IN': `${greetingName}, ${locationLabel} मध्ये "${query}" साठी काम उपलब्ध नाही. Pune, Bengaluru किंवा Mumbai मध्ये शोधा.`,
    };
    return noneReplies[lang] || noneReplies['en-IN'];
  }

  const topVerTag = topJob ? translateVerificationTag(topJob.verificationTag, lang) : '';
  const topWageStatus = topJob ? translateWageStatus(topJob.wageStatus, lang) : '';
  const topDesc = topJob
    ? `${topJob.title} (${topJob.employer.name}, ${topVerTag}) · ${topJob.area} · ₹${topJob.pay} [${topWageStatus}] · ${topJob.employer.phone}`
    : '';

  const foundReplies: Record<LanguageCode, string> = {
    'en-IN': `Namaste ${greetingName}! Found ${count} matching ${tradeLabel} job${count === 1 ? '' : 's'} in ${locationLabel} (${radiusDesc} on Google Maps). Top fair match: ${topDesc}.`,
    'hi-IN': `नमस्ते ${greetingName}! ${locationLabel} में ${tradeLabel} के ${count} काम मिले हैं। सबसे अच्छा विकल्प: ${topDesc}।`,
    'kn-IN': `ನಮಸ್ಕಾರ ${greetingName}! ${locationLabel} ನಲ್ಲಿ ${count} ${tradeLabel} ಕೆಲಸಗಳು ಸಿಕ್ಕಿವೆ: ${topDesc}.`,
    'ta-IN': `வணக்கம் ${greetingName}! ${locationLabel}-ல் ${count} ${tradeLabel} வேலைகள் உள்ளன: ${topDesc}.`,
    'te-IN': `నమస్తే ${greetingName}! ${locationLabel} లో ${count} ${tradeLabel} పనులు దొరికాయి: ${topDesc}.`,
    'mr-IN': `नमस्कार ${greetingName}! ${locationLabel} मध्ये ${tradeLabel} ची ${count} कामे सापडली: ${topDesc}.`,
  };

  return foundReplies[lang] || foundReplies['en-IN'];
}

