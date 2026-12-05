import React, { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  Mic,
  Globe,
  MessageSquare,
  Briefcase,
  ShieldCheck,
  Bell,
  Check,
  UserCheck,
  Building,
  ChevronDown,
  AlertTriangle,
  X,
  Sparkles,
  MapPin,
  Lock,
  Cloud,
  LogIn,
  LogOut,
  QrCode,
  Star,
  Award,
  CheckCircle2,
} from 'lucide-react';
import {
  AppMode,
  AuthUserProfile,
  ChatTurn,
  DirectoryWorker,
  EmployerComplaint,
  GpsState,
  JobChatMessage,
  JobInvite,
  JobListing,
  LanguageCode,
  PublicPassportView,
  RadiusOption,
  TradeType,
  VoiceFilter,
  WorkHistoryItem,
  WorkPhoto,
  WorkerProfile,
  WorkerScreen,
} from './types';
import {
  CITY_COORDS,
  INITIAL_JOBS,
  INITIAL_WORKER_PROFILE,
  parseVoiceOrTextPrompt,
  resolveSearchCenter,
  SEED_WORKERS,
  TRADES,
} from './data/kaamData';
import {
  GuidanceStep,
  getVoiceGuidance,
  speakGuidance,
  SUPPORTED_LANGUAGES,
} from './data/voiceGuide';
import { ComplaintEvidencePayload, WorkerMode } from './components/WorkerMode';
import { EmployerMode } from './components/EmployerMode';
import { LiveToolAction, LiveVoiceModal } from './components/LiveVoiceModal';
import { VoiceCoPilotBanner } from './components/VoiceCoPilotBanner';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { auth, signInWithGoogle, signOutAccount } from './firebase';
import {
  acceptJobInCloud,
  ensureUserAndWorkerDocs,
  fetchPublicPassport,
  fileComplaintAndBanInCloud,
  loadOfflineSnapshot,
  markJobPaidInCloud,
  mergeJobsWithSeed,
  postJobToCloud,
  saveOfflineSnapshot,
  saveWorkHistoryToCloud,
  saveWorkPhotoToCloud,
  sendInviteToCloud,
  sendJobChatMessageToCloud,
  submitSiteCheckInInCloud,
  subscribeToCloudState,
  subscribeToJobMessages,
  syncWorkerPassportToCloud,
  updateUserRoleAndLanguage,
  verifySiteCheckInInCloud,
} from './services/firestoreSync';
import {
  translateExperience,
  translateTrade,
  UI_TRANSLATIONS,
} from './data/i18n';

const APP_EXTRA_TEXT: Record<
  LanguageCode,
  {
    workspaceMode: string;
    workerJourney: string;
    employerCommand: string;
    totalLivePool: string;
    acceptedAndLocked: string;
    bannedAccounts: string;
    previewWorkerPool: string;
    synced: string;
    signInShort: string;
    voiceGuideLangHeader: string;
    trustRating: string;
    exploreDashboard: string;
    liveVoiceApplied: (radiusLabel: string) => string;
    allCity: string;
    kmRadius: (km: number) => string;
    voiceAudioOn: string;
    voiceAudioMuted: string;
    replayingGuide: (label: string) => string;
    wageTamperToast: (pay: number) => string;
    inviteAlreadyPending: (name: string, title: string) => string;
    inviteDeclined: (employer: string) => string;
    inviteAcceptedTitle: (title: string) => string;
    couldNotSignOut: string;
    mapsQuotaNotice: string;
    mapsQuotaLink: string;
    chatBottom: string;
    jobsBottom: string;
    passportBottom: string;
    alertsBottom: string;
    verifiedLower: string;
    perDay: string;
  }
> = {
  'en-IN': {
    workspaceMode: 'Workspace Mode',
    workerJourney: 'Worker Journey',
    employerCommand: 'Employer Command',
    totalLivePool: 'Total Live Pool',
    acceptedAndLocked: 'Accepted & Locked',
    bannedAccounts: 'Banned Accounts',
    previewWorkerPool: 'Preview Worker Job Pool',
    synced: 'Synced',
    signInShort: 'Sign In',
    voiceGuideLangHeader: 'Website & Voice Language',
    trustRating: 'Trust Rating',
    exploreDashboard: 'Explore KaamConnect Dashboard',
    liveVoiceApplied: (r) => `Applied Live Voice filter (${r})`,
    allCity: 'All City',
    kmRadius: (km) => `${km} km radius`,
    voiceAudioOn: 'Voice Co-Pilot audio enabled',
    voiceAudioMuted: 'Voice Co-Pilot audio muted',
    replayingGuide: (l) => `Replaying ${l} voice guide`,
    wageTamperToast: (p) => `Locked wage protection triggered! Employer cannot lower Rs ${p}/day.`,
    inviteAlreadyPending: (n, t) => `${n} already has a pending invite for "${t}".`,
    inviteDeclined: (e) => `Declined invite from ${e}.`,
    inviteAcceptedTitle: (t) => `Invite accepted for ${t}!`,
    couldNotSignOut: 'Could not sign out right now.',
    mapsQuotaNotice: 'Google Maps Demo Key quota reached. Job distances remain active; see',
    mapsQuotaLink: 'Quota Exceeded Guide',
    chatBottom: 'Chat',
    jobsBottom: 'Jobs',
    passportBottom: 'Passport',
    alertsBottom: 'Alerts',
    verifiedLower: 'verified',
    perDay: 'day',
  },
  'hi-IN': {
    workspaceMode: 'कार्यक्षेत्र मोड',
    workerJourney: 'कामगार यात्रा',
    employerCommand: 'नियोक्ता नियंत्रण',
    totalLivePool: 'कुल लाइव काम',
    acceptedAndLocked: 'स्वीकृत और लॉक',
    bannedAccounts: 'बैन अकाउंट',
    previewWorkerPool: 'कामगार जॉब पूल देखें',
    synced: 'सिंक चालू',
    signInShort: 'साइन इन',
    voiceGuideLangHeader: 'वेबसाइट और आवाज़ भाषा',
    trustRating: 'भरोसा रेटिंग',
    exploreDashboard: 'KaamConnect डैशबोर्ड देखें',
    liveVoiceApplied: (r) => `लाइव वॉइस फ़िल्टर लागू (${r})`,
    allCity: 'पूरा शहर',
    kmRadius: (km) => `${km} किमी दायरा`,
    voiceAudioOn: 'वॉइस को-पायलट ऑडियो चालू',
    voiceAudioMuted: 'वॉइस को-पायलट ऑडियो म्यूट',
    replayingGuide: (l) => `${l} वॉइस गाइड फिर से चल रहा है`,
    wageTamperToast: (p) => `वेतन सुरक्षा सक्रिय! नियोक्ता ₹${p}/दिन से कम नहीं कर सकते।`,
    inviteAlreadyPending: (n, t) => `${n} के पास "${t}" का निमंत्रण पहले से लंबित है।`,
    inviteDeclined: (e) => `${e} का निमंत्रण अस्वीकार किया गया।`,
    inviteAcceptedTitle: (t) => `"${t}" के लिए निमंत्रण स्वीकार किया गया!`,
    couldNotSignOut: 'अभी साइन आउट नहीं हो सका।',
    mapsQuotaNotice: 'Google Maps डेमो कुंजी सीमा पूरी हुई। काम की दूरी सक्रिय है; देखें',
    mapsQuotaLink: 'कोटा गाइड',
    chatBottom: 'चैट',
    jobsBottom: 'काम',
    passportBottom: 'पासपोर्ट',
    alertsBottom: 'अलर्ट',
    verifiedLower: 'वेरिफाइड',
    perDay: 'दिन',
  },
  'kn-IN': {
    workspaceMode: 'ಕಾರ್ಯಕ್ಷೇತ್ರ ಮೋಡ್',
    workerJourney: 'ಕಾರ್ಮಿಕರ ಹಂತಗಳು',
    employerCommand: 'ಮಾಲೀಕರ ನಿಯಂತ್ರಣ',
    totalLivePool: 'ಒಟ್ಟು ಲೈವ್ ಕೆಲಸಗಳು',
    acceptedAndLocked: 'ಒಪ್ಪಿಕೊಂಡ ಮತ್ತು ಲಾಕ್ ಆದ',
    bannedAccounts: 'ಬ್ಯಾನ್ ಆದ ಖಾತೆಗಳು',
    previewWorkerPool: 'ಕಾರ್ಮಿಕರ ಕೆಲಸ ಪಟ್ಟಿ ನೋಡಿ',
    synced: 'ಸಿಂಕ್ ಆಗಿದೆ',
    signInShort: 'ಸೈನ್ ಇನ್',
    voiceGuideLangHeader: 'ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಧ್ವನಿ ಭಾಷೆ',
    trustRating: 'ನಂಬಿಕೆ ರೇಟಿಂಗ್',
    exploreDashboard: 'KaamConnect ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ',
    liveVoiceApplied: (r) => `ಲೈವ್ ಧ್ವನಿ ಫಿಲ್ಟರ್ ಅನ್ವಯವಾಗಿದೆ (${r})`,
    allCity: 'ಇಡೀ ನಗರ',
    kmRadius: (km) => `${km} ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿ`,
    voiceAudioOn: 'ಧ್ವನಿ ಕೋ-ಪೈಲಟ್ ಆಡಿಯೋ ಆನ್ ಆಗಿದೆ',
    voiceAudioMuted: 'ಧ್ವನಿ ಕೋ-ಪೈಲಟ್ ಆಡಿಯೋ ಮ್ಯೂಟ್ ಆಗಿದೆ',
    replayingGuide: (l) => `${l} ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತೆ ಪ್ಲೇ ಆಗುತ್ತಿದೆ`,
    wageTamperToast: (p) => `ಕೂಲಿ ರಕ್ಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ! ಮಾಲೀಕರು ₹${p}/ದಿನಕ್ಕಿಂತ ಕಡಿಮೆ ಮಾಡುವಂತಿಲ್ಲ.`,
    inviteAlreadyPending: (n, t) => `${n} ಅವರಿಗೆ "${t}" ಆಹ್ವಾನ ಈಗಾಗಲೇ ಬಾಕಿ ಇದೆ.`,
    inviteDeclined: (e) => `${e} ಅವರ ಆಹ್ವಾನವನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ.`,
    inviteAcceptedTitle: (t) => `"${t}" ಆಹ್ವಾನವನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ!`,
    couldNotSignOut: 'ಈಗ ಸೈನ್ ಔಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    mapsQuotaNotice: 'Google Maps ಡೆಮೋ ಕೀ ಮಿತಿ ತಲುಪಿದೆ. ದೂರದ ಲೆಕ್ಕಾಚಾರ ಸಕ್ರಿಯವಾಗಿದೆ; ನೋಡಿ',
    mapsQuotaLink: 'ಕೋಟಾ ಮಾರ್ಗದರ್ಶಿ',
    chatBottom: 'ಚಾಟ್',
    jobsBottom: 'ಕೆಲಸ',
    passportBottom: 'ಪಾಸ್‌ಪೋರ್ಟ್',
    alertsBottom: 'ಅಲರ್ಟ್',
    verifiedLower: 'ವೆರಿಫೈಡ್',
    perDay: 'ದಿನ',
  },
  'ta-IN': {
    workspaceMode: 'பணியிட முறை',
    workerJourney: 'தொழிலாளி பயணம்',
    employerCommand: 'முதலாளி கட்டுப்பாடு',
    totalLivePool: 'மொத்த நேரலை வேலைகள்',
    acceptedAndLocked: 'ஏற்றது & லாக் ஆனது',
    bannedAccounts: 'தடை கணக்குகள்',
    previewWorkerPool: 'தொழிலாளி வேலைப் பட்டியல் பார்',
    synced: 'ஒத்திசைந்தது',
    signInShort: 'உள்நுழை',
    voiceGuideLangHeader: 'இணையதளம் & குரல் மொழி',
    trustRating: 'நம்பிக்கை மதிப்பீடு',
    exploreDashboard: 'KaamConnect முகப்புப் பார்வை',
    liveVoiceApplied: (r) => `நேரலை குரல் வடிகட்டி (${r})`,
    allCity: 'முழு நகரம்',
    kmRadius: (km) => `${km} கி.மீ சுற்றளவு`,
    voiceAudioOn: 'குரல் துணை ஆடியோ இயக்கப்பட்டது',
    voiceAudioMuted: 'குரல் துணை ஆடியோ மியூட் செய்யப்பட்டது',
    replayingGuide: (l) => `${l} குரல் வழிகாட்டி மீண்டும் ஒலிக்கிறது`,
    wageTamperToast: (p) => `சம்பள பாதுகாப்பு இயக்கப்பட்டது! முதலாளி ₹${p}/நாள் குறைக்க முடியாது.`,
    inviteAlreadyPending: (n, t) => `${n}-க்கு "${t}" அழைப்பு ஏற்கனவே நிலுவையில் உள்ளது.`,
    inviteDeclined: (e) => `${e} அழைப்பு நிராகரிக்கப்பட்டது.`,
    inviteAcceptedTitle: (t) => `"${t}" அழைப்பு ஏற்கப்பட்டது!`,
    couldNotSignOut: 'இப்போது வெளியேற முடியவில்லை.',
    mapsQuotaNotice: 'Google Maps டெமோ வரம்பு எட்டியது. தூரக் கணக்கீடு செயல்பாட்டில் உள்ளது; பார்க்கவும்',
    mapsQuotaLink: 'வரம்பு வழிகாட்டி',
    chatBottom: 'அரட்டை',
    jobsBottom: 'வேலை',
    passportBottom: 'பாஸ்போர்ட்',
    alertsBottom: 'அறிவிப்பு',
    verifiedLower: 'சரிபார்க்கப்பட்டது',
    perDay: 'நாள்',
  },
  'te-IN': {
    workspaceMode: 'వర్క్‌స్పేస్ మోడ్',
    workerJourney: 'కార్మికుని ప్రయాణం',
    employerCommand: 'యజమాని నియంత్రణ',
    totalLivePool: 'మొత్తం లైవ్ పనులు',
    acceptedAndLocked: 'అంగీకరించిన & లాక్ చేసినవి',
    bannedAccounts: 'బ్యాన్ ఖాతాలు',
    previewWorkerPool: 'కార్మికుని జాబ్ పూల్ చూడండి',
    synced: 'సింక్ అయింది',
    signInShort: 'సైన్ ఇన్',
    voiceGuideLangHeader: 'వెబ్‌సైట్ & వాయిస్ భాష',
    trustRating: 'నమ్మకం రేటింగ్',
    exploreDashboard: 'KaamConnect డాష్‌బోర్డ్ చూడండి',
    liveVoiceApplied: (r) => `లైవ్ వాయిస్ ఫిల్టర్ వర్తించింది (${r})`,
    allCity: 'నగరమంతా',
    kmRadius: (km) => `${km} కి.మీ పరిధి`,
    voiceAudioOn: 'వాయిస్ కో-పైలట్ ఆడియో ఆన్ అయింది',
    voiceAudioMuted: 'వాయిస్ కో-పైలట్ ఆడియో మ్యూట్ అయింది',
    replayingGuide: (l) => `${l} వాయిస్ గైడ్ మళ్ళీ ప్లే అవుతోంది`,
    wageTamperToast: (p) => `వేతన రక్షణ సక్రియమైంది! యజమాని ₹${p}/రోజు కంటే తగ్గించలేరు.`,
    inviteAlreadyPending: (n, t) => `${n} కు "${t}" ఆహ్వానం ఇప్పటికే పెండింగ్‌లో ఉంది.`,
    inviteDeclined: (e) => `${e} ఆహ్వానం తిరస్కరించబడింది.`,
    inviteAcceptedTitle: (t) => `"${t}" ఆహ్వానం అంగీకరించబడింది!`,
    couldNotSignOut: 'ప్రస్తుతం సైన్ అవుట్ చేయలేకపోయాము.',
    mapsQuotaNotice: 'Google Maps డెమో పరిమితి చేరింది. దూరం గణన సక్రియంగా ఉంది; చూడండి',
    mapsQuotaLink: 'కోటా గైడ్',
    chatBottom: 'చాట్',
    jobsBottom: 'పనులు',
    passportBottom: 'పాస్‌పోర్ట్',
    alertsBottom: 'అలర్ట్',
    verifiedLower: 'వెరిఫైడ్',
    perDay: 'రోజు',
  },
  'mr-IN': {
    workspaceMode: 'कार्यक्षेत्र मोड',
    workerJourney: 'कामगार प्रवास',
    employerCommand: 'मालक नियंत्रण',
    totalLivePool: 'एकूण लाइव्ह कामे',
    acceptedAndLocked: 'स्वीकारलेले आणि लॉक',
    bannedAccounts: 'बॅन खाती',
    previewWorkerPool: 'कामगार जॉब पूल पहा',
    synced: 'सिंक सक्रिय',
    signInShort: 'साइन इन',
    voiceGuideLangHeader: 'वेबसाइट आणि आवाज भाषा',
    trustRating: 'विश्वास रेटिंग',
    exploreDashboard: 'KaamConnect डॅशबोर्ड पहा',
    liveVoiceApplied: (r) => `लाइव्ह व्हॉइस फिल्टर लागू (${r})`,
    allCity: 'संपूर्ण शहर',
    kmRadius: (km) => `${km} किमी परिघ`,
    voiceAudioOn: 'व्हॉइस को-पायलट ऑडिओ सुरू',
    voiceAudioMuted: 'व्हॉइस को-पायलट ऑडिओ म्यूट',
    replayingGuide: (l) => `${l} व्हॉइस मार्गदर्शक पुन्हा सुरू आहे`,
    wageTamperToast: (p) => `मजुरी संरक्षण सुरू! मालक ₹${p}/दिवस पेक्षा कमी करू शकत नाही.`,
    inviteAlreadyPending: (n, t) => `${n} कडे "${t}" साठी निमंत्रण आधीच प्रलंबित आहे.`,
    inviteDeclined: (e) => `${e} चे निमंत्रण नाकारले.`,
    inviteAcceptedTitle: (t) => `"${t}" चे निमंत्रण स्वीकारले!`,
    couldNotSignOut: 'सध्या साइन आउट करता आले नाही.',
    mapsQuotaNotice: 'Google Maps डेमो कोटा पूर्ण झाला आहे. अंतर मोजणी सक्रिय आहे; पहा',
    mapsQuotaLink: 'कोटा मार्गदर्शक',
    chatBottom: 'चॅट',
    jobsBottom: 'कामे',
    passportBottom: 'पासपोर्ट',
    alertsBottom: 'अलर्ट',
    verifiedLower: 'व्हेरिफाइड',
    perDay: 'दिवस',
  },
};

export default function App() {
  const [offlineInit] = useState(() => loadOfflineSnapshot());

  const [appMode, setAppMode] = useState<AppMode>('worker');
  const [workerScreen, setWorkerScreen] = useState<WorkerScreen>('chat');
  const [language, setLanguage] = useState<LanguageCode>('en-IN');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [gpsState, setGpsState] = useState<GpsState>('prompt');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [showLiveVoice, setShowLiveVoice] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  // Firebase Auth & QR Inspection states
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUserProfile | null>(null);
  const [authPhotoUrl, setAuthPhotoUrl] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [inspectedPassport, setInspectedPassport] = useState<PublicPassportView | null>(null);

  // Shared Live State between Worker & Employer Modes (hydrated from offline snapshot if available)
  const [jobs, setJobs] = useState<JobListing[]>(() =>
    offlineInit?.jobs?.length ? mergeJobsWithSeed(offlineInit.jobs, INITIAL_JOBS) : INITIAL_JOBS
  );
  const [workers] = useState<DirectoryWorker[]>(SEED_WORKERS);
  const [invites, setInvites] = useState<JobInvite[]>([]);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile>(
    () => offlineInit?.workerProfile || INITIAL_WORKER_PROFILE
  );
  const [selectedJobId, setSelectedJobId] = useState<string>(INITIAL_JOBS[0].id);
  const [complaints, setComplaints] = useState<EmployerComplaint[]>(
    () => offlineInit?.complaints || []
  );
  const [bannedEmployers, setBannedEmployers] = useState<string[]>(
    () => offlineInit?.bannedEmployers || []
  );
  const [chatTurns, setChatTurns] = useState<ChatTurn[]>([]);
  const [jobMessages, setJobMessages] = useState<Record<string, JobChatMessage[]>>(
    () => offlineInit?.jobMessages || {}
  );
  const [liveCallNonce, setLiveCallNonce] = useState<number>(0);

  // Worker voice/text filter state
  const [voiceFilter, setVoiceFilter] = useState<VoiceFilter>({
    rawPrompt: '',
    trade: '',
    area: '',
    city: '',
    timing: '',
    sortBy: 'distance',
    nearbyOnly: false,
    radiusKm: 0,
  });

  // Alerts state
  const [urgentAlertStatus, setUrgentAlertStatus] = useState<'pending' | 'accepted' | 'skipped'>('pending');
  const [teamJoined, setTeamJoined] = useState(false);

  // Toast notification state
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const mainScrollRef = useRef<HTMLElement | null>(null);
  const suppressNextAutoSpeakRef = useRef<boolean>(false);

  // Refs for auth bootstrap without re-registering listener
  const workerProfileRef = useRef(workerProfile);
  workerProfileRef.current = workerProfile;
  const appModeRef = useRef(appMode);
  appModeRef.current = appMode;
  const languageRef = useRef(language);
  languageRef.current = language;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  };

  // Unlock speechSynthesis only after first real user gesture (prevents initial load hang)
  useEffect(() => {
    const markInteracted = () => setHasUserInteracted(true);
    window.addEventListener('pointerdown', markInteracted, { once: true });
    window.addEventListener('keydown', markInteracted, { once: true });
    return () => {
      window.removeEventListener('pointerdown', markInteracted);
      window.removeEventListener('keydown', markInteracted);
    };
  }, []);

  // Listen for Case A Google Maps Platform quota exceeded event
  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Parse ?passport=... QR inspection link on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get('passport');
    if (!code) return;

    const cleanCode = code.startsWith('#') ? code : `#${code}`;
    const fallback: PublicPassportView = {
      passportCode: cleanCode,
      name: params.get('name') || 'KaamConnect Verified Worker',
      trade: (params.get('trade') as TradeType) || 'Electrician',
      area: params.get('area') || 'India',
      experience: '5 yrs',
      rating: Number(params.get('rating') || 4.8),
      verifiedJobs: Number(params.get('jobs') || 14),
      totalVerifiedEarnings: Number(params.get('earned') || 14650),
      verifiedPhotosCount: 4,
      topBadge: 'QR Verified Skill Passport',
    };
    setInspectedPassport(fallback);

    void fetchPublicPassport(code).then((cloudPassport) => {
      if (cloudPassport) {
        setInspectedPassport(cloudPassport);
      }
    });
  }, []);

  // Firebase Auth session listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setAuthUser(null);
        setAuthPhotoUrl(null);
        setAuthReady(true);
        return;
      }

      setAuthPhotoUrl(fbUser.photoURL || null);
      try {
        const profile = await ensureUserAndWorkerDocs({
          uid: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || workerProfileRef.current.name,
          role: appModeRef.current,
          language: languageRef.current,
          workerProfile: workerProfileRef.current,
        });
        setAuthUser(profile);
        setWorkerProfile((prev) => ({
          ...prev,
          name: profile.displayName || prev.name,
          passportCode: profile.passportCode || prev.passportCode,
        }));
      } catch (err) {
        console.error('Auth bootstrap error:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  // Firestore real-time state subscription when signed in
  useEffect(() => {
    if (!authReady || !authUser) return;

    const unsub = subscribeToCloudState({
      uid: authUser.uid,
      passportCode: authUser.passportCode,
      onJobs: (cloudJobs) => {
        setJobs((prev) => mergeJobsWithSeed(cloudJobs, prev));
      },
      onBannedEmployers: (cloudBans) => {
        if (cloudBans.length === 0) return;
        setBannedEmployers((prev) => Array.from(new Set([...prev, ...cloudBans])));
        setJobs((prev) =>
          prev.map((j) =>
            cloudBans.some((b) => b.toLowerCase() === j.employer.name.toLowerCase())
              ? { ...j, status: 'Banned' }
              : j
          )
        );
      },
      onWorkerSync: (patch) => {
        setWorkerProfile((prev) => ({
          ...prev,
          ...patch,
          verifiedJobs: Math.max(prev.verifiedJobs, patch.verifiedJobs ?? prev.verifiedJobs),
          totalVerifiedEarnings: Math.max(
            prev.totalVerifiedEarnings,
            patch.totalVerifiedEarnings ?? prev.totalVerifiedEarnings
          ),
        }));
      },
      onWorkPhotos: (cloudPhotos) => {
        if (cloudPhotos.length === 0) return;
        setWorkerProfile((prev) => {
          const previewById = new Map(prev.workPhotos.map((p) => [p.id, p.imageDataUrl]));
          const byId = new Map<string, WorkPhoto>();
          for (const p of prev.workPhotos) byId.set(p.id, p);
          for (const cp of cloudPhotos) {
            byId.set(cp.id, {
              ...cp,
              imageDataUrl: previewById.get(cp.id) || cp.imageDataUrl,
            });
          }
          return { ...prev, workPhotos: Array.from(byId.values()) };
        });
      },
      onWorkHistory: (cloudHistory) => {
        if (cloudHistory.length === 0) return;
        setWorkerProfile((prev) => {
          const byId = new Map<string, WorkHistoryItem>();
          for (const item of prev.workHistory) byId.set(item.id, item);
          for (const ch of cloudHistory) {
            const existing = byId.get(ch.id);
            byId.set(ch.id, {
              ...existing,
              ...ch,
              employerReview: ch.employerReview || existing?.employerReview,
              employerRating: ch.employerRating ?? existing?.employerRating,
            });
          }
          return { ...prev, workHistory: Array.from(byId.values()) };
        });
      },
      onComplaints: (cloudComplaints) => {
        if (cloudComplaints.length === 0) return;
        setComplaints((prev) => {
          const byId = new Map<string, EmployerComplaint>();
          for (const c of prev) byId.set(c.id, c);
          for (const cc of cloudComplaints) byId.set(cc.id, cc);
          return Array.from(byId.values());
        });
      },
      onError: (msg) => {
        console.warn('Cloud sync warning:', msg);
      },
    });

    return () => unsub();
  }, [authReady, authUser?.uid]);

  // Subscribe to per-job multilingual chat messages when signed in
  useEffect(() => {
    if (!authUser || !selectedJobId) return;
    const unsub = subscribeToJobMessages(selectedJobId, (cloudMsgs) => {
      if (cloudMsgs.length === 0) return;
      setJobMessages((prev) => {
        const existing = prev[selectedJobId] || [];
        const byId = new Map<string, JobChatMessage>();
        for (const m of existing) byId.set(m.id, m);
        for (const cm of cloudMsgs) byId.set(cm.id, cm);
        return { ...prev, [selectedJobId]: Array.from(byId.values()) };
      });
    });
    return () => unsub();
  }, [authUser?.uid, selectedJobId]);

  // Persist offline snapshot in localStorage (debounced) for low-network construction sites
  useEffect(() => {
    const timer = window.setTimeout(() => {
      saveOfflineSnapshot({
        workerProfile,
        jobs,
        bannedEmployers,
        complaints,
        jobMessages,
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [workerProfile, jobs, bannedEmployers, complaints, jobMessages]);

  const currentLangOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  const currentGuidanceStep: GuidanceStep =
    appMode === 'employer'
      ? 'employer'
      : workerScreen === 'chat' && gpsState === 'prompt'
      ? 'gps'
      : workerScreen;

  // Speak step guidance automatically when step or language changes after initial user gesture
  useEffect(() => {
    if (!autoSpeak || !hasUserInteracted) return;
    if (suppressNextAutoSpeakRef.current) {
      suppressNextAutoSpeakRef.current = false;
      return;
    }
    const text = getVoiceGuidance(currentGuidanceStep, language);
    speakGuidance(text, language);
  }, [currentGuidanceStep, language, autoSpeak, hasUserInteracted]);

  const searchCenter = useMemo(
    () => resolveSearchCenter(voiceFilter.area, voiceFilter.city, gpsCoords),
    [voiceFilter.area, voiceFilter.city, gpsCoords]
  );

  const currentUi = UI_TRANSLATIONS[language] || UI_TRANSLATIONS['en-IN'];
  const extraUi = APP_EXTRA_TEXT[language] || APP_EXTRA_TEXT['en-IN'];

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    try {
      const signedUser = await signInWithGoogle();
      showToast(currentUi.toasts.signedIn(signedUser.displayName || 'KaamConnect'));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled';
      if (!msg.includes('popup-closed')) {
        showToast(currentUi.toasts.signInFailed);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutAccount();
      setAuthUser(null);
      setAuthPhotoUrl(null);
      showToast(currentUi.toasts.signedOut);
    } catch {
      showToast(extraUi.couldNotSignOut);
    }
  };

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setShowLangMenu(false);
    const chosen = SUPPORTED_LANGUAGES.find((l) => l.code === code);
    const nextUi = UI_TRANSLATIONS[code] || UI_TRANSLATIONS['en-IN'];
    showToast(nextUi.toasts.liveSwitchedLanguage(`${chosen?.nativeLabel || code} (${chosen?.label || ''})`));
    if (authUser) {
      void updateUserRoleAndLanguage(authUser.uid, { preferredLanguage: code }).catch(() => {});
    }
  };

  const handleAutoDetectLanguage = (detected: LanguageCode) => {
    suppressNextAutoSpeakRef.current = true;
    setLanguage(detected);
    const chosen = SUPPORTED_LANGUAGES.find((l) => l.code === detected);
    const nextUi = UI_TRANSLATIONS[detected] || UI_TRANSLATIONS['en-IN'];
    if (chosen) {
      showToast(nextUi.toasts.voiceDetectedLanguage(`${chosen.nativeLabel} (${chosen.label})`));
    }
  };

  const handleSpeakText = (text: string, langOverride?: LanguageCode) => {
    if (!autoSpeak && !langOverride) return;
    speakGuidance(text, langOverride || language);
  };

  const handleAllowGps = () => {
    setGpsState('granted');
    setVoiceFilter((prev) => ({
      ...prev,
      nearbyOnly: true,
      radiusKm: prev.radiusKm && prev.radiusKm > 0 ? prev.radiusKm : 5,
    }));
    setGpsCoords((prev) => prev || CITY_COORDS.Pune);
    showToast(currentUi.toasts.gpsGranted);
    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGpsCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          showToast(currentUi.toasts.gpsGranted);
        },
        () => {
          // Graceful fallback if preview iframe blocks geolocation prompt
          setGpsCoords(CITY_COORDS.Pune);
        },
        { timeout: 4500 }
      );
    }
  };

  const handleSkipGps = () => {
    setGpsState('skipped');
    setVoiceFilter((prev) => ({ ...prev, nearbyOnly: false, radiusKm: 0 }));
    showToast(currentUi.toasts.gpsSkipped);
  };

  const navigateWorker = (screen: WorkerScreen, jobId?: string) => {
    if (jobId) setSelectedJobId(jobId);
    setWorkerScreen(screen);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  };

  const handleModeSwitch = (mode: AppMode) => {
    setAppMode(mode);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
    if (authUser) {
      void updateUserRoleAndLanguage(authUser.uid, { role: mode }).catch(() => {});
    }
  };

  const handleUpdateWorkerName = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    const nextProfile: WorkerProfile = { ...workerProfile, name: clean };
    setWorkerProfile(nextProfile);
    if (authUser) {
      void syncWorkerPassportToCloud(authUser.uid, nextProfile).catch(() => {});
      void updateUserRoleAndLanguage(authUser.uid, { displayName: clean }).catch(() => {});
    }
  };

  // Shared Action: Employer posts a job -> immediately live in Worker Mode + Firestore
  const handlePostJob = (newJob: JobListing) => {
    const enrichedJob: JobListing = authUser
      ? { ...newJob, ownerUid: authUser.uid }
      : newJob;
    setJobs((prev) => [enrichedJob, ...prev]);
    showToast(currentUi.toasts.jobPosted(newJob.title, newJob.city, newJob.isFair));
    if (authUser) {
      void postJobToCloud(enrichedJob, authUser.uid).catch((err) => {
        console.warn('Cloud job post fallback:', err);
      });
    }
  };

  // Shared Action: Worker accepts a job -> locks daily wage, updates Employer Active Listings & increments Skill Passport
  const handleAcceptJob = (jobId: string) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target || target.status === 'Accepted' || target.status === 'Banned') return;

    const durationDays = Math.max(1, parseInt(target.duration, 10) || 1);
    const totalEarned = target.pay * durationDays;

    const historyEntry: WorkHistoryItem = {
      id: `hist-${Date.now()}`,
      jobId: target.id,
      jobTitle: target.title,
      employerName: target.employer.name,
      area: target.area,
      city: target.city,
      trade: target.trade,
      dateLabel: 'Today',
      duration: target.duration,
      lockedDailyPay: target.pay,
      totalEarnings: totalEarned,
      paymentStatus: 'Wage Locked',
    };

    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              status: 'Accepted',
              wageLocked: true,
              lockedPay: j.pay,
              acceptedBy: {
                uid: authUser?.uid,
                name: workerProfile.name,
                passportCode: workerProfile.passportCode,
                rating: workerProfile.rating,
                acceptedAt: 'Just now',
              },
            }
          : j
      )
    );

    const nextProfile: WorkerProfile = {
      ...workerProfile,
      verifiedJobs: workerProfile.verifiedJobs + 1,
      totalVerifiedEarnings: workerProfile.totalVerifiedEarnings + totalEarned,
      workHistory: [historyEntry, ...workerProfile.workHistory],
      acceptedJobTitles: [
        `${target.title} · ${target.area} (Rs ${target.pay}/day Locked)`,
        ...workerProfile.acceptedJobTitles,
      ],
    };
    setWorkerProfile(nextProfile);

    if (authUser) {
      void acceptJobInCloud(target, authUser.uid, nextProfile).catch(() => {});
      void saveWorkHistoryToCloud(authUser.uid, historyEntry).catch(() => {});
      void syncWorkerPassportToCloud(authUser.uid, nextProfile).catch(() => {});
    }

    showToast(currentUi.toasts.jobAccepted(target.title, target.pay));
  };

  // Real Work-Photo Upload & AI Skill Verification handler
  const handleAddVerifiedWorkPhoto = (photo: WorkPhoto) => {
    const nextSkills =
      photo.verifiedBadge &&
      !workerProfile.skills.some(
        (s) => s.badge.toLowerCase() === photo.verifiedBadge!.toLowerCase()
      )
        ? [
            {
              name: photo.title,
              badge: photo.verifiedBadge,
              type: 'ai' as const,
            },
            ...workerProfile.skills,
          ]
        : workerProfile.skills;

    const nextProfile: WorkerProfile = {
      ...workerProfile,
      workPhotos: [photo, ...workerProfile.workPhotos],
      skills: nextSkills,
    };
    setWorkerProfile(nextProfile);

    if (authUser) {
      void saveWorkPhotoToCloud(authUser.uid, photo).catch(() => {});
      void syncWorkerPassportToCloud(authUser.uid, nextProfile).catch(() => {});
    }
  };

  // Site Check-In (GPS + OTP) handler
  const handleSiteCheckIn = (jobId: string, otp: string, distanceMeters: number) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;
    const checkedInAt = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              siteCheckIn: {
                status: 'Checked-In',
                otp,
                checkedInAt,
                distanceMeters,
              },
            }
          : j
      )
    );

    if (authUser) {
      void submitSiteCheckInInCloud(target, authUser.uid, otp, checkedInAt, distanceMeters).catch(
        () => {}
      );
    }

    showToast(currentUi.toasts.checkInSubmitted(otp));
  };

  // Employer Attendance OTP verification handler
  const handleVerifySiteCheckIn = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              siteCheckIn: {
                ...j.siteCheckIn,
                status: 'Verified',
              },
            }
          : j
      )
    );
    if (authUser) {
      void verifySiteCheckInInCloud(jobId).catch(() => {});
    }
    showToast(currentUi.toasts.checkInVerified);
  };

  // Employer End-of-Day UPI Wage Receipt handler
  const handleMarkJobPaid = (jobId: string) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;

    const durationDays = Math.max(1, parseInt(target.duration, 10) || 1);
    const amountPaid = (target.lockedPay || target.pay) * durationDays;
    const txnId = `UPI-KC-${Math.floor(100000 + Math.random() * 900000)}`;
    const paidAt = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              upiReceipt: {
                status: 'Paid',
                txnId,
                amountPaid,
                paidAt,
              },
            }
          : j
      )
    );

    const matchingHistory = workerProfile.workHistory.find((h) => h.jobId === jobId);
    setWorkerProfile((prev) => ({
      ...prev,
      workHistory: prev.workHistory.map((h) =>
        h.jobId === jobId
          ? { ...h, paymentStatus: 'Paid via UPI', upiReceiptId: txnId }
          : h
      ),
    }));

    if (authUser) {
      void markJobPaidInCloud(jobId, txnId, amountPaid, paidAt).catch(() => {});
      if (matchingHistory) {
        void saveWorkHistoryToCloud(authUser.uid, {
          ...matchingHistory,
          paymentStatus: 'Paid via UPI',
          upiReceiptId: txnId,
        }).catch(() => {});
      }
    }

    showToast(currentUi.toasts.upiPaid(txnId, amountPaid));
  };

  // Multilingual Worker-Employer Chat handler
  const handleSendJobMessage = (jobId: string, msg: JobChatMessage) => {
    setJobMessages((prev) => ({
      ...prev,
      [jobId]: [...(prev[jobId] || []), msg],
    }));

    const target = jobs.find((j) => j.id === jobId);
    if (authUser && target) {
      void sendJobChatMessageToCloud(target, authUser.uid, msg).catch(() => {});
    }
  };

  // Shared Action: Worker reports a suspicious/advance-fee listing
  const handleReportJob = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: 'Reported' } : j))
    );
  };

  // Shared Guardrail: Detect attempted reduction of locked daily wage
  const handleAttemptWageChange = (jobId: string, attemptedPay: number) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, employerAttemptedPayChange: attemptedPay } : j
      )
    );
    showToast(extraUi.wageTamperToast(target.lockedPay || target.pay));
  };

  // Shared Guardrail: Worker files complaint against employer -> immediately bans employer account
  const handleFileComplaintAndBan = (
    jobId: string,
    reason: string,
    attemptedPay?: number,
    evidence?: ComplaintEvidencePayload
  ) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;

    const complaint: EmployerComplaint = {
      id: `cmp-${Date.now()}`,
      jobId: target.id,
      jobTitle: target.title,
      employerName: target.employer.name,
      employerPhone: target.employer.phone,
      reason,
      lockedPay: target.lockedPay || target.pay,
      attemptedPay,
      createdAt: 'Just now',
      resolution: 'Employer Account Banned',
      evidencePhotoName: evidence?.photoName,
      evidencePhotoUrl: evidence?.photoUrl,
      evidenceVoiceLabel: evidence?.voiceLabel,
    };

    setComplaints((prev) => [complaint, ...prev]);
    setBannedEmployers((prev) =>
      prev.some((e) => e.toLowerCase() === target.employer.name.toLowerCase())
        ? prev
        : [...prev, target.employer.name]
    );

    setJobs((prev) =>
      prev.map((j) =>
        j.employer.name.toLowerCase() === target.employer.name.toLowerCase()
          ? { ...j, status: 'Banned' }
          : j
      )
    );

    if (authUser) {
      void fileComplaintAndBanInCloud(target, authUser.uid, complaint).catch(() => {});
    }

    showToast(currentUi.toasts.complaintFiled(target.employer.name));
  };

  // Shared Action: Employer sends direct job invite to a verified worker
  const handleSendInvite = (worker: DirectoryWorker, job: JobListing) => {
    const existingPending = invites.find(
      (i) => i.workerId === worker.id && i.jobId === job.id && i.status === 'Pending'
    );
    if (existingPending) {
      showToast(extraUi.inviteAlreadyPending(worker.name, job.title));
      return;
    }

    const newInvite: JobInvite = {
      id: `inv-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      trade: job.trade,
      employerName: job.employer.name,
      workerId: worker.id,
      workerName: worker.name,
      workerPassportCode: worker.passportCode,
      area: job.area,
      city: job.city,
      lockedPay: job.pay,
      timing: job.timing,
      sentAt: 'Just now',
      status: 'Pending',
    };

    setInvites((prev) => [newInvite, ...prev]);
    if (authUser) {
      void sendInviteToCloud(newInvite, job, authUser.uid).catch(() => {});
    }
    showToast(currentUi.toasts.inviteSent(worker.name, job.title));
  };

  // Shared Action: Worker accepts or declines a direct job invite
  const handleRespondInvite = (inviteId: string, decision: 'Accepted' | 'Declined') => {
    const targetInvite = invites.find((i) => i.id === inviteId);
    if (!targetInvite) return;

    setInvites((prev) =>
      prev.map((i) => (i.id === inviteId ? { ...i, status: decision } : i))
    );

    if (decision === 'Accepted') {
      const linkedJob = jobs.find((j) => j.id === targetInvite.jobId);
      if (linkedJob && linkedJob.status === 'Open') {
        handleAcceptJob(linkedJob.id);
        navigateWorker('confirmed', linkedJob.id);
      } else {
        showToast(extraUi.inviteAcceptedTitle(targetInvite.jobTitle));
      }
    } else {
      showToast(extraUi.inviteDeclined(targetInvite.employerName));
    }
  };

  // Live Voice Function Calling Handler: allows Gemini Live to drive the UI hands-free
  const handleLiveToolAction = (toolAction: LiveToolAction) => {
    if (toolAction.action === 'filter_jobs') {
      const rawTrade = String(toolAction.args?.trade || '').trim();
      const matchedTrade =
        TRADES.find((t) => t.toLowerCase() === rawTrade.toLowerCase()) || '';
      const rawRadius = toolAction.args?.radiusKm;
      const radiusKm: RadiusOption =
        rawRadius === 0 || rawRadius === 2 || rawRadius === 5 || rawRadius === 10
          ? rawRadius
          : 5;

      setVoiceFilter({
        rawPrompt: toolAction.summary || 'Live Voice Filter',
        city: toolAction.args?.city || '',
        area: toolAction.args?.area || '',
        trade: matchedTrade as TradeType | '',
        timing: '',
        sortBy: toolAction.args?.sortBy || 'distance',
        radiusKm,
        nearbyOnly: radiusKm > 0,
      });
      setAppMode('worker');
      navigateWorker('jobs');
      showToast(toolAction.summary || currentUi.toasts.liveOpenedJobs);
      return;
    }

    if (toolAction.action === 'open_job' && toolAction.jobId) {
      setAppMode('worker');
      navigateWorker('trust', toolAction.jobId);
      showToast(toolAction.summary || currentUi.app.stepTrust);
      return;
    }

    if (toolAction.action === 'call_employer' && toolAction.jobId) {
      setAppMode('worker');
      navigateWorker('trust', toolAction.jobId);
      setLiveCallNonce((n) => n + 1);
      setShowLiveVoice(false);
      showToast(toolAction.summary || currentUi.app.stepTrust);
      return;
    }

    if (toolAction.action === 'accept_job' && toolAction.jobId) {
      handleAcceptJob(toolAction.jobId);
      setAppMode('worker');
      navigateWorker('confirmed', toolAction.jobId);
      setShowLiveVoice(false);
      return;
    }

    if (toolAction.action === 'navigate_screen') {
      if (toolAction.screen === 'employer') {
        setAppMode('employer');
        setShowLiveVoice(false);
        showToast(currentUi.toasts.liveSwitchedEmployer);
        return;
      }
      const validScreens: WorkerScreen[] = ['chat', 'jobs', 'passport', 'alerts', 'trust', 'confirmed'];
      const targetScreen = validScreens.includes(toolAction.screen as WorkerScreen)
        ? (toolAction.screen as WorkerScreen)
        : 'jobs';
      setAppMode('worker');
      navigateWorker(targetScreen);
      const toastMap: Record<WorkerScreen, string> = {
        chat: currentUi.toasts.liveOpenedChat,
        jobs: currentUi.toasts.liveOpenedJobs,
        passport: currentUi.toasts.liveOpenedPassport,
        alerts: currentUi.toasts.liveOpenedAlerts,
        trust: currentUi.app.stepTrust,
        confirmed: currentUi.app.stepConfirmed,
      };
      showToast(toolAction.summary || toastMap[targetScreen]);
    }
  };

  const openJobsCount = jobs.filter(
    (j) =>
      j.status === 'Open' &&
      !bannedEmployers.some((b) => b.toLowerCase() === j.employer.name.toLowerCase())
  ).length;
  const alertsBadgeCount =
    (urgentAlertStatus === 'pending' ? 1 : 0) +
    (teamJoined ? 0 : 1) +
    invites.filter((i) => i.status === 'Pending').length;

  const activeWorkerTab: 'chat' | 'jobs' | 'passport' | 'alerts' =
    workerScreen === 'trust' || workerScreen === 'confirmed' ? 'jobs' : workerScreen;

  const acceptedJobsCount = jobs.filter((j) => j.status === 'Accepted').length;

  const workerSectionTitle: Record<WorkerScreen, string> = {
    chat: currentUi.app.navChat,
    jobs: currentUi.app.navJobs,
    trust: currentUi.app.stepTrust,
    confirmed: currentUi.app.stepConfirmed,
    passport: currentUi.app.navPassport,
    alerts: currentUi.app.navAlerts,
  };

  return (
    <div
      className="min-h-screen lg:h-screen w-full flex flex-col lg:flex-row bg-[#F8FAFC] text-slate-900 lg:overflow-hidden"
      id="app-frame"
    >
      {/* Desktop Left Navigation Sidebar */}
      <aside className="hidden lg:flex lg:w-68 xl:w-72 flex-col bg-[#12154D] text-white shrink-0 border-r border-indigo-950/60 select-none">
        {/* Brand Wordmark */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setAppMode('worker');
              navigateWorker('chat');
            }}
            className="flex items-center gap-3 text-left focus:outline-none active:scale-95 transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-[#C2410C] flex items-center justify-center shadow-inner border border-orange-400/30 shrink-0">
              <Mic className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight tracking-tight">KaamConnect</h1>
              <p className="text-[11px] text-indigo-200 font-medium leading-none mt-0.5 truncate max-w-[175px]">
                {currentUi.app.brandSubtitle}
              </p>
            </div>
          </button>
        </div>

        {/* Hybrid Mode Switcher */}
        <div className="px-4 pt-4 pb-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 px-1 mb-2">
            {extraUi.workspaceMode}
          </p>
          <div className="grid grid-cols-2 gap-1 bg-white/10 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => handleModeSwitch('worker')}
              className={`py-2 px-2.5 rounded-lg text-[11.5px] font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                appMode === 'worker'
                  ? 'bg-white text-[#1B1F6B] shadow-sm'
                  : 'text-indigo-100 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{currentUi.app.workerModeBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('employer')}
              className={`py-2 px-2.5 rounded-lg text-[11.5px] font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                appMode === 'employer'
                  ? 'bg-[#C2410C] text-white shadow-sm'
                  : 'text-indigo-100 hover:text-white'
              }`}
            >
              <Building className="w-3.5 h-3.5 shrink-0" />
              <span>{currentUi.app.employerModeBtn}</span>
            </button>
          </div>
        </div>

        {/* Navigation Links / Mode Overview */}
        <div className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto scroll-area">
          {appMode === 'worker' ? (
            <>
              <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 px-2 pb-1">
                {extraUi.workerJourney}
              </p>
              <button
                type="button"
                onClick={() => navigateWorker('chat')}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  activeWorkerTab === 'chat'
                    ? 'bg-white text-[#1B1F6B] font-bold shadow-sm'
                    : 'text-indigo-100 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  {currentUi.app.navChat}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateWorker('jobs')}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  activeWorkerTab === 'jobs'
                    ? 'bg-white text-[#1B1F6B] font-bold shadow-sm'
                    : 'text-indigo-100 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  {currentUi.app.navJobs}
                </span>
                <span
                  className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                    activeWorkerTab === 'jobs'
                      ? 'bg-[#1B1F6B] text-white'
                      : 'bg-white/15 text-white'
                  }`}
                >
                  {openJobsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateWorker('passport')}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  activeWorkerTab === 'passport'
                    ? 'bg-white text-[#1B1F6B] font-bold shadow-sm'
                    : 'text-indigo-100 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {currentUi.app.navPassport}
                </span>
                <span
                  className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                    activeWorkerTab === 'passport'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-500/20 text-emerald-200'
                  }`}
                >
                  {workerProfile.verifiedJobs}
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateWorker('alerts')}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  activeWorkerTab === 'alerts'
                    ? 'bg-white text-[#1B1F6B] font-bold shadow-sm'
                    : 'text-indigo-100 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 shrink-0" />
                  {currentUi.app.navAlerts}
                </span>
                {alertsBadgeCount > 0 && (
                  <span className="bg-[#C2410C] text-white text-[10.5px] font-bold px-2 py-0.5 rounded-full tabular-nums">
                    {alertsBadgeCount}
                  </span>
                )}
              </button>
            </>
          ) : (
            <div className="space-y-3 pt-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 px-1">
                {extraUi.employerCommand}
              </p>
              <div className="bg-white/10 border border-white/10 rounded-2xl p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-indigo-200">{extraUi.totalLivePool}</span>
                  <strong className="font-extrabold tabular-nums">{jobs.length}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-indigo-200 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-300" />
                    {extraUi.acceptedAndLocked}
                  </span>
                  <strong className="font-extrabold text-emerald-300 tabular-nums">
                    {acceptedJobsCount}
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-indigo-200">{extraUi.bannedAccounts}</span>
                  <strong className="font-extrabold text-orange-300 tabular-nums">
                    {bannedEmployers.length}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAppMode('worker');
                  navigateWorker('jobs');
                }}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Briefcase className="w-4 h-4 text-orange-300" />
                {extraUi.previewWorkerPool}
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Footer: Cloud Account, PWA Install, Live Voice & Skill Passport Summary */}
        <div className="p-4 border-t border-white/10 space-y-2.5">
          {/* Cloud Sync / Google Sign-In Card */}
          {authUser ? (
            <div className="bg-emerald-500/15 border border-emerald-400/30 rounded-2xl p-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {authPhotoUrl ? (
                  <img
                    src={authPhotoUrl}
                    alt={authUser.displayName}
                    className="w-7 h-7 rounded-full border border-white/30 shrink-0"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-emerald-500/30 text-emerald-200 flex items-center justify-center shrink-0">
                    <Cloud className="w-3.5 h-3.5" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-white truncate">
                    {authUser.displayName}
                  </p>
                  <p className="text-[10px] text-emerald-200 truncate">{currentUi.app.cloudSignedIn}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="text-indigo-200 hover:text-white p-1.5 rounded-lg hover:bg-white/10 shrink-0"
                title={currentUi.app.signOut}
                aria-label={currentUi.app.signOut}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void handleGoogleSignIn()}
              className="w-full bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <LogIn className="w-3.5 h-3.5 text-orange-300" />
              <span>{authBusy ? currentUi.app.signingIn : currentUi.app.signInGoogle}</span>
            </button>
          )}

          <div className="bg-white/10 border border-white/10 rounded-2xl p-3 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold truncate">{workerProfile.name}</span>
              <span className="text-[10px] font-bold text-orange-300 tabular-nums shrink-0">
                {workerProfile.passportCode}
              </span>
            </div>
            <p className="text-[11px] text-indigo-200 tabular-nums">
              {translateTrade(workerProfile.trade, language)} · {workerProfile.rating} ★ ·{' '}
              {workerProfile.verifiedJobs} {extraUi.verifiedLower}
            </p>
          </div>

          <PWAInstallButton variant="sidebar" language={language} />

          <button
            type="button"
            onClick={() => setShowLiveVoice(true)}
            className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform"
          >
            <Sparkles className="w-4 h-4" />
            <span>{currentUi.app.liveVoice}</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard Column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen lg:min-h-0 lg:h-screen lg:overflow-hidden">
        <OfflineIndicator language={language} />
        {/* Google Maps Platform Case A Quota Exceeded Banner */}
        {gmpQuotaExceeded && (
          <div
            role="alert"
            className="bg-amber-50 border-b border-amber-300 px-4 py-2 text-[11px] text-amber-950 flex items-start justify-between gap-2 shrink-0 z-30"
          >
            <div className="flex items-start gap-1.5 leading-snug">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
              <span>
                {extraUi.mapsQuotaNotice}{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-bold text-[#1B1F6B]"
                >
                  {extraUi.mapsQuotaLink}
                </a>
                .
              </span>
            </div>
            <button
              type="button"
              onClick={() => setGmpQuotaExceeded(false)}
              className="text-amber-800 hover:text-amber-950 shrink-0"
              aria-label={currentUi.app.qrClose}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Top Header Bar (Desktop Breadcrumbs + Mobile Brand + Language Selector) */}
        <header className="bg-[#1B1F6B] lg:bg-white text-white lg:text-slate-900 border-b border-indigo-950/20 lg:border-slate-200 px-4 lg:px-6 py-2.5 lg:py-3 flex items-center justify-between gap-3 shrink-0 z-30 relative">
          {/* Mobile Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setAppMode('worker');
              navigateWorker('chat');
            }}
            className="flex lg:hidden items-center gap-2.5 text-left focus:outline-none active:scale-95 transition-transform"
          >
            <div className="w-9 h-9 rounded-xl bg-[#C2410C] flex items-center justify-center shadow-inner border border-orange-400/30">
              <Mic className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight tracking-tight">KaamConnect</h1>
              <p className="text-[10px] text-indigo-200 font-medium leading-none mt-0.5 truncate max-w-[145px]">
                {currentUi.app.brandSubtitle}
              </p>
            </div>
          </button>

          {/* Desktop Breadcrumb & Active Map Center */}
          <div className="hidden lg:flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B]">
                <span>
                  {appMode === 'worker'
                    ? currentUi.app.workerModeBtn
                    : currentUi.app.employerModeBtn}
                </span>
                <span>/</span>
                <span className="text-[#C2410C] font-bold">
                  {appMode === 'worker'
                    ? workerSectionTitle[workerScreen]
                    : currentUi.app.stepEmployer}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-[#1B1F6B] leading-tight truncate">
                {appMode === 'worker'
                  ? workerSectionTitle[workerScreen]
                  : currentUi.app.navEmployer}
              </h2>
            </div>

            {appMode === 'worker' && (
              <span className="hidden xl:inline-flex items-center gap-1.5 bg-[#EEF0FA] text-[#1B1F6B] border border-indigo-200/80 px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0">
                <MapPin className="w-3.5 h-3.5 text-[#C2410C]" />
                {searchCenter.label} ·{' '}
                {voiceFilter.radiusKm === 0
                  ? extraUi.allCity
                  : extraUi.kmRadius(voiceFilter.radiusKm ?? 5)}
              </span>
            )}
          </div>

          {/* Right Utility Actions: PWA Install + Cloud Sync + Live Voice + 6-Language Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" language={language} />

            {authUser ? (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1.5 bg-emerald-500/20 lg:bg-emerald-50 text-white lg:text-emerald-800 border border-emerald-300/40 lg:border-emerald-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0"
                title={currentUi.app.signOut}
              >
                <Cloud className="w-3.5 h-3.5 text-emerald-300 lg:text-emerald-600" />
                <span>{extraUi.synced}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void handleGoogleSignIn()}
                className="inline-flex items-center gap-1.5 bg-white/15 lg:bg-[#EEF0FA] hover:bg-white/25 lg:hover:bg-indigo-100 text-white lg:text-[#1B1F6B] border border-white/25 lg:border-indigo-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5 text-orange-300 lg:text-[#C2410C]" />
                <span className="hidden sm:inline">
                  {authBusy ? currentUi.app.signingIn : extraUi.signInShort}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowLiveVoice(true)}
              className="hidden lg:inline-flex items-center gap-1.5 bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] border border-indigo-200 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>{currentUi.app.liveVoice}</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowLangMenu((v) => !v)}
                className="bg-white/15 lg:bg-[#1B1F6B] hover:bg-white/25 lg:hover:bg-[#12154D] active:scale-95 transition-all border border-white/25 lg:border-[#1B1F6B] rounded-xl px-2.5 lg:px-3 py-1.5 flex items-center gap-1.5 text-xs font-semibold text-white shadow-sm whitespace-nowrap shrink-0"
                aria-label={extraUi.voiceGuideLangHeader}
              >
                <Globe className="w-3.5 h-3.5 text-orange-300" />
                <span>{currentLangOption.nativeLabel}</span>
                <ChevronDown className="w-3 h-3 opacity-80" />
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 text-slate-800">
                  <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    {extraUi.voiceGuideLangHeader}
                  </div>
                  {SUPPORTED_LANGUAGES.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => handleSelectLanguage(opt.code)}
                      className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-[#EEF0FA] ${
                        language === opt.code ? 'bg-[#EEF0FA] text-[#1B1F6B] font-bold' : 'font-medium'
                      }`}
                    >
                      <span>
                        {opt.nativeLabel}{' '}
                        <span className="text-[10.5px] text-[#64748B]">({opt.label})</span>
                      </span>
                      {language === opt.code && <Check className="w-3.5 h-3.5 text-[#C2410C]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile Hybrid Mode Switcher Bar */}
        <div className="lg:hidden bg-[#12154D] px-3 py-2 shrink-0 z-20 border-t border-white/10">
          <div className="grid grid-cols-2 gap-1 bg-white/10 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => handleModeSwitch('worker')}
              className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                appMode === 'worker'
                  ? 'bg-white text-[#1B1F6B] shadow-sm'
                  : 'text-indigo-100 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{currentUi.app.workerModeBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('employer')}
              className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                appMode === 'employer'
                  ? 'bg-[#C2410C] text-white shadow-sm'
                  : 'text-indigo-100 hover:text-white'
              }`}
            >
              <Building className="w-3.5 h-3.5 shrink-0" />
              <span>{currentUi.app.employerModeBtn}</span>
            </button>
          </div>
        </div>

        {/* Journey-Wide Voice Co-Pilot Banner */}
        <VoiceCoPilotBanner
          step={currentGuidanceStep}
          language={language}
          autoSpeak={autoSpeak}
          onToggleAutoSpeak={() => {
            const next = !autoSpeak;
            setAutoSpeak(next);
            if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
            }
            showToast(next ? extraUi.voiceAudioOn : extraUi.voiceAudioMuted);
          }}
          onReplayVoice={() => {
            const text = getVoiceGuidance(currentGuidanceStep, language);
            speakGuidance(text, language);
            showToast(extraUi.replayingGuide(currentLangOption.nativeLabel));
          }}
        />

        {/* Main Scrollable Screen Container */}
        <main
          ref={mainScrollRef}
          className={`flex-1 overflow-y-auto scroll-area relative bg-[#F8FAFC] ${
            appMode === 'worker' ? 'pb-20 lg:pb-6' : 'pb-6'
          }`}
        >
          {appMode === 'worker' ? (
            <WorkerMode
              screen={workerScreen}
              onNavigate={navigateWorker}
              selectedJobId={selectedJobId}
              jobs={jobs}
              invites={invites}
              onRespondInvite={handleRespondInvite}
              workerProfile={workerProfile}
              onUpdateWorkerName={handleUpdateWorkerName}
              voiceFilter={voiceFilter}
              onUpdateFilter={setVoiceFilter}
              searchCenter={searchCenter}
              bannedEmployers={bannedEmployers}
              complaintsCount={complaints.length}
              onAcceptJob={handleAcceptJob}
              onReportJob={handleReportJob}
              onFileComplaintAndBan={handleFileComplaintAndBan}
              onAttemptWageChange={handleAttemptWageChange}
              urgentAlertStatus={urgentAlertStatus}
              onSetUrgentAlertStatus={setUrgentAlertStatus}
              teamJoined={teamJoined}
              onToggleTeamJoin={() => setTeamJoined((v) => !v)}
              onShowToast={showToast}
              onOpenLiveVoice={() => setShowLiveVoice(true)}
              language={language}
              onAutoDetectLanguage={handleAutoDetectLanguage}
              gpsState={gpsState}
              onAllowGps={handleAllowGps}
              onSkipGps={handleSkipGps}
              onSpeakText={handleSpeakText}
              chatTurns={chatTurns}
              onAddChatTurn={(turn) => setChatTurns((prev) => [...prev, turn])}
              onUpdateChatTurn={(id, patch) =>
                setChatTurns((prev) =>
                  prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
                )
              }
              onClearChatTurns={() => setChatTurns([])}
              liveCallNonce={liveCallNonce}
              onAddVerifiedWorkPhoto={handleAddVerifiedWorkPhoto}
              onSiteCheckIn={handleSiteCheckIn}
              jobMessages={jobMessages}
              onSendJobMessage={handleSendJobMessage}
            />
          ) : (
            <EmployerMode
              jobs={jobs}
              workers={workers}
              invites={invites}
              complaints={complaints}
              bannedEmployers={bannedEmployers}
              onPostJob={handlePostJob}
              onSendInvite={handleSendInvite}
              onAttemptWageChange={handleAttemptWageChange}
              onVerifySiteCheckIn={handleVerifySiteCheckIn}
              onMarkJobPaid={handleMarkJobPaid}
              jobMessages={jobMessages}
              onSendJobMessage={handleSendJobMessage}
              employerLanguage={language}
              onSwitchToWorkerJobs={() => {
                setAppMode('worker');
                navigateWorker('jobs');
              }}
              onOpenLiveVoice={() => setShowLiveVoice(true)}
            />
          )}
        </main>
      </div>

      {/* Mobile Persistent Bottom Tab Bar (Worker Mode) */}
      {appMode === 'worker' && (
        <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-2 py-1.5 pb-3 grid grid-cols-4 gap-1 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
          <button
            type="button"
            onClick={() => navigateWorker('chat')}
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all active:scale-95 ${
              activeWorkerTab === 'chat' ? 'text-[#1B1F6B]' : 'text-[#64748B]'
            }`}
          >
            <div
              className={`w-7 h-7 flex items-center justify-center rounded-xl mb-0.5 ${
                activeWorkerTab === 'chat' ? 'bg-[#EEF0FA] text-[#1B1F6B]' : ''
              }`}
            >
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold">{extraUi.chatBottom}</span>
          </button>

          <button
            type="button"
            onClick={() => navigateWorker('jobs')}
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all active:scale-95 relative ${
              activeWorkerTab === 'jobs' ? 'text-[#1B1F6B]' : 'text-[#64748B]'
            }`}
          >
            <div
              className={`w-7 h-7 flex items-center justify-center rounded-xl mb-0.5 relative ${
                activeWorkerTab === 'jobs' ? 'bg-[#EEF0FA] text-[#1B1F6B]' : ''
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span className="absolute -top-1 -right-2.5 bg-[#1B1F6B] text-white text-[9px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums">
                {openJobsCount}
              </span>
            </div>
            <span className="text-[11px] font-semibold">{extraUi.jobsBottom}</span>
          </button>

          <button
            type="button"
            onClick={() => navigateWorker('passport')}
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all active:scale-95 ${
              activeWorkerTab === 'passport' ? 'text-[#1B1F6B]' : 'text-[#64748B]'
            }`}
          >
            <div
              className={`w-7 h-7 flex items-center justify-center rounded-xl mb-0.5 ${
                activeWorkerTab === 'passport' ? 'bg-[#EEF0FA] text-[#1B1F6B]' : ''
              }`}
            >
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold">{extraUi.passportBottom}</span>
          </button>

          <button
            type="button"
            onClick={() => navigateWorker('alerts')}
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all active:scale-95 relative ${
              activeWorkerTab === 'alerts' ? 'text-[#1B1F6B]' : 'text-[#64748B]'
            }`}
          >
            <div
              className={`w-7 h-7 flex items-center justify-center rounded-xl mb-0.5 relative ${
                activeWorkerTab === 'alerts' ? 'bg-[#EEF0FA] text-[#1B1F6B]' : ''
              }`}
            >
              <Bell className="w-5 h-5" />
              {alertsBadgeCount > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-[#C2410C] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm tabular-nums">
                  {alertsBadgeCount}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold">{extraUi.alertsBottom}</span>
          </button>
        </nav>
      )}

      {/* Toast Notification Banner */}
      {toastMsg && (
        <div className="fixed bottom-20 lg:bottom-6 left-4 right-4 lg:left-auto lg:right-6 lg:max-w-sm bg-[#1B1F6B] text-white px-4 py-3 rounded-2xl shadow-xl z-50 flex items-center gap-3 text-xs font-medium transition-all">
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <span className="flex-1">{toastMsg}</span>
        </div>
      )}

      {/* Real-Time Gemini Live API Voice Conversation Modal */}
      {showLiveVoice && (
        <LiveVoiceModal
          mode={appMode}
          language={currentLangOption.label}
          languageCode={language}
          jobs={jobs}
          onClose={() => setShowLiveVoice(false)}
          onToolAction={handleLiveToolAction}
          onApplyVoiceFilter={(spokenText) => {
            const parsed = parseVoiceOrTextPrompt(spokenText);
            if (parsed.extractedName) {
              handleUpdateWorkerName(parsed.extractedName);
            }
            const nextRadius: RadiusOption =
              parsed.radiusKm !== undefined
                ? parsed.radiusKm
                : parsed.area || parsed.city
                ? 5
                : 0;
            setVoiceFilter({
              ...parsed,
              radiusKm: nextRadius,
              nearbyOnly: nextRadius > 0,
            });
            setAppMode('worker');
            navigateWorker('jobs');
            showToast(
              extraUi.liveVoiceApplied(
                nextRadius === 0 ? extraUi.allCity : extraUi.kmRadius(nextRadius)
              )
            );
          }}
        />
      )}
      {/* Scannable QR Skill Passport Inspection Modal */}
      {inspectedPassport && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 space-y-4 screen-view">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-[11px] font-extrabold">
                <QrCode className="w-3.5 h-3.5" />
                {currentUi.app.qrModalTitle}
              </span>
              <button
                type="button"
                onClick={() => {
                  setInspectedPassport(null);
                  if (typeof window !== 'undefined') {
                    const url = new URL(window.location.href);
                    url.search = '';
                    window.history.replaceState({}, '', url.toString());
                  }
                }}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#1B1F6B] text-white rounded-3xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10.5px] font-bold text-orange-300 uppercase tracking-wider">
                    {inspectedPassport.passportCode}
                  </span>
                  <h3 className="text-lg font-extrabold leading-tight">
                    {inspectedPassport.name}
                  </h3>
                  <p className="text-xs text-indigo-200">
                    {translateTrade(inspectedPassport.trade, language)} · {inspectedPassport.area} ·{' '}
                    {translateExperience(inspectedPassport.experience, language)}
                  </p>
                </div>
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center bg-white/10 rounded-2xl p-2.5 border border-white/15">
                <div>
                  <div className="text-sm font-extrabold tabular-nums">
                    {inspectedPassport.verifiedJobs}
                  </div>
                  <div className="text-[10px] text-indigo-200">{currentUi.app.qrVerifiedJobs}</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold flex items-center justify-center gap-0.5 tabular-nums">
                    {inspectedPassport.rating}
                    <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                  </div>
                  <div className="text-[10px] text-indigo-200">{extraUi.trustRating}</div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-emerald-300 tabular-nums">
                    ₹{inspectedPassport.totalVerifiedEarnings.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-indigo-200">{currentUi.app.qrTotalVerified}</div>
                </div>
              </div>

              {inspectedPassport.topBadge && (
                <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl px-3 py-2 flex items-center gap-2 text-xs font-bold text-emerald-100">
                  <Award className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span>{inspectedPassport.topBadge}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setInspectedPassport(null);
                if (typeof window !== 'undefined') {
                  const url = new URL(window.location.href);
                  url.search = '';
                  window.history.replaceState({}, '', url.toString());
                }
              }}
              className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold py-3 rounded-2xl text-xs"
            >
              {extraUi.exploreDashboard}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
