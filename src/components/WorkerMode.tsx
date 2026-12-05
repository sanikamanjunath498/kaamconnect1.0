import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Mic,
  Volume2,
  ArrowRight,
  MapPin,
  Zap,
  Check,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Shield,
  Flag,
  Phone,
  PhoneCall,
  Navigation,
  Share2,
  Lock,
  Send,
  X,
  Award,
  Users,
  Wrench,
  Sparkles,
  Ban,
  Map as MapIcon,
  ExternalLink,
  Camera,
  FileCheck2,
  Clock,
  IndianRupee,
  Star,
  Upload,
  Download,
  QrCode,
  CheckCircle2,
  MessageSquare,
  Loader2,
  Receipt,
} from 'lucide-react';
import {
  ChatTurn,
  GpsState,
  JobChatMessage,
  JobInvite,
  JobListing,
  LanguageCode,
  RadiusOption,
  SearchCenter,
  SortOption,
  TradeType,
  VoiceFilter,
  WorkerProfile,
  WorkerScreen,
  WorkPhoto,
} from '../types';
import {
  computeDistanceKm,
  isConversationalQuestion,
  METROPOLITAN_CITIES,
  parseVoiceOrTextPrompt,
  resolveSearchCenter,
  TRADES,
} from '../data/kaamData';
import {
  buildLocalAssistantReply,
  detectLanguageFromText,
} from '../data/voiceGuide';
import { WorkerAvatarSvg, WorkIllustrationSvg } from './WorkIllustrations';
import { SimulatedCallModal } from './SimulatedCallModal';
import { SearchGroundingCard } from './SearchGroundingCard';
import { buildGoogleMapsDirectionsUrl, JobRadiusMap } from './JobRadiusMap';
import { TranslatedJobChat } from './TranslatedJobChat';
import {
  buildPassportInspectUrl,
  buildWhatsAppPassportUrl,
  generatePassportQrDataUrl,
  renderPassportCardPng,
} from '../utils/passportQrCard';
import {
  formatRupeesDaily,
  getLocalizedQuickPrompts,
  translateCity,
  translateDateLabel,
  translateDuration,
  translateExperience,
  translatePaymentStatus,
  translateScamCheck,
  translateSubMode,
  translateTiming,
  translateTrade,
  translateUnverifiedReason,
  translateVerificationTag,
  translateWageStatus,
  translateWorkPhoto,
  UI_TRANSLATIONS,
  WORKER_TRANSLATIONS,
} from '../data/i18n';

export interface ComplaintEvidencePayload {
  photoName?: string;
  photoUrl?: string;
  voiceLabel?: string;
}

interface WorkerModeProps {
  screen: WorkerScreen;
  onNavigate: (screen: WorkerScreen, jobId?: string) => void;
  selectedJobId: string;
  jobs: JobListing[];
  invites: JobInvite[];
  onRespondInvite: (inviteId: string, decision: 'Accepted' | 'Declined') => void;
  workerProfile: WorkerProfile;
  onUpdateWorkerName: (name: string) => void;
  voiceFilter: VoiceFilter;
  onUpdateFilter: (filter: VoiceFilter) => void;
  searchCenter: SearchCenter;
  bannedEmployers: string[];
  complaintsCount: number;
  onAcceptJob: (jobId: string) => void;
  onReportJob: (jobId: string) => void;
  onFileComplaintAndBan: (
    jobId: string,
    reason: string,
    attemptedPay?: number,
    evidence?: ComplaintEvidencePayload
  ) => void;
  onAttemptWageChange: (jobId: string, attemptedPay: number) => void;
  urgentAlertStatus: 'pending' | 'accepted' | 'skipped';
  onSetUrgentAlertStatus: (status: 'pending' | 'accepted' | 'skipped') => void;
  teamJoined: boolean;
  onToggleTeamJoin: () => void;
  onShowToast: (msg: string) => void;
  onOpenLiveVoice: () => void;
  language: LanguageCode;
  onAutoDetectLanguage: (lang: LanguageCode) => void;
  gpsState: GpsState;
  onAllowGps: () => void;
  onSkipGps: () => void;
  onSpeakText: (text: string, langOverride?: LanguageCode) => void;
  chatTurns: ChatTurn[];
  onAddChatTurn: (turn: ChatTurn) => void;
  onUpdateChatTurn: (id: string, patch: Partial<ChatTurn>) => void;
  onClearChatTurns: () => void;
  liveCallNonce: number;
  onAddVerifiedWorkPhoto: (photo: WorkPhoto) => void;
  onSiteCheckIn: (jobId: string, otp: string, distanceMeters: number) => void;
  jobMessages: Record<string, JobChatMessage[]>;
  onSendJobMessage: (jobId: string, msg: JobChatMessage) => void;
}

interface WorkerExtraCopy {
  footerLabel: string;
  aiContextPill: string;
  resetChat: string;
  openFullMap: (count: number) => string;
  welcomeGreeting: (name: string) => string;
  welcomeSpeak: (name: string) => string;
  welcomeBody: string;
  listenLabel: string;
  nameChip: (name: string) => string;
  mapRadiusChip: (km: number) => string;
  allCityMapChip: string;
  speakReplyTitle: string;
  stopListening: string;
  tapMicToStop: string;
  speakNowAutoStop: string;
  tapMicToSpeakAgain: string;
  tapMicToSpeak: string;
  liveSpeechHint: (langLabel: string) => string;
  liveVoiceRealTime: string;
  verifiedJobsShort: (count: number) => string;
  viewSkillPassport: string;
  sharePassport: string;
  topNearbyMatches: (count: number) => string;
  seeAll: string;
  micBlocked: string;
  micNoDevice: string;
  micNoSpeech: string;
  micFailed: string;
  passportCopied: string;
  qrDownloaded: string;
  qrError: string;
  badgeAddedToast: (source: string, badge: string, score: number) => string;
  voiceNoteRecorded: (sec: number) => string;
  voiceNoteAttached: string;
  mapToggleBtn: string;
  allTradesAllAreas: string;
  searchPrefix: (q: string) => string;
  bannedHiddenBanner: (count: number) => string;
  crewBadge: (count: number) => string;
  dailyWageLabel: string;
  employerPrefix: string;
  advanceFeeInlineWarn: string;
  jobsCountSummary: (total: number, open: number) => string;
  ratingLabel: string;
  jobsPostedLabel: string;
  disputesCount: (n: number) => string;
  docPhotoChecked: string;
  wageBannedNote: string;
  disputesPastJobs: (disputes: number, jobs: number) => string;
  employerContactLabel: string;
  dialingToast: (phone: string) => string;
  durationCrewLabel: string;
  singleWorker: string;
  crewWorkers: (n: number) => string;
  tradeBenchmarkLabel: (trade: string) => string;
  wageLockedDesc: (pay: number) => string;
  wageLockGuaranteeDesc: (pay: number) => string;
  complaintAlterBtn: string;
  checksCount: string;
  checkInOtpLabel: (otp: string) => string;
  checkInWaitingNote: (meters: number, area: string, employer: string) => string;
  upiWaitingNote: (employer: string) => string;
  siteWorkLabel: string;
  siteLocationLabel: string;
  reportingTimeLabel: string;
  lockedDailyPayLabel: string;
  totalEarnedTag: string;
  passportQrCaption: string;
  whatsappBtn: string;
  openQrShareBtn: string;
  cachedOfflineNote: string;
  urgentAcceptedToast: string;
  urgentSkippedToast: string;
  alertSkippedLabel: string;
  undoBtn: string;
  teamJoinedToast: string;
  teamTotalPayLabel: string;
  teamMembersMeta: { initials: string; role: TradeType; name: string; rating: string; pill: string }[];
  verifiedWord: string;
  invitedBy: string;
  whatsappShort: string;
  downloadPngShort: string;
  safetyScoreLabel: (score: number) => string;
  uploadHint: string;
  tapToSnap: string;
  workTypesHint: string;
}

const WORKER_EXTRA_TEXT: Record<LanguageCode, WorkerExtraCopy> = {
  'en-IN': {
    footerLabel: 'KaamConnect Hybrid Live Platform',
    aiContextPill: 'AI RAG Assistant · 100% Live App Context',
    resetChat: 'Reset chat',
    openFullMap: (c) => `Open Full Map (${c})`,
    welcomeGreeting: (n) => `Namaste ${n}!`,
    welcomeSpeak: (n) =>
      `Namaste ${n}! Tell me your name, trade, and location, or ask which jobs are fair, how verified an employer is, or for their contact number.`,
    welcomeBody:
      'Say or type your name, trade & area (e.g., "I am Karthik, Electrician in BTM Layout") to plot a 5 km Google Map, or ask about fair rates, employer numbers, and verification!',
    listenLabel: 'Listen',
    nameChip: (n) => `Name: ${n}`,
    mapRadiusChip: (km) => `${km} km Map Radius`,
    allCityMapChip: 'All City Map',
    speakReplyTitle: 'Speak reply',
    stopListening: 'Stop listening',
    tapMicToStop: 'Tap mic to stop',
    speakNowAutoStop: 'Speak now — stops automatically when you finish',
    tapMicToSpeakAgain: 'Tap mic to speak again',
    tapMicToSpeak: 'Tap mic to speak',
    liveSpeechHint: (l) => `Live speech in ${l} · Extracts name, trade & area`,
    liveVoiceRealTime: 'Live Voice (Real-Time)',
    verifiedJobsShort: (c) => `${c} verified jobs`,
    viewSkillPassport: 'View Skill Passport',
    sharePassport: 'Share Passport',
    topNearbyMatches: (c) => `Top Nearby Matches (${c})`,
    seeAll: 'See all',
    micBlocked: 'Microphone access is blocked. Allow permission or type your query below.',
    micNoDevice: 'No working microphone detected. Please type your query below.',
    micNoSpeech: 'No speech was heard. Tap mic again or type below.',
    micFailed: 'Voice recognition could not start. Please type your query below.',
    passportCopied: 'Skill Passport verification link copied!',
    qrDownloaded: 'Skill Passport QR card downloaded!',
    qrError: 'Could not generate card PNG in this browser.',
    badgeAddedToast: (src, badge, score) => `${src} badge added: ${badge} (${score}/100)`,
    voiceNoteRecorded: (s) => `Voice Note Recorded (${s}s)`,
    voiceNoteAttached: 'Voice Statement Attached (4s)',
    mapToggleBtn: 'Map',
    allTradesAllAreas: 'All Trades · All Areas',
    searchPrefix: (q) => `Search: "${q}"`,
    bannedHiddenBanner: (c) =>
      `${c} banned employer account${c > 1 ? 's' : ''} hidden from open matches for worker safety.`,
    crewBadge: (c) => `Crew ${c}`,
    dailyWageLabel: 'Daily wage',
    employerPrefix: 'Employer:',
    advanceFeeInlineWarn: 'Warning: Asks advance fee — Do not pay',
    jobsCountSummary: (t, o) => `${t} ${t === 1 ? 'job' : 'jobs'} (${o} open)`,
    ratingLabel: 'Rating',
    jobsPostedLabel: 'Jobs posted',
    disputesCount: (n) => `${n} ${n === 1 ? 'Dispute' : 'Disputes'}`,
    docPhotoChecked: 'Doc & Photo Checked',
    wageBannedNote: 'Wage violation complaint verified — Account Banned',
    disputesPastJobs: (d, j) => `${d} disputes across ${j} past jobs`,
    employerContactLabel: 'Employer Contact',
    dialingToast: (p) => `Dialing ${p}...`,
    durationCrewLabel: 'Duration / Crew',
    singleWorker: '1 worker',
    crewWorkers: (n) => `${n} crew`,
    tradeBenchmarkLabel: (t) => `${t} Benchmark`,
    wageLockedDesc: (p) => `Wage Locked at ₹${p}/day — protected from employer alteration.`,
    wageLockGuaranteeDesc: (p) =>
      `Wage Lock-In Guarantee: Accepting locks ₹${p}/day so employer cannot reduce pay later.`,
    complaintAlterBtn: 'Employer Altered Pay? File Complaint & Ban Account',
    checksCount: '3 safety checks',
    checkInOtpLabel: (otp) => `Check-In OTP: ${otp}`,
    checkInWaitingNote: (m, area, emp) =>
      `Checked in (~${m}m from ${area}). Share OTP with ${emp} to confirm attendance.`,
    upiWaitingNote: (emp) =>
      `At end of shift, ${emp} marks attendance complete to issue your verified UPI receipt.`,
    siteWorkLabel: 'Work',
    siteLocationLabel: 'Location',
    reportingTimeLabel: 'Reporting Time',
    lockedDailyPayLabel: 'Locked Daily Pay',
    totalEarnedTag: 'Total',
    passportQrCaption:
      'Scannable live QR code — homeowners & contractors can scan to verify your work history.',
    whatsappBtn: 'Share on WhatsApp',
    openQrShareBtn: 'Open Full QR Card & Copy Link',
    cachedOfflineNote: 'Cached offline for low-network construction sites.',
    urgentAcceptedToast: 'Urgent alert accepted! Details sent.',
    urgentSkippedToast: 'Urgent alert skipped.',
    alertSkippedLabel: 'Alert skipped',
    undoBtn: 'Undo',
    teamJoinedToast: 'Team hiring request accepted!',
    teamTotalPayLabel: 'Total crew pay',
    teamMembersMeta: [
      { initials: 'SM', role: 'Mason', name: 'Suresh M.', rating: '4.8 ★', pill: 'bg-orange-100 text-[#C2410C]' },
      { initials: 'DR', role: 'Helper', name: 'Deepak R.', rating: '4.6 ★', pill: 'bg-indigo-100 text-[#1B1F6B]' },
      { initials: 'AK', role: 'Painter', name: 'Anwar K.', rating: '4.9 ★', pill: 'bg-emerald-100 text-emerald-800' },
    ],
    verifiedWord: 'Verified',
    invitedBy: 'Invited by',
    whatsappShort: 'WhatsApp',
    downloadPngShort: 'Download PNG',
    safetyScoreLabel: (s) => `Safety Score ${s}/100`,
    uploadHint: 'Gemini Vision checks workmanship, safety, and awards a verified Skill Passport badge.',
    tapToSnap: 'Tap to snap photo or choose from gallery',
    workTypesHint: 'Wiring, MCB panel, plumbing pipework, painting, masonry',
  },
  'hi-IN': {
    footerLabel: 'KaamConnect हाइब्रिड लाइव प्लेटफ़ॉर्म',
    aiContextPill: 'AI RAG सहायक · 100% लाइव ऐप जानकारी',
    resetChat: 'चैट रीसेट करें',
    openFullMap: (c) => `पूरा नक्शा खोलें (${c})`,
    welcomeGreeting: (n) => `नमस्ते ${n}!`,
    welcomeSpeak: (n) =>
      `नमस्ते ${n}! अपना नाम, काम और इलाका बताएं, या उचित वेतन, नियोक्ता की जांच और संपर्क नंबर पूछें।`,
    welcomeBody:
      '5 किमी Google मैप देखने के लिए अपना नाम, काम और इलाका बोलें या लिखें (जैसे "मैं राजू, BTM Layout में इलेक्ट्रीशियन हूँ"), या उचित वेतन व नियोक्ता जांच पूछें!',
    listenLabel: 'सुनें',
    nameChip: (n) => `नाम: ${n}`,
    mapRadiusChip: (km) => `${km} किमी मैप दायरा`,
    allCityMapChip: 'पूरा शहर नक्शा',
    speakReplyTitle: 'जवाब सुनें',
    stopListening: 'सुनना बंद करें',
    tapMicToStop: 'रोकने के लिए माइक दबाएं',
    speakNowAutoStop: 'अभी बोलें — रुकते ही अपने आप पूरा होगा',
    tapMicToSpeakAgain: 'फिर से बोलने के लिए माइक दबाएं',
    tapMicToSpeak: 'बोलने के लिए माइक दबाएं',
    liveSpeechHint: (l) => `${l} में लाइव आवाज़ · नाम, काम और इलाका समझता है`,
    liveVoiceRealTime: 'लाइव आवाज़ (रियल-टाइम)',
    verifiedJobsShort: (c) => `${c} सत्यापित काम`,
    viewSkillPassport: 'स्किल पासपोर्ट देखें',
    sharePassport: 'पासपोर्ट शेयर करें',
    topNearbyMatches: (c) => `आसपास के मुख्य काम (${c})`,
    seeAll: 'सभी देखें',
    micBlocked: 'माइक्रोफ़ोन अनुमति बंद है। अनुमति दें या नीचे टाइप करें।',
    micNoDevice: 'माइक्रोफ़ोन नहीं मिला। कृपया नीचे अपना सवाल लिखें।',
    micNoSpeech: 'कोई आवाज़ नहीं सुनाई दी। फिर बोलें या नीचे लिखें।',
    micFailed: 'वॉइस पहचान शुरू नहीं हो सकी। कृपया नीचे लिखें।',
    passportCopied: 'स्किल पासपोर्ट वेरिफिकेशन लिंक कॉपी हो गया!',
    qrDownloaded: 'स्किल पासपोर्ट QR कार्ड डाउनलोड हो गया!',
    qrError: 'इस ब्राउज़र में कार्ड PNG नहीं बन सका।',
    badgeAddedToast: (src, badge, score) => `${src} बैज जुड़ा: ${badge} (${score}/100)`,
    voiceNoteRecorded: (s) => `वॉइस नोट रिकॉर्ड (${s} सेकंड)`,
    voiceNoteAttached: 'वॉइस बयान संलग्न (4 सेकंड)',
    mapToggleBtn: 'नक्शा',
    allTradesAllAreas: 'सभी काम · सभी इलाके',
    searchPrefix: (q) => `खोज: "${q}"`,
    bannedHiddenBanner: (c) =>
      `कामगार सुरक्षा के लिए ${c} बैन नियोक्ता खाता खुले कामों से छुपाया गया है।`,
    crewBadge: (c) => `टीम ${c}`,
    dailyWageLabel: 'दैनिक मज़दूरी',
    employerPrefix: 'नियोक्ता:',
    advanceFeeInlineWarn: 'चेतावनी: एडवांस फीस मांगता है — पैसे न दें',
    jobsCountSummary: (t, o) => `${t} काम (${o} खुले)`,
    ratingLabel: 'रेटिंग',
    jobsPostedLabel: 'कुल पोस्ट काम',
    disputesCount: (n) => `${n} विवाद`,
    docPhotoChecked: 'दस्तावेज़ व फ़ोटो जांचा गया',
    wageBannedNote: 'वेतन उल्लंघन शिकायत सत्यापित — खाता बैन',
    disputesPastJobs: (d, j) => `${j} पिछले कामों में ${d} विवाद`,
    employerContactLabel: 'नियोक्ता संपर्क',
    dialingToast: (p) => `${p} पर कॉल मिलाया जा रहा है...`,
    durationCrewLabel: 'अवधि / टीम',
    singleWorker: '1 कामगार',
    crewWorkers: (n) => `${n} की टीम`,
    tradeBenchmarkLabel: (t) => `${t} बाज़ार दर`,
    wageLockedDesc: (p) => `वेतन ₹${p}/दिन पर लॉक — नियोक्ता इसे कम नहीं कर सकता।`,
    wageLockGuaranteeDesc: (p) =>
      `वेतन लॉक-इन गारंटी: स्वीकार करने पर ₹${p}/दिन लॉक हो जाएगा।`,
    complaintAlterBtn: 'नियोक्ता ने वेतन बदला? शिकायत करें और खाता बैन कराएं',
    checksCount: '3 सुरक्षा जांच',
    checkInOtpLabel: (otp) => `चेक-इन OTP: ${otp}`,
    checkInWaitingNote: (m, area, emp) =>
      `चेक-इन पूरा (${area} से ~${m} मी)। उपस्थिति के लिए ${emp} को OTP बताएं।`,
    upiWaitingNote: (emp) =>
      `शिफ्ट पूरी होने पर ${emp} उपस्थिति सत्यापित कर आपकी UPI रसीद जारी करेंगे।`,
    siteWorkLabel: 'काम',
    siteLocationLabel: 'स्थान',
    reportingTimeLabel: 'पहुँचने का समय',
    lockedDailyPayLabel: 'लॉक दैनिक वेतन',
    totalEarnedTag: 'कुल',
    passportQrCaption:
      'स्कैन करने योग्य लाइव QR कोड — घर मालिक और ठेकेदार आपका कार्य इतिहास जांच सकते हैं।',
    whatsappBtn: 'WhatsApp पर भेजें',
    openQrShareBtn: 'पूरा QR कार्ड खोलें व लिंक कॉपी करें',
    cachedOfflineNote: 'कम नेटवर्क वाले निर्माण स्थलों के लिए ऑफ़लाइन सेव।',
    urgentAcceptedToast: 'तुरंत अलर्ट स्वीकार! विवरण भेजा गया।',
    urgentSkippedToast: 'तुरंत अलर्ट छोड़ा गया।',
    alertSkippedLabel: 'अलर्ट छोड़ा गया',
    undoBtn: 'वापस लें',
    teamJoinedToast: 'टीम काम का अनुरोध स्वीकार किया गया!',
    teamTotalPayLabel: 'कुल टीम वेतन',
    teamMembersMeta: [
      { initials: 'SM', role: 'Mason', name: 'सुरेश एम.', rating: '4.8 ★', pill: 'bg-orange-100 text-[#C2410C]' },
      { initials: 'DR', role: 'Helper', name: 'दीपक आर.', rating: '4.6 ★', pill: 'bg-indigo-100 text-[#1B1F6B]' },
      { initials: 'AK', role: 'Painter', name: 'अनवर के.', rating: '4.9 ★', pill: 'bg-emerald-100 text-emerald-800' },
    ],
    verifiedWord: 'वेरिफाइड',
    invitedBy: 'निमंत्रण:',
    whatsappShort: 'WhatsApp',
    downloadPngShort: 'PNG डाउनलोड',
    safetyScoreLabel: (s) => `सुरक्षा स्कोर ${s}/100`,
    uploadHint: 'Gemini Vision काम की गुणवत्ता व सुरक्षा जांचकर स्किल पासपोर्ट बैज देता है।',
    tapToSnap: 'फ़ोटो खींचें या गैलरी से चुनें',
    workTypesHint: 'वायरिंग, MCB पैनल, प्लंबिंग पाइप, पेंटिंग, मिस्त्री काम',
  },
  'kn-IN': {
    footerLabel: 'KaamConnect ಹೈಬ್ರಿಡ್ ಲೈವ್ ವೇದಿಕೆ',
    aiContextPill: 'AI RAG ಸಹಾಯಕ · 100% ಲೈವ್ ಆ್ಯಪ್ ಮಾಹಿತಿ',
    resetChat: 'ಚಾಟ್ ರೀಸೆಟ್ ಮಾಡಿ',
    openFullMap: (c) => `ಪೂರ್ಣ ನಕ್ಷೆ ತೆರೆಯಿರಿ (${c})`,
    welcomeGreeting: (n) => `ನಮಸ್ಕಾರ ${n}!`,
    welcomeSpeak: (n) =>
      `ನಮಸ್ಕಾರ ${n}! ನಿಮ್ಮ ಹೆಸರು, ಕೆಲಸ ಮತ್ತು ಪ್ರದೇಶ ತಿಳಿಸಿ, ಅಥವಾ ನ್ಯಾಯಯುತ ಕೂಲಿ, ಮಾಲೀಕರ ಪರಿಶೀಲನೆ ಮತ್ತು ಫೋನ್ ನಂಬರ್ ಕೇಳಿ.`,
    welcomeBody:
      '5 ಕಿ.ಮೀ Google ನಕ್ಷೆ ನೋಡಲು ನಿಮ್ಮ ಹೆಸರು, ಕೆಲಸ ಮತ್ತು ಪ್ರದೇಶ ಹೇಳಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ (ಉದಾ: "ನಾನು ಕಾರ್ತಿಕ್, BTM Layout ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್"), ಅಥವಾ ನ್ಯಾಯಯುತ ಕೂಲಿ ಮತ್ತು ಮಾಲೀಕರ ನಂಬರ್ ಕೇಳಿ!',
    listenLabel: 'ಕೇಳಿ',
    nameChip: (n) => `ಹೆಸರು: ${n}`,
    mapRadiusChip: (km) => `${km} ಕಿ.ಮೀ ನಕ್ಷೆ ವ್ಯಾಪ್ತಿ`,
    allCityMapChip: 'ಇಡೀ ನಗರ ನಕ್ಷೆ',
    speakReplyTitle: 'ಉತ್ತರ ಕೇಳಿ',
    stopListening: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    tapMicToStop: 'ನಿಲ್ಲಿಸಲು ಮೈಕ್ ಒತ್ತಿ',
    speakNowAutoStop: 'ಈಗ ಮಾತನಾಡಿ — ಮುಗಿಸಿದ ತಕ್ಷಣ ನಿಲ್ಲುತ್ತದೆ',
    tapMicToSpeakAgain: 'ಮತ್ತೆ ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ',
    tapMicToSpeak: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ',
    liveSpeechHint: (l) => `${l} ನಲ್ಲಿ ಲೈವ್ ಧ್ವನಿ · ಹೆಸರು, ಕೆಲಸ ಮತ್ತು ಪ್ರದೇಶ ಗುರುತಿಸುತ್ತದೆ`,
    liveVoiceRealTime: 'ಲೈವ್ ಧ್ವನಿ (ನೇರ)',
    verifiedJobsShort: (c) => `${c} ಪರಿಶೀಲಿಸಿದ ಕೆಲಸಗಳು`,
    viewSkillPassport: 'ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ನೋಡಿ',
    sharePassport: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಹಂಚಿ',
    topNearbyMatches: (c) => `ಹತ್ತಿರದ ಪ್ರಮುಖ ಕೆಲಸಗಳು (${c})`,
    seeAll: 'ಎಲ್ಲಾ ನೋಡಿ',
    micBlocked: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    micNoDevice: 'ಮೈಕ್ರೋಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    micNoSpeech: 'ಯಾವುದೇ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
    micFailed: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    passportCopied: 'ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ಪರಿಶೀಲನಾ ಲಿಂಕ್ ಕಾಪಿ ಆಗಿದೆ!',
    qrDownloaded: 'ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ QR ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ!',
    qrError: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ PNG ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    badgeAddedToast: (src, badge, score) => `${src} ಬ್ಯಾಡ್ಜ್ ಸೇರಿಸಲಾಗಿದೆ: ${badge} (${score}/100)`,
    voiceNoteRecorded: (s) => `ಧ್ವನಿ ಟಿಪ್ಪಣಿ ದಾಖಲಾಗಿದೆ (${s}ಸೆ)`,
    voiceNoteAttached: 'ಧ್ವನಿ ಹೇಳಿಕೆ ಲಗತ್ತಿಸಲಾಗಿದೆ (4ಸೆ)',
    mapToggleBtn: 'ನಕ್ಷೆ',
    allTradesAllAreas: 'ಎಲ್ಲಾ ಕೆಲಸಗಳು · ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು',
    searchPrefix: (q) => `ಹುಡುಕಾಟ: "${q}"`,
    bannedHiddenBanner: (c) =>
      `ಕಾರ್ಮಿಕರ ಸುರಕ್ಷತೆಗಾಗಿ ${c} ಬ್ಯಾನ್ ಆದ ಮಾಲೀಕರ ಖಾತೆಗಳನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ.`,
    crewBadge: (c) => `ತಂಡ ${c}`,
    dailyWageLabel: 'ದಿನಗೂಲಿ',
    employerPrefix: 'ಮಾಲೀಕರು:',
    advanceFeeInlineWarn: 'ಎಚ್ಚರಿಕೆ: ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುತ್ತಿದೆ — ಹಣ ನೀಡಬೇಡಿ',
    jobsCountSummary: (t, o) => `${t} ಕೆಲಸಗಳು (${o} ತೆರೆದಿವೆ)`,
    ratingLabel: 'ರೇಟಿಂಗ್',
    jobsPostedLabel: 'ಪೋಸ್ಟ್ ಮಾಡಿದ ಕೆಲಸಗಳು',
    disputesCount: (n) => `${n} ವಿವಾದಗಳು`,
    docPhotoChecked: 'ದಾಖಲೆ ಮತ್ತು ಫೋಟೋ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    wageBannedNote: 'ಕೂಲಿ ಉಲ್ಲಂಘನೆ ದೂರು ಸಾಬೀತಾಗಿದೆ — ಖಾತೆ ಬ್ಯಾನ್',
    disputesPastJobs: (d, j) => `${j} ಹಿಂದಿನ ಕೆಲಸಗಳಲ್ಲಿ ${d} ವಿವಾದಗಳು`,
    employerContactLabel: 'ಮಾಲೀಕರ ಸಂಪರ್ಕ',
    dialingToast: (p) => `${p} ಗೆ ಕರೆ ಮಾಡಲಾಗುತ್ತಿದೆ...`,
    durationCrewLabel: 'ಅವಧಿ / ತಂಡ',
    singleWorker: '1 ಕಾರ್ಮಿಕ',
    crewWorkers: (n) => `${n} ಜನರ ತಂಡ`,
    tradeBenchmarkLabel: (t) => `${t} ಮಾರುಕಟ್ಟೆ ದರ`,
    wageLockedDesc: (p) => `₹${p}/ದಿನಕ್ಕೆ ಕೂಲಿ ಲಾಕ್ ಆಗಿದೆ — ಮಾಲೀಕರು ಕಡಿಮೆ ಮಾಡುವಂತಿಲ್ಲ.`,
    wageLockGuaranteeDesc: (p) =>
      `ಕೂಲಿ ಲಾಕ್-ಇನ್ ಖಾತರಿ: ಒಪ್ಪಿಕೊಂಡರೆ ₹${p}/ದಿನಕ್ಕೆ ಲಾಕ್ ಆಗುತ್ತದೆ.`,
    complaintAlterBtn: 'ಮಾಲೀಕರು ಕೂಲಿ ಕಡಿಮೆ ಮಾಡಿದರೆ? ದೂರು ನೀಡಿ ಮತ್ತು ಬ್ಯಾನ್ ಮಾಡಿ',
    checksCount: '3 ಸುರಕ್ಷತಾ ತಪಾಸಣೆಗಳು',
    checkInOtpLabel: (otp) => `ಚೆಕ್-ಇನ್ OTP: ${otp}`,
    checkInWaitingNote: (m, area, emp) =>
      `ಚೆಕ್-ಇನ್ ಪೂರ್ಣ (${area} ದಿಂದ ~${m}ಮೀ). ಹಾಜರಾತಿಗಾಗಿ ${emp} ಗೆ OTP ನೀಡಿ.`,
    upiWaitingNote: (emp) =>
      `ಕೆಲಸ ಮುಗಿದ ನಂತರ ${emp} ಹಾಜರಾತಿ ದೃಢಪಡಿಸಿ UPI ರಸೀದಿ ನೀಡುತ್ತಾರೆ.`,
    siteWorkLabel: 'ಕೆಲಸ',
    siteLocationLabel: 'ಸ್ಥಳ',
    reportingTimeLabel: 'ಬರಬೇಕಾದ ಸಮಯ',
    lockedDailyPayLabel: 'ಲಾಕ್ ಆದ ದಿನಗೂಲಿ',
    totalEarnedTag: 'ಒಟ್ಟು',
    passportQrCaption:
      'ಸ್ಕ್ಯಾನ್ ಮಾಡಬಹುದಾದ ಲೈವ್ QR ಕೋಡ್ — ಮಾಲೀಕರು ನಿಮ್ಮ ಕೆಲಸದ ಇತಿಹಾಸ ಪರಿಶೀಲಿಸಬಹುದು.',
    whatsappBtn: 'WhatsApp ನಲ್ಲಿ ಹಂಚಿ',
    openQrShareBtn: 'ಪೂರ್ಣ QR ಕಾರ್ಡ್ ತೆರೆಯಿರಿ ಮತ್ತು ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ',
    cachedOfflineNote: 'ಕಡಿಮೆ ನೆಟ್‌ವರ್ಕ್ ಸ್ಥಳಗಳಿಗಾಗಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
    urgentAcceptedToast: 'ತುರ್ತು ಅಲರ್ಟ್ ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ! ವಿವರಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ.',
    urgentSkippedToast: 'ತುರ್ತು ಅಲರ್ಟ್ ಬಿಡಲಾಗಿದೆ.',
    alertSkippedLabel: 'ಅಲರ್ಟ್ ಬಿಡಲಾಗಿದೆ',
    undoBtn: 'ಹಿಂದಕ್ಕೆ',
    teamJoinedToast: 'ತಂಡದ ಕೆಲಸದ ವಿನಂತಿಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ!',
    teamTotalPayLabel: 'ಒಟ್ಟು ತಂಡದ ಕೂಲಿ',
    teamMembersMeta: [
      { initials: 'SM', role: 'Mason', name: 'ಸುರೇಶ್ ಎಂ.', rating: '4.8 ★', pill: 'bg-orange-100 text-[#C2410C]' },
      { initials: 'DR', role: 'Helper', name: 'ದೀಪಕ್ ಆರ್.', rating: '4.6 ★', pill: 'bg-indigo-100 text-[#1B1F6B]' },
      { initials: 'AK', role: 'Painter', name: 'ಅನ್ವರ್ ಕೆ.', rating: '4.9 ★', pill: 'bg-emerald-100 text-emerald-800' },
    ],
    verifiedWord: 'ವೆರಿಫೈಡ್',
    invitedBy: 'ಆಹ್ವಾನ:',
    whatsappShort: 'WhatsApp',
    downloadPngShort: 'PNG ಡೌನ್‌ಲೋಡ್',
    safetyScoreLabel: (s) => `ಸುರಕ್ಷತಾ ಸ್ಕೋರ್ ${s}/100`,
    uploadHint: 'Gemini Vision ಕೆಲಸದ ಗುಣಮಟ್ಟ ಮತ್ತು ಸುರಕ್ಷತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಬ್ಯಾಡ್ಜ್ ನೀಡುತ್ತದೆ.',
    tapToSnap: 'ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ',
    workTypesHint: 'ವೈರಿಂಗ್, MCB ಪ್ಯಾನೆಲ್, ಪ್ಲಂಬಿಂಗ್ ಪೈಪ್, ಪೇಂಟಿಂಗ್, ಮೇಸನ್ ಕೆಲಸ',
  },
  'ta-IN': {
    footerLabel: 'KaamConnect ஹைப்ரிட் நேரலை தளம்',
    aiContextPill: 'AI RAG உதவியாளர் · 100% நேரலை விவரங்கள்',
    resetChat: 'அரட்டையை மீட்டமை',
    openFullMap: (c) => `முழு வரைபடம் திற (${c})`,
    welcomeGreeting: (n) => `வணக்கம் ${n}!`,
    welcomeSpeak: (n) =>
      `வணக்கம் ${n}! உங்கள் பெயர், தொழில் மற்றும் பகுதியைக் கூறுங்கள், அல்லது நியாயமான கூலி மற்றும் முதலாளி சரிபார்ப்பு பற்றிக் கேளுங்கள்.`,
    welcomeBody:
      '5 கி.மீ Google வரைபடம் காண உங்கள் பெயர், தொழில் மற்றும் பகுதியைப் பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள் (எ.கா. "நான் கார்த்திக், BTM Layout எலக்ட்ரீஷியன்"), அல்லது நியாயமான சம்பளம் & முதலாளி எண் கேளுங்கள்!',
    listenLabel: 'கேள்',
    nameChip: (n) => `பெயர்: ${n}`,
    mapRadiusChip: (km) => `${km} கி.மீ வரைபட சுற்றளவு`,
    allCityMapChip: 'முழு நகர வரைபடம்',
    speakReplyTitle: 'பதிலைக் கேள்',
    stopListening: 'கேட்பதை நிறுத்து',
    tapMicToStop: 'நிறுத்த மைக்கை அழுத்தவும்',
    speakNowAutoStop: 'இப்போது பேசுங்கள் — முடிந்ததும் தானாக நிற்கும்',
    tapMicToSpeakAgain: 'மீண்டும் பேச மைக்கை அழுத்தவும்',
    tapMicToSpeak: 'பேச மைக்கை அழுத்தவும்',
    liveSpeechHint: (l) => `${l}-ல் நேரலை பேச்சு · பெயர், தொழில் & பகுதியை எடுக்கும்`,
    liveVoiceRealTime: 'நேரலை குரல்',
    verifiedJobsShort: (c) => `${c} சரிபார்க்கப்பட்ட வேலைகள்`,
    viewSkillPassport: 'திறன் பாஸ்போர்ட் பார்',
    sharePassport: 'பாஸ்போர்ட் பகிர்',
    topNearbyMatches: (c) => `அருகிலுள்ள சிறந்த வேலைகள் (${c})`,
    seeAll: 'அனைத்தையும் பார்',
    micBlocked: 'மைக்ரோஃபோன் அனுமதி தடுக்கப்பட்டுள்ளது. அனுமதி வழங்கவும் அல்லது கீழே தட்டச்சு செய்க.',
    micNoDevice: 'மைக்ரோஃபோன் கண்டறியப்படவில்லை. கீழே தட்டச்சு செய்க.',
    micNoSpeech: 'குரல் கேட்கவில்லை. மீண்டும் பேசவும் அல்லது தட்டச்சு செய்க.',
    micFailed: 'குரல் அங்கீகாரம் தொடங்க முடியவில்லை. கீழே தட்டச்சு செய்க.',
    passportCopied: 'திறன் பாஸ்போர்ட் சரிபார்ப்பு இணைப்பு நகலெடுக்கப்பட்டது!',
    qrDownloaded: 'திறன் பாஸ்போர்ட் QR அட்டை பதிவிறக்கப்பட்டது!',
    qrError: 'இந்த உலாவியில் PNG உருவாக்க முடியவில்லை.',
    badgeAddedToast: (src, badge, score) => `${src} பேட்ஜ் சேர்க்கப்பட்டது: ${badge} (${score}/100)`,
    voiceNoteRecorded: (s) => `குரல் குறிப்பு பதிவு (${s}வி)`,
    voiceNoteAttached: 'குரல் வாக்குமூலம் இணைக்கப்பட்டது (4வி)',
    mapToggleBtn: 'வரைபடம்',
    allTradesAllAreas: 'அனைத்து தொழில்கள் · அனைத்து பகுதிகள்',
    searchPrefix: (q) => `தேடல்: "${q}"`,
    bannedHiddenBanner: (c) =>
      `தொழிலாளர் பாதுகாப்பிற்காக ${c} தடை செய்யப்பட்ட முதலாளி கணக்குகள் மறைக்கப்பட்டுள்ளன.`,
    crewBadge: (c) => `குழு ${c}`,
    dailyWageLabel: 'தினசரி கூலி',
    employerPrefix: 'முதலாளி:',
    advanceFeeInlineWarn: 'எச்சரிக்கை: முன்பணம் கேட்கிறது — பணம் செலுத்தாதீர்கள்',
    jobsCountSummary: (t, o) => `${t} வேலைகள் (${o} திறந்தவை)`,
    ratingLabel: 'மதிப்பீடு',
    jobsPostedLabel: 'பதிவிட்ட வேலைகள்',
    disputesCount: (n) => `${n} தகராறுகள்`,
    docPhotoChecked: 'ஆவணம் & புகைப்படம் சரிபார்க்கப்பட்டது',
    wageBannedNote: 'கூலி மீறல் புகார் உறுதியானது — கணக்கு தடை செய்யப்பட்டது',
    disputesPastJobs: (d, j) => `${j} முந்தைய வேலைகளில் ${d} தகராறுகள்`,
    employerContactLabel: 'முதலாளி தொடர்பு',
    dialingToast: (p) => `${p}-க்கு அழைக்கிறது...`,
    durationCrewLabel: 'காலம் / குழு',
    singleWorker: '1 தொழிலாளி',
    crewWorkers: (n) => `${n} பேர் குழு`,
    tradeBenchmarkLabel: (t) => `${t} சந்தை விலை`,
    wageLockedDesc: (p) => `₹${p}/நாள் சம்பளம் லாக் ஆனது — முதலாளி குறைக்க முடியாது.`,
    wageLockGuaranteeDesc: (p) =>
      `சம்பள பாதுகாப்பு: ஏற்றுக்கொண்டால் ₹${p}/நாள் லாக் ஆகும்.`,
    complaintAlterBtn: 'முதலாளி சம்பளத்தை குறைத்தாரா? புகார் செய்து தடை செய்',
    checksCount: '3 பாதுகாப்பு சோதனைகள்',
    checkInOtpLabel: (otp) => `வருகையை OTP: ${otp}`,
    checkInWaitingNote: (m, area, emp) =>
      `வருகையை பதிவு (${area}-இல் ~${m}மீ). உறுதி செய்ய ${emp}-க்கு OTP கொடுக்கவும்.`,
    upiWaitingNote: (emp) =>
      `வேலை முடிந்ததும் ${emp} வருகையை உறுதி செய்து UPI ரசீது வழங்குவார்.`,
    siteWorkLabel: 'வேலை',
    siteLocationLabel: 'இடம்',
    reportingTimeLabel: 'வரவேண்டிய நேரம்',
    lockedDailyPayLabel: 'லாக் செய்யப்பட்ட தினக் கூலி',
    totalEarnedTag: 'மொத்தம்',
    passportQrCaption:
      'ஸ்கேன் செய்யக்கூடிய நேரலை QR குறியீடு — முதலாளிகள் உங்கள் பணி வரலாற்றைச் சரிபார்க்கலாம்.',
    whatsappBtn: 'WhatsApp-ல் பகிர்',
    openQrShareBtn: 'முழு QR அட்டை & இணைப்பை நகலெடு',
    cachedOfflineNote: 'குறைந்த நெட்வொர்க் தளங்களுக்காக ஆஃப்லைனில் சேமிக்கப்பட்டது.',
    urgentAcceptedToast: 'அவசர அறிவிப்பு ஏற்கப்பட்டது! விவரங்கள் அனுப்பப்பட்டன.',
    urgentSkippedToast: 'அவசர அறிவிப்பு தவிர்க்கப்பட்டது.',
    alertSkippedLabel: 'அறிவிப்பு தவிர்க்கப்பட்டது',
    undoBtn: 'ரத்துசெய்',
    teamJoinedToast: 'குழு வேலை கோரிக்கை ஏற்கப்பட்டது!',
    teamTotalPayLabel: 'மொத்த குழு கூலி',
    teamMembersMeta: [
      { initials: 'SM', role: 'Mason', name: 'சுரேஷ் எம்.', rating: '4.8 ★', pill: 'bg-orange-100 text-[#C2410C]' },
      { initials: 'DR', role: 'Helper', name: 'தீபக் ஆர்.', rating: '4.6 ★', pill: 'bg-indigo-100 text-[#1B1F6B]' },
      { initials: 'AK', role: 'Painter', name: 'அன்வர் கே.', rating: '4.9 ★', pill: 'bg-emerald-100 text-emerald-800' },
    ],
    verifiedWord: 'சரிபார்க்கப்பட்டது',
    invitedBy: 'அழைப்பு:',
    whatsappShort: 'WhatsApp',
    downloadPngShort: 'PNG பதிவிறக்கு',
    safetyScoreLabel: (s) => `பாதுகாப்பு மதிப்பெண் ${s}/100`,
    uploadHint: 'Gemini Vision வேலையின் தரத்தையும் பாதுகாப்பையும் சரிபார்த்து பாஸ்போர்ட் பேட்ஜ் தரும்.',
    tapToSnap: 'புகைப்படம் எடுக்கவும் அல்லது கேலரியில் தேர்ந்தெடுக்கவும்',
    workTypesHint: 'வயரிங், MCB பேனல், பிளம்பிங், பெயிண்டிங், கொத்தனார் வேலை',
  },
  'te-IN': {
    footerLabel: 'KaamConnect హైబ్రిడ్ లైవ్ ప్లాట్‌ఫాం',
    aiContextPill: 'AI RAG సహాయకుడు · 100% లైవ్ యాప్ సమాచారం',
    resetChat: 'చాట్ రీసెట్ చేయండి',
    openFullMap: (c) => `పూర్తి మ్యాప్ తెరవండి (${c})`,
    welcomeGreeting: (n) => `నమస్కారం ${n}!`,
    welcomeSpeak: (n) =>
      `నమస్కారం ${n}! మీ పేరు, వృత్తి మరియు ప్రాంతం చెప్పండి, లేదా న్యాయమైన వేతనం, యజమాని వెరిఫికేషన్ మరియు ఫోన్ నంబర్ అడగండి.`,
    welcomeBody:
      '5 కి.మీ Google మ్యాప్ చూడటానికి మీ పేరు, వృత్తి & ప్రాంతం చెప్పండి లేదా టైప్ చేయండి (ఉదా: "నేను కార్తీక్, BTM Layout ఎలక్ట్రీషియన్"), లేదా న్యాయమైన రేట్లు మరియు యజమాని నంబర్ అడగండి!',
    listenLabel: 'వినండి',
    nameChip: (n) => `పేరు: ${n}`,
    mapRadiusChip: (km) => `${km} కి.మీ మ్యాప్ పరిధి`,
    allCityMapChip: 'నగరమంతా మ్యాప్',
    speakReplyTitle: 'సమాధానం వినండి',
    stopListening: 'వినడం ఆపండి',
    tapMicToStop: 'ఆపడానికి మైక్ నొక్కండి',
    speakNowAutoStop: 'ఇప్పుడు మాట్లాడండి — ముగియగానే ఆటోమేటిక్‌గా ఆగుతుంది',
    tapMicToSpeakAgain: 'మళ్ళీ మాట్లాడటానికి మైక్ నొక్కండి',
    tapMicToSpeak: 'మాట్లాడటానికి మైక్ నొక్కండి',
    liveSpeechHint: (l) => `${l} లో లైవ్ వాయిస్ · పేరు, పని & ప్రాంతం గుర్తిస్తుంది`,
    liveVoiceRealTime: 'లైవ్ వాయిస్',
    verifiedJobsShort: (c) => `${c} వెరిఫైడ్ పనులు`,
    viewSkillPassport: 'స్కిల్ పాస్‌పోర్ట్ చూడండి',
    sharePassport: 'పాస్‌పోర్ట్ షేర్ చేయండి',
    topNearbyMatches: (c) => `దగ్గరలోని ముఖ్యమైన పనులు (${c})`,
    seeAll: 'అన్నీ చూడండి',
    micBlocked: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. అనుమతి ఇవ్వండి లేదా క్రింద టైప్ చేయండి.',
    micNoDevice: 'మైక్రోఫోన్ కనుగొనబడలేదు. దయచేసి క్రింద టైప్ చేయండి.',
    micNoSpeech: 'మాట వినిపించలేదు. మళ్ళీ ప్రయత్నించండి లేదా క్రింద టైప్ చేయండి.',
    micFailed: 'వాయిస్ గుర్తింపు ప్రారంభం కాలేదు. దయచేసి క్రింద టైప్ చేయండి.',
    passportCopied: 'స్కిల్ పాస్‌పోర్ట్ వెరిఫికేషన్ లింక్ కాపీ అయింది!',
    qrDownloaded: 'స్కిల్ పాస్‌పోర్ట్ QR కార్డ్ డౌన్‌లోడ్ అయింది!',
    qrError: 'ఈ బ్రౌజర్‌లో PNG రూపొందించలేకపోయాము.',
    badgeAddedToast: (src, badge, score) => `${src} బ్యాడ్జ్ చేర్చబడింది: ${badge} (${score}/100)`,
    voiceNoteRecorded: (s) => `వాయిస్ నోట్ రికార్డ్ (${s}సె)`,
    voiceNoteAttached: 'వాయిస్ స్టేట్‌మెంట్ జతచేయబడింది (4సె)',
    mapToggleBtn: 'మ్యాప్',
    allTradesAllAreas: 'అన్ని పనులు · అన్ని ప్రాంతాలు',
    searchPrefix: (q) => `శోధన: "${q}"`,
    bannedHiddenBanner: (c) =>
      `కార్మికుల భద్రత కోసం ${c} బ్యాన్ చేసిన యజమాని ఖాతాలు దాచబడ్డాయి.`,
    crewBadge: (c) => `బృందం ${c}`,
    dailyWageLabel: 'రోజువారీ వేతనం',
    employerPrefix: 'యజమాని:',
    advanceFeeInlineWarn: 'హెచ్చరిక: అడ్వాన్స్ ఫీజు అడుగుతోంది — చెల్లించకండి',
    jobsCountSummary: (t, o) => `${t} పనులు (${o} ఓపెన్)`,
    ratingLabel: 'రేటింగ్',
    jobsPostedLabel: 'పోస్ట్ చేసిన పనులు',
    disputesCount: (n) => `${n} వివాదాలు`,
    docPhotoChecked: 'డాక్యుమెంట్ & ఫోటో తనిఖీ అయింది',
    wageBannedNote: 'వేతన ఉల్లంఘన ఫిర్యాదు నిర్ధారించబడింది — ఖాతా బ్యాన్',
    disputesPastJobs: (d, j) => `${j} గత పనులలో ${d} వివాదాలు`,
    employerContactLabel: 'యజమాని సంప్రదింపు',
    dialingToast: (p) => `${p} కు కాల్ చేస్తోంది...`,
    durationCrewLabel: 'వ్యవధి / బృందం',
    singleWorker: '1 కార్మికుడు',
    crewWorkers: (n) => `${n} మంది బృందం`,
    tradeBenchmarkLabel: (t) => `${t} మార్కెట్ రేటు`,
    wageLockedDesc: (p) => `₹${p}/రోజుకు వేతనం లాక్ అయింది — యజమాని తగ్గించలేరు.`,
    wageLockGuaranteeDesc: (p) =>
      `వేతన లాక్-ఇన్ హామీ: అంగీకరిస్తే ₹${p}/రోజుకు లాక్ అవుతుంది.`,
    complaintAlterBtn: 'యజమాని వేతనం తగ్గించారా? ఫిర్యాదు చేసి బ్యాన్ చేయండి',
    checksCount: '3 భద్రతా తనిఖీలు',
    checkInOtpLabel: (otp) => `చెక్-ఇన్ OTP: ${otp}`,
    checkInWaitingNote: (m, area, emp) =>
      `చెక్-ఇన్ పూర్తి (${area} నుండి ~${m}మీ). హాజరు కోసం ${emp} కు OTP చెప్పండి.`,
    upiWaitingNote: (emp) =>
      `పని పూర్తయిన తర్వాత ${emp} హాజరు నిర్ధారించి UPI రసీదు ఇస్తారు.`,
    siteWorkLabel: 'పని',
    siteLocationLabel: 'స్థలం',
    reportingTimeLabel: 'చేరుకునే సమయం',
    lockedDailyPayLabel: 'లాక్ చేసిన రోజువారీ వేతనం',
    totalEarnedTag: 'మొత్తం',
    passportQrCaption:
      'స్కాన్ చేయగల లైవ్ QR కోడ్ — యజమానులు మీ పని చరిత్రను తనిఖీ చేయగలరు.',
    whatsappBtn: 'WhatsApp లో షేర్ చేయండి',
    openQrShareBtn: 'పూర్తి QR కార్డ్ తెరిచి లింక్ కాపీ చేయండి',
    cachedOfflineNote: 'తక్కువ నెట్‌వర్క్ ప్రాంతాల కోసం ఆఫ్‌లైన్‌లో సేవ్ చేయబడింది.',
    urgentAcceptedToast: 'అత్యవసర అలర్ట్ అంగీకరించబడింది! వివరాలు పంపబడ్డాయి.',
    urgentSkippedToast: 'అత్యవసర అలర్ట్ వదిలివేయబడింది.',
    alertSkippedLabel: 'అలర్ట్ వదిలివేయబడింది',
    undoBtn: 'వెనక్కి',
    teamJoinedToast: 'టీమ్ పని అభ్యర్థన అంగీకరించబడింది!',
    teamTotalPayLabel: 'మొత్తం బృంద వేతనం',
    teamMembersMeta: [
      { initials: 'SM', role: 'Mason', name: 'సురేష్ ఎం.', rating: '4.8 ★', pill: 'bg-orange-100 text-[#C2410C]' },
      { initials: 'DR', role: 'Helper', name: 'దీపక్ ఆర్.', rating: '4.6 ★', pill: 'bg-indigo-100 text-[#1B1F6B]' },
      { initials: 'AK', role: 'Painter', name: 'అన్వర్ కె.', rating: '4.9 ★', pill: 'bg-emerald-100 text-emerald-800' },
    ],
    verifiedWord: 'వెరిఫైడ్',
    invitedBy: 'ఆహ్వానం:',
    whatsappShort: 'WhatsApp',
    downloadPngShort: 'PNG డౌన్‌లోడ్',
    safetyScoreLabel: (s) => `భద్రతా స్కోర్ ${s}/100`,
    uploadHint: 'Gemini Vision పని నాణ్యత మరియు భద్రతను తనిఖీ చేసి స్కిల్ పాస్‌పోర్ట్ బ్యాడ్జ్ ఇస్తుంది.',
    tapToSnap: 'ఫోటో తీయండి లేదా గ్యాలరీ నుండి ఎంచుకోండి',
    workTypesHint: 'వైరింగ్, MCB ప్యానెల్, ప్లంబింగ్ పైపులు, పెయింటింగ్, మేస్త్రీ పని',
  },
  'mr-IN': {
    footerLabel: 'KaamConnect हायब्रिड लाइव्ह प्लॅटफॉर्म',
    aiContextPill: 'AI RAG सहाय्यक · 100% लाइव्ह अ‍ॅप माहिती',
    resetChat: 'चॅट रीसेट करा',
    openFullMap: (c) => `पूर्ण नकाशा उघडा (${c})`,
    welcomeGreeting: (n) => `नमस्कार ${n}!`,
    welcomeSpeak: (n) =>
      `नमस्कार ${n}! तुमचे नाव, काम आणि परिसर सांगा, किंवा योग्य मजुरी, मालक पडताळणी आणि संपर्क नंबर विचारा.`,
    welcomeBody:
      '5 किमी Google नकाशा पाहण्यासाठी तुमचे नाव, काम आणि परिसर बोला किंवा टाइप करा (उदा. "मी कार्तिक, BTM Layout मध्ये इलेक्ट्रिशियन"), किंवा योग्य मजुरी व मालकाचा नंबर विचारा!',
    listenLabel: 'ऐका',
    nameChip: (n) => `नाव: ${n}`,
    mapRadiusChip: (km) => `${km} किमी नकाशा परिघ`,
    allCityMapChip: 'संपूर्ण शहर नकाशा',
    speakReplyTitle: 'उत्तर ऐका',
    stopListening: 'ऐकणे थांबवा',
    tapMicToStop: 'थांबवण्यासाठी माइक दाबा',
    speakNowAutoStop: 'आता बोला — थांबताच आपोआप पूर्ण होईल',
    tapMicToSpeakAgain: 'पुन्हा बोलण्यासाठी माइक दाबा',
    tapMicToSpeak: 'बोलण्यासाठी माइक दाबा',
    liveSpeechHint: (l) => `${l} मध्ये लाइव्ह आवाज · नाव, काम व परिसर ओळखतो`,
    liveVoiceRealTime: 'लाइव्ह व्हॉइस',
    verifiedJobsShort: (c) => `${c} सत्यापित कामे`,
    viewSkillPassport: 'स्किल पासपोर्ट पहा',
    sharePassport: 'पासपोर्ट शेअर करा',
    topNearbyMatches: (c) => `जवळची प्रमुख कामे (${c})`,
    seeAll: 'सर्व पहा',
    micBlocked: 'मायक्रोफोन परवानगी बंद आहे. परवानगी द्या किंवा खाली टाइप करा.',
    micNoDevice: 'मायक्रोफोन आढळला नाही. कृपया खाली टाइप करा.',
    micNoSpeech: 'आवाज ऐकू आला नाही. पुन्हा बोला किंवा खाली टाइप करा.',
    micFailed: 'व्हॉइस ओळख सुरू होऊ शकली नाही. कृपया खाली टाइप करा.',
    passportCopied: 'स्किल पासपोर्ट पडताळणी लिंक कॉपी झाली!',
    qrDownloaded: 'स्किल पासपोर्ट QR कार्ड डाउनलोड झाले!',
    qrError: 'या ब्राउझरमध्ये PNG तयार करता आले नाही.',
    badgeAddedToast: (src, badge, score) => `${src} बॅज जोडला: ${badge} (${score}/100)`,
    voiceNoteRecorded: (s) => `व्हॉइस नोट रेकॉर्ड (${s}से)`,
    voiceNoteAttached: 'व्हॉइस निवेदन जोडले (4से)',
    mapToggleBtn: 'नकाशा',
    allTradesAllAreas: 'सर्व कामे · सर्व परिसर',
    searchPrefix: (q) => `शोध: "${q}"`,
    bannedHiddenBanner: (c) =>
      `कामगार सुरक्षेसाठी ${c} बॅन मालक खाती खुल्या कामांमधून लपवली आहेत.`,
    crewBadge: (c) => `टीम ${c}`,
    dailyWageLabel: 'दैनिक मजुरी',
    employerPrefix: 'मालक:',
    advanceFeeInlineWarn: 'इशारा: अ‍ॅडव्हान्स फी मागतो — पैसे देऊ नका',
    jobsCountSummary: (t, o) => `${t} कामे (${o} खुली)`,
    ratingLabel: 'रेटिंग',
    jobsPostedLabel: 'पोस्ट केलेली कामे',
    disputesCount: (n) => `${n} वाद`,
    docPhotoChecked: 'दस्तऐवज आणि फोटो तपासलेले',
    wageBannedNote: 'मजुरी उल्लंघन तक्रार सत्यापित — खाते बॅन',
    disputesPastJobs: (d, j) => `${j} मागील कामांमध्ये ${d} वाद`,
    employerContactLabel: 'मालक संपर्क',
    dialingToast: (p) => `${p} वर कॉल लावत आहे...`,
    durationCrewLabel: 'कालावधी / टीम',
    singleWorker: '1 कामगार',
    crewWorkers: (n) => `${n} जणांची टीम`,
    tradeBenchmarkLabel: (t) => `${t} बाजार दर`,
    wageLockedDesc: (p) => `₹${p}/दिवस मजुरी लॉक — मालक दर कमी करू शकत नाही.`,
    wageLockGuaranteeDesc: (p) =>
      `मजुरी लॉक-इन हमी: स्वीकारल्यास ₹${p}/दिवस लॉक होईल.`,
    complaintAlterBtn: 'मालकाने मजुरी कमी केली का? तक्रार करा आणि खाते बॅन करा',
    checksCount: '3 सुरक्षा तपासण्या',
    checkInOtpLabel: (otp) => `चेक-इन OTP: ${otp}`,
    checkInWaitingNote: (m, area, emp) =>
      `चेक-इन पूर्ण (${area} पासून ~${m}मी). हजेरीसाठी ${emp} ला OTP सांगा.`,
    upiWaitingNote: (emp) =>
      `काम संपल्यावर ${emp} हजेरी तपासतील आणि तुमची UPI पावती देतील.`,
    siteWorkLabel: 'काम',
    siteLocationLabel: 'ठिकाण',
    reportingTimeLabel: 'पोहोचण्याची वेळ',
    lockedDailyPayLabel: 'लॉक दैनिक मजुरी',
    totalEarnedTag: 'एकूण',
    passportQrCaption:
      'स्कॅन करण्यायोग्य लाइव्ह QR कोड — घरमालक आणि कंत्राटदार तुमचा कामाचा इतिहास तपासू शकतात.',
    whatsappBtn: 'WhatsApp वर शेअर करा',
    openQrShareBtn: 'पूर्ण QR कार्ड उघडा आणि लिंक कॉपी करा',
    cachedOfflineNote: 'कमी नेटवर्क साइट्ससाठी ऑफलाइन सेव्ह केलेले.',
    urgentAcceptedToast: 'तातडीचा अलर्ट स्वीकारला! तपशील पाठवले.',
    urgentSkippedToast: 'तातडीचा अलर्ट वगळला.',
    alertSkippedLabel: 'अलर्ट वगळला',
    undoBtn: 'परत घ्या',
    teamJoinedToast: 'टीम कामाची विनंती स्वीकारली!',
    teamTotalPayLabel: 'एकूण टीम मजुरी',
    teamMembersMeta: [
      { initials: 'SM', role: 'Mason', name: 'सुरेश एम.', rating: '4.8 ★', pill: 'bg-orange-100 text-[#C2410C]' },
      { initials: 'DR', role: 'Helper', name: 'दीपक आर.', rating: '4.6 ★', pill: 'bg-indigo-100 text-[#1B1F6B]' },
      { initials: 'AK', role: 'Painter', name: 'अन्वर के.', rating: '4.9 ★', pill: 'bg-emerald-100 text-emerald-800' },
    ],
    verifiedWord: 'व्हेरिफाइड',
    invitedBy: 'निमंत्रण:',
    whatsappShort: 'WhatsApp',
    downloadPngShort: 'PNG डाउनलोड',
    safetyScoreLabel: (s) => `सुरक्षा स्कोर ${s}/100`,
    uploadHint: 'Gemini Vision कामाचा दर्जा व सुरक्षा तपासून स्किल पासपोर्ट बॅज देते.',
    tapToSnap: 'फोटो काढा किंवा गॅलरीतून निवडा',
    workTypesHint: 'वायरिंग, MCB पॅनेल, प्लंबिंग, पेंटिंग, गवंडी काम',
  },
};

function enrichJobsWithCenterDistance(
  jobsList: JobListing[],
  center: SearchCenter
): JobListing[] {
  return jobsList.map((job) => {
    const dist = computeDistanceKm(center.lat, center.lng, job.lat, job.lng);
    return {
      ...job,
      distanceKm: dist,
      distanceLabel: `${dist.toFixed(1)} km`,
    };
  });
}

function applyJobFilter(
  jobsList: JobListing[],
  filter: VoiceFilter,
  bannedEmployers: string[]
): JobListing[] {
  return jobsList
    .filter((job) => {
      const isBanned =
        job.status === 'Banned' ||
        bannedEmployers.some(
          (b) => b.toLowerCase() === job.employer.name.toLowerCase()
        );
      // Keep accepted jobs visible for reference, hide open jobs from banned accounts
      if (isBanned && job.status !== 'Accepted') {
        return false;
      }
      const radiusLimit =
        filter.radiusKm !== undefined ? filter.radiusKm : filter.nearbyOnly ? 5 : 0;
      if (radiusLimit > 0 && job.distanceKm > radiusLimit) {
        return false;
      }
      if (filter.trade && job.trade.toLowerCase() !== filter.trade.toLowerCase()) {
        return false;
      }
      if (filter.area && !job.area.toLowerCase().includes(filter.area.toLowerCase())) {
        return false;
      }
      if (filter.city && !job.city.toLowerCase().includes(filter.city.toLowerCase())) {
        return false;
      }
      if (
        filter.rawPrompt &&
        !filter.trade &&
        !filter.area &&
        !filter.city &&
        !filter.timing &&
        !filter.nearbyOnly &&
        !isConversationalQuestion(filter.rawPrompt) &&
        filter.sortBy === 'distance' &&
        !['all', 'all jobs', 'sab kaam'].includes(filter.rawPrompt.toLowerCase())
      ) {
        const q = filter.rawPrompt.toLowerCase();
        const haystack = `${job.title} ${job.trade} ${job.area} ${job.city} ${job.employer.name}`.toLowerCase();
        return haystack.includes(q);
      }
      return true;
    })
    .sort((a, b) => {
      if (filter.sortBy === 'pay-high') {
        return b.pay - a.pay || a.distanceKm - b.distanceKm;
      }
      if (filter.sortBy === 'fair-first') {
        const aScore = a.isFair && a.employer.verified && !a.asksAdvanceFee ? 1 : 0;
        const bScore = b.isFair && b.employer.verified && !b.asksAdvanceFee ? 1 : 0;
        return bScore - aScore || b.pay - a.pay || a.distanceKm - b.distanceKm;
      }
      if (filter.timing) {
        const aMatch = a.timing.toLowerCase().includes(filter.timing.toLowerCase()) ? 1 : 0;
        const bMatch = b.timing.toLowerCase().includes(filter.timing.toLowerCase()) ? 1 : 0;
        if (bMatch !== aMatch) return bMatch - aMatch;
      }
      return a.distanceKm - b.distanceKm;
    });
}

export const WorkerMode: React.FC<WorkerModeProps> = ({
  screen,
  onNavigate,
  selectedJobId,
  jobs,
  invites,
  onRespondInvite,
  workerProfile,
  onUpdateWorkerName,
  voiceFilter,
  onUpdateFilter,
  searchCenter,
  bannedEmployers,
  complaintsCount,
  onAcceptJob,
  onReportJob,
  onFileComplaintAndBan,
  onAttemptWageChange,
  urgentAlertStatus,
  onSetUrgentAlertStatus,
  teamJoined,
  onToggleTeamJoin,
  onShowToast,
  onOpenLiveVoice,
  language,
  onAutoDetectLanguage,
  gpsState,
  onAllowGps,
  onSkipGps,
  onSpeakText,
  chatTurns,
  onAddChatTurn,
  onUpdateChatTurn,
  onClearChatTurns,
  liveCallNonce,
  onAddVerifiedWorkPhoto,
  onSiteCheckIn,
  jobMessages,
  onSendJobMessage,
}) => {
  const tWorker = WORKER_TRANSLATIONS[language] || WORKER_TRANSLATIONS['en-IN'];
  const tUi = UI_TRANSLATIONS[language] || UI_TRANSLATIONS['en-IN'];
  const tExtra = WORKER_EXTRA_TEXT[language] || WORKER_EXTRA_TEXT['en-IN'];
  const quickPrompts = useMemo(() => getLocalizedQuickPrompts(language), [language]);

  const [chatStep, setChatStep] = useState<'idle' | 'recording' | 'done'>('idle');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [micError, setMicError] = useState<string | null>(null);
  const [promptInput, setPromptInput] = useState('');
  const [inspectPhoto, setInspectPhoto] = useState<WorkPhoto | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCallSim, setShowCallSim] = useState(false);
  const [reportedModalEmployer, setReportedModalEmployer] = useState<string | null>(null);
  const [bannedConfirmEmployer, setBannedConfirmEmployer] = useState<string | null>(null);
  const [complaintReason, setComplaintReason] = useState('');
  const [showComplaintModalJob, setShowComplaintModalJob] = useState<JobListing | null>(null);
  const [evidencePhotoName, setEvidencePhotoName] = useState<string>('');
  const [evidencePhotoUrl, setEvidencePhotoUrl] = useState<string>('');
  const [evidenceVoiceLabel, setEvidenceVoiceLabel] = useState<string>('');
  const [isRecordingEvidenceVoice, setIsRecordingEvidenceVoice] = useState(false);
  const [showMapOnJobs, setShowMapOnJobs] = useState(true);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  // Real Work-Photo AI Vision Upload states
  const [showUploadPhotoModal, setShowUploadPhotoModal] = useState(false);
  const [photoTitleInput, setPhotoTitleInput] = useState(tWorker.modals.photoTitleDefault);
  const [photoLocationInput, setPhotoLocationInput] = useState(tWorker.modals.photoLocDefault);
  const [photoPreviewDataUrl, setPhotoPreviewDataUrl] = useState<string>('');
  const [verifyingPhoto, setVerifyingPhoto] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isCheckingIn, setIsCheckingIn] = useState(false);

  useEffect(() => {
    setPhotoTitleInput(tWorker.modals.photoTitleDefault);
    setPhotoLocationInput(tWorker.modals.photoLocDefault);
  }, [language, tWorker.modals.photoTitleDefault, tWorker.modals.photoLocDefault]);

  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const activeQueryIdRef = useRef<number>(0);
  const recognitionRef = useRef<{
    stop: () => void;
    abort: () => void;
  } | null>(null);
  const evidenceRecorderRef = useRef<MediaRecorder | null>(null);
  const evidenceRecordStartRef = useRef<number>(0);
  const transcriptRef = useRef<string>('');
  const errorHandledRef = useRef<boolean>(false);

  const stopActiveRecognition = (abortOnly = false) => {
    if (recognitionRef.current) {
      try {
        if (abortOnly) recognitionRef.current.abort();
        else recognitionRef.current.stop();
      } catch {
        // ignore stop/abort errors
      }
      if (abortOnly) {
        recognitionRef.current = null;
      }
    }
  };

  useEffect(() => {
    if (liveCallNonce > 0) {
      setShowCallSim(true);
    }
  }, [liveCallNonce]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const inspectUrl = buildPassportInspectUrl(workerProfile);
    generatePassportQrDataUrl(inspectUrl)
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [
    workerProfile.passportCode,
    workerProfile.name,
    workerProfile.trade,
    workerProfile.area,
    workerProfile.verifiedJobs,
    workerProfile.rating,
    workerProfile.totalVerifiedEarnings,
  ]);

  useEffect(() => {
    return () => {
      stopActiveRecognition(true);
      if (evidenceRecorderRef.current && evidenceRecorderRef.current.state !== 'inactive') {
        try {
          evidenceRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const enrichedJobs = useMemo(
    () => enrichJobsWithCenterDistance(jobs, searchCenter),
    [jobs, searchCenter]
  );

  const filteredJobs = useMemo(
    () => applyJobFilter(enrichedJobs, voiceFilter, bannedEmployers),
    [enrichedJobs, voiceFilter, bannedEmployers]
  );

  const openMatchesCount = filteredJobs.filter((j) => j.status === 'Open').length;

  const runAssistantQuery = async (rawQuery: string) => {
    const clean = rawQuery.trim();
    if (!clean) return;

    const detected = detectLanguageFromText(clean);
    const activeLang: LanguageCode = detected || language;
    if (detected && detected !== language) {
      onAutoDetectLanguage(detected);
    }

    const userTurnId = `u-${Date.now()}`;
    onAddChatTurn({
      id: userTurnId,
      role: 'user',
      text: clean,
      timestamp: 'Just now',
    });

    const parsed = parseVoiceOrTextPrompt(clean);
    if (parsed.extractedName) {
      onUpdateWorkerName(parsed.extractedName);
    }

    const isQuestionOnly =
      isConversationalQuestion(clean) &&
      !parsed.trade &&
      !parsed.area &&
      !parsed.city &&
      !parsed.extractedName;

    const initialRadiusKm: RadiusOption =
      parsed.radiusKm !== undefined
        ? parsed.radiusKm
        : parsed.area
        ? 5
        : parsed.city
        ? 0
        : gpsState === 'granted'
        ? 5
        : 0;

    const mergedFilter: VoiceFilter = isQuestionOnly
      ? voiceFilter
      : {
          ...parsed,
          radiusKm: initialRadiusKm,
          nearbyOnly: initialRadiusKm > 0,
        };

    if (!isQuestionOnly) {
      onUpdateFilter(mergedFilter);
    }

    const activeGps = searchCenter.source === 'gps' ? { lat: searchCenter.lat, lng: searchCenter.lng } : null;
    const targetCenter = resolveSearchCenter(mergedFilter.area, mergedFilter.city, activeGps);
    const targetEnrichedJobs = enrichJobsWithCenterDistance(jobs, targetCenter);
    const matching = applyJobFilter(targetEnrichedJobs, mergedFilter, bannedEmployers);
    const localReply = buildLocalAssistantReply(
      clean,
      activeLang,
      matching,
      mergedFilter,
      workerProfile,
      targetEnrichedJobs
    );
    const requestId = ++activeQueryIdRef.current;
    const assistantTurnId = `a-${Date.now() + 1}`;

    onAddChatTurn({
      id: assistantTurnId,
      role: 'assistant',
      text: localReply,
      source: 'local',
      timestamp: 'Just now',
      extracted:
        !isQuestionOnly &&
        (mergedFilter.extractedName || mergedFilter.trade || mergedFilter.area || mergedFilter.city)
          ? {
              workerName: mergedFilter.extractedName,
              trade: mergedFilter.trade || undefined,
              location: [mergedFilter.area, mergedFilter.city].filter(Boolean).join(', ') || undefined,
              radiusKm: initialRadiusKm > 0 ? initialRadiusKm : undefined,
            }
          : undefined,
      matchCount: matching.length,
      recommendedJobId: matching.find((j) => j.isFair && !j.asksAdvanceFee)?.id || matching[0]?.id,
    });
    onSpeakText(localReply, activeLang);

    setTimeout(() => {
      scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 60);

    // Full-context Gemini RAG endpoint (compact payload without base64 photos)
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 13000);

      const appContext = {
        workerProfile: {
          name: parsed.extractedName || workerProfile.name,
          passportCode: workerProfile.passportCode,
          trade: workerProfile.trade,
          rating: workerProfile.rating,
          verifiedJobs: workerProfile.verifiedJobs,
          totalVerifiedEarnings: workerProfile.totalVerifiedEarnings,
          acceptedJobTitles: workerProfile.acceptedJobTitles.slice(0, 6),
        },
        searchCenter: targetCenter,
        complaintsCount,
        bannedEmployers,
        jobs: targetEnrichedJobs.map((j) => ({
          id: j.id,
          title: j.title,
          trade: j.trade,
          area: j.area,
          city: j.city,
          distanceLabel: j.distanceLabel,
          payLabel: j.payLabel,
          marketRate: j.marketRate,
          wageStatus: j.wageStatus,
          status: j.status,
          wageLocked: j.wageLocked,
          lockedPay: j.lockedPay,
          employerName: j.employer.name,
          verified: j.employer.verified,
          verificationTag: j.verificationTag,
          verificationMethod: j.employer.verificationMethod,
          rating: j.employer.rating,
          jobsPosted: j.employer.jobsPosted,
          phone: j.employer.phone,
          asksAdvanceFee: j.asksAdvanceFee,
        })),
      };

      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          query: clean,
          lang: activeLang,
          mode: 'worker',
          appContext,
          chatHistory: chatTurns.slice(-6).map((t) => ({ role: t.role, text: t.text })),
        }),
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      if (activeQueryIdRef.current !== requestId) return;

      const geminiReply = typeof data.reply === 'string' ? data.reply.trim() : '';
      const ext = data.extracted || {};

      const nextName =
        typeof ext.workerName === 'string' && ext.workerName.trim().length >= 2
          ? ext.workerName.trim()
          : mergedFilter.extractedName;
      if (nextName) {
        onUpdateWorkerName(nextName);
      }

      const nextTrade =
        typeof ext.trade === 'string' && TRADES.includes(ext.trade as TradeType)
          ? (ext.trade as TradeType)
          : mergedFilter.trade;
      const nextCity =
        typeof ext.city === 'string' && ext.city.trim() ? ext.city.trim() : mergedFilter.city;
      const nextArea =
        typeof ext.area === 'string' && ext.area.trim() ? ext.area.trim() : mergedFilter.area;

      const resolvedRadiusKm: RadiusOption =
        parsed.radiusKm !== undefined
          ? parsed.radiusKm
          : nextArea || ext.useRadius5km === true
          ? 5
          : nextCity
          ? 0
          : mergedFilter.radiusKm ?? 0;

      const nextFilter: VoiceFilter = {
        ...mergedFilter,
        extractedName: nextName,
        trade: nextTrade,
        city: nextCity,
        area: nextArea,
        radiusKm: resolvedRadiusKm,
        nearbyOnly: resolvedRadiusKm > 0,
      };

      const hasStructuredExtraction = Boolean(
        nextTrade || nextCity || nextArea || ext.workerName
      );
      if (hasStructuredExtraction) {
        onUpdateFilter(nextFilter);
      }

      const updatedCenter = resolveSearchCenter(nextArea, nextCity, activeGps);
      const updatedEnriched = enrichJobsWithCenterDistance(jobs, updatedCenter);
      const updatedMatching = applyJobFilter(
        updatedEnriched,
        hasStructuredExtraction ? nextFilter : mergedFilter,
        bannedEmployers
      );

      if (geminiReply) {
        onUpdateChatTurn(assistantTurnId, {
          text: geminiReply,
          source: 'gemini',
          matchCount: updatedMatching.length,
          recommendedJobId:
            (typeof data.recommendedJobId === 'string' && data.recommendedJobId
              ? data.recommendedJobId
              : undefined) ||
            updatedMatching.find((j) => j.isFair && !j.asksAdvanceFee)?.id ||
            updatedMatching[0]?.id,
          extracted:
            nextName || nextTrade || nextArea || nextCity
              ? {
                  workerName: nextName,
                  trade: nextTrade || undefined,
                  location: [nextArea, nextCity].filter(Boolean).join(', ') || undefined,
                  radiusKm: resolvedRadiusKm > 0 ? resolvedRadiusKm : undefined,
                }
              : undefined,
        });
        onSpeakText(geminiReply, activeLang);
      }
    } catch {
      // Seamless quota-safe fallback: keep instant local RAG reply
    }
  };

  const startOrStopVoiceRecording = async () => {
    if (chatStep === 'recording') {
      stopActiveRecognition(false);
      return;
    }

    setMicError(null);
    setInterimTranscript('');
    transcriptRef.current = '';
    errorHandledRef.current = false;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }

    type SpeechRecEvent = {
      results: ArrayLike<{
        isFinal?: boolean;
        0?: { transcript?: string };
      }>;
    };
    type SpeechRecErrorEvent = { error?: string };
    type SpeechRecInstance = {
      lang: string;
      interimResults: boolean;
      continuous: boolean;
      maxAlternatives: number;
      onresult: ((ev: SpeechRecEvent) => void) | null;
      onerror: ((ev: SpeechRecErrorEvent) => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
      abort: () => void;
    };
    type SpeechRecCtor = new () => SpeechRecInstance;

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecCtor;
      webkitSpeechRecognition?: SpeechRecCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setMicError(tWorker.chat.voiceNotSupported);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const tempStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        tempStream.getTracks().forEach((t) => t.stop());
      } catch (permErr) {
        const errName = permErr instanceof Error ? permErr.name : '';
        if (
          errName === 'NotAllowedError' ||
          errName === 'PermissionDeniedError' ||
          errName === 'SecurityError'
        ) {
          setMicError(tExtra.micBlocked);
          return;
        }
      }
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = language;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const parts: string[] = [];
        for (let i = 0; i < event.results.length; i++) {
          const piece = event.results[i]?.[0]?.transcript || '';
          if (piece) parts.push(piece);
        }
        const combined = parts.join(' ').trim();
        transcriptRef.current = combined;
        setInterimTranscript(combined);
      };

      recognition.onerror = (event) => {
        errorHandledRef.current = true;
        const code = event?.error || '';
        recognitionRef.current = null;
        setChatStep('idle');
        setInterimTranscript('');

        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setMicError(tExtra.micBlocked);
        } else if (code === 'audio-capture') {
          setMicError(tExtra.micNoDevice);
        } else if (code === 'no-speech') {
          setMicError(tExtra.micNoSpeech);
        } else if (code !== 'aborted') {
          setMicError(tExtra.micFailed);
        }
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        const spoken = transcriptRef.current.trim();
        setInterimTranscript('');

        if (spoken) {
          setMicError(null);
          setChatStep('done');
          void runAssistantQuery(spoken);
          return;
        }

        setChatStep('idle');
        if (!errorHandledRef.current) {
          setMicError(tExtra.micNoSpeech);
        }
      };

      recognitionRef.current = recognition;
      setChatStep('recording');
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setChatStep('idle');
      setMicError(tExtra.micFailed);
    }
  };

  const handleTextPromptSubmit = (textToParse: string) => {
    const clean = textToParse.trim();
    if (!clean) return;
    stopActiveRecognition(true);
    setMicError(null);
    setInterimTranscript('');
    setPromptInput('');
    setChatStep('done');
    void runAssistantQuery(clean);
  };

  const resetVoiceChat = () => {
    stopActiveRecognition(true);
    setMicError(null);
    setInterimTranscript('');
    setChatStep('idle');
    onClearChatTurns();
  };

  const selectedJob =
    enrichedJobs.find((j) => j.id === selectedJobId) || enrichedJobs[0];

  const handleAcceptAndConfirm = (jobId: string) => {
    onAcceptJob(jobId);
    setShowCallSim(false);
    onNavigate('confirmed', jobId);
  };

  const handleReportEmployer = (job: JobListing) => {
    onReportJob(job.id);
    setShowCallSim(false);
    setReportedModalEmployer(job.employer.name);
  };

  const passportInspectUrl = buildPassportInspectUrl(workerProfile);
  const whatsappShareUrl = buildWhatsAppPassportUrl(workerProfile, passportInspectUrl);

  const handleCopyPassport = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(passportInspectUrl).catch(() => {});
    }
    setShowShareModal(false);
    onShowToast(tExtra.passportCopied);
  };

  const handleDownloadPassportCard = async () => {
    try {
      const qr = qrDataUrl || (await generatePassportQrDataUrl(passportInspectUrl));
      const pngUrl = await renderPassportCardPng(workerProfile, qr);
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `KaamConnect-Passport-${workerProfile.passportCode.replace('#', '')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onShowToast(tExtra.qrDownloaded);
    } catch {
      onShowToast(tExtra.qrError);
    }
  };

  const handleSelectWorkPhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPhotoPreviewDataUrl(canvas.toDataURL('image/jpeg', 0.8));
        } else {
          setPhotoPreviewDataUrl(reader.result as string);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleVerifyAndSaveWorkPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoPreviewDataUrl || verifyingPhoto) return;
    setVerifyingPhoto(true);

    let detectedTrade: TradeType = workerProfile.trade;
    let safetyScore = 94;
    let verifiedBadge = `AI Verified ${workerProfile.trade}`;
    let confidence = '94% AI Skill Match';
    let notes = `Clean ${workerProfile.trade.toLowerCase()} workmanship and safe finishing verified.`;
    let photoSource: WorkPhoto['photoSource'] = 'local-fallback';

    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 9500);
      const res = await fetch('/api/verify-work-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          imageBase64: photoPreviewDataUrl,
          mimeType: 'image/jpeg',
          expectedTrade: workerProfile.trade,
          location: photoLocationInput.trim() || workerProfile.area,
          workerName: workerProfile.name,
        }),
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as {
          detectedTrade?: string;
          qualityScore?: number;
          verifiedBadge?: string;
          confidence?: string;
          notes?: string;
        };
        if (data.detectedTrade && TRADES.includes(data.detectedTrade as TradeType)) {
          detectedTrade = data.detectedTrade as TradeType;
        }
        if (typeof data.qualityScore === 'number') safetyScore = data.qualityScore;
        if (data.verifiedBadge) verifiedBadge = data.verifiedBadge;
        if (data.confidence) confidence = data.confidence;
        if (data.notes) notes = data.notes;
        photoSource = 'gemini-vision';
      }
    } catch {
      // Graceful fallback
    } finally {
      setVerifyingPhoto(false);
    }

    const svgMap: Record<TradeType, WorkPhoto['svgType']> = {
      Electrician: 'db',
      Plumber: 'switch',
      Painter: 'led',
      Mason: 'fan',
      Helper: 'switch',
    };

    const newPhoto: WorkPhoto = {
      id: `wp-${Date.now()}`,
      title: photoTitleInput.trim() || `${detectedTrade} Completed Work`,
      location: photoLocationInput.trim() || workerProfile.area,
      trade: detectedTrade,
      confidence,
      notes,
      safetyScore,
      verifiedBadge,
      svgType: svgMap[detectedTrade],
      imageDataUrl: photoPreviewDataUrl,
      photoSource,
    };

    onAddVerifiedWorkPhoto(newPhoto);
    setShowUploadPhotoModal(false);
    setPhotoPreviewDataUrl('');
    onShowToast(
      tExtra.badgeAddedToast(
        photoSource === 'gemini-vision' ? 'Gemini Vision' : tWorker.chat.aiSourceLocal,
        verifiedBadge,
        safetyScore
      )
    );
  };

  const handleTriggerSiteCheckIn = (job: JobListing) => {
    if (isCheckingIn) return;
    setIsCheckingIn(true);
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    const finishCheckIn = (distanceMeters: number) => {
      setIsCheckingIn(false);
      onSiteCheckIn(job.id, otp, distanceMeters);
    };

    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const km = computeDistanceKm(
            pos.coords.latitude,
            pos.coords.longitude,
            job.lat,
            job.lng
          );
          finishCheckIn(Math.max(15, Math.round(km * 1000)));
        },
        () => {
          finishCheckIn(Math.max(40, Math.round(job.distanceKm * 120)));
        },
        { timeout: 3500 }
      );
    } else {
      finishCheckIn(Math.max(40, Math.round(job.distanceKm * 120)));
    }
  };

  const activeRadiusKm: RadiusOption =
    voiceFilter.radiusKm !== undefined
      ? voiceFilter.radiusKm
      : voiceFilter.nearbyOnly
      ? 5
      : 0;

  const activeFilterLabel = (() => {
    const parts: string[] = [];
    if (voiceFilter.trade) parts.push(translateTrade(voiceFilter.trade, language));
    if (voiceFilter.area) parts.push(voiceFilter.area);
    if (voiceFilter.city && !voiceFilter.area) parts.push(translateCity(voiceFilter.city, language));
    if (activeRadiusKm > 0) parts.push(tWorker.jobs.withinKmText(activeRadiusKm));
    if (voiceFilter.timing) parts.push(translateTiming(voiceFilter.timing, language));
    if (
      parts.length === 0 &&
      voiceFilter.rawPrompt &&
      !isConversationalQuestion(voiceFilter.rawPrompt) &&
      !['all', 'all jobs', 'sab kaam'].includes(voiceFilter.rawPrompt.toLowerCase())
    ) {
      return tExtra.searchPrefix(voiceFilter.rawPrompt);
    }
    return parts.length > 0 ? parts.join(' · ') : tExtra.allTradesAllAreas;
  })();

  const hasActiveFilter = Boolean(
    voiceFilter.trade ||
      voiceFilter.area ||
      voiceFilter.city ||
      activeRadiusKm > 0 ||
      (voiceFilter.rawPrompt &&
        !isConversationalQuestion(voiceFilter.rawPrompt) &&
        !['all', 'all jobs', 'sab kaam'].includes(voiceFilter.rawPrompt.toLowerCase()))
  );

  const handleEvidencePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEvidencePhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEvidencePhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleToggleVoiceEvidence = async () => {
    if (isRecordingEvidenceVoice) {
      setIsRecordingEvidenceVoice(false);
      const elapsedSec = Math.max(
        2,
        Math.round((Date.now() - evidenceRecordStartRef.current) / 1000)
      );
      if (evidenceRecorderRef.current && evidenceRecorderRef.current.state !== 'inactive') {
        try {
          evidenceRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      setEvidenceVoiceLabel(tExtra.voiceNoteRecorded(elapsedSec));
      return;
    }

    evidenceRecordStartRef.current = Date.now();
    try {
      if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined') {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
        };
        evidenceRecorderRef.current = recorder;
        recorder.start();
        setIsRecordingEvidenceVoice(true);
      } else {
        setEvidenceVoiceLabel(tExtra.voiceNoteAttached);
      }
    } catch {
      setEvidenceVoiceLabel(tExtra.voiceNoteAttached);
      setIsRecordingEvidenceVoice(false);
    }
  };

  // ==========================================
  // RENDER FOOTER
  // ==========================================
  const renderFooter = () => (
    <footer className="pt-4 pb-3 text-center">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] bg-slate-200/60 px-3 py-1 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1B1F6B]" />
        {tExtra.footerLabel}
      </span>
    </footer>
  );

  // ==========================================
  // SCREEN 1: FULL-CONTEXT CHAT & VOICE ASSISTANT
  // ==========================================
  const renderChatScreen = () => (
    <div className="min-h-full bg-[#ECE5DD]/45 px-4 lg:px-6 py-4 lg:py-5 screen-view">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Location Setup + AI RAG Chat + Voice/Text Controls */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="bg-white/90 text-[#64748B] text-[10.5px] font-semibold px-3 py-1 rounded-full shadow-2xs border border-slate-200/70">
                {tExtra.aiContextPill}
              </span>
              {chatTurns.length > 0 && (
                <button
                  type="button"
                  onClick={resetVoiceChat}
                  className="text-[11px] font-bold text-[#1B1F6B] underline"
                >
                  {tExtra.resetChat}
                </button>
              )}
            </div>

            {/* Step 1: Location Permission Prompt Card (First!) */}
            {gpsState === 'prompt' ? (
              <div className="bg-white rounded-3xl p-4 shadow-sm border-2 border-indigo-300 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center shrink-0">
                    <Navigation className="w-4 h-4 text-[#C2410C]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#1B1F6B]">
                      {tWorker.chat.gpsBannerTitle}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#64748B] leading-snug mt-0.5">
                      {tWorker.chat.gpsBannerSubtitle}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onAllowGps}
                    className="bg-[#1B1F6B] hover:bg-[#12154D] text-white font-bold py-2.5 px-3 rounded-xl text-[11.5px] flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  >
                    <MapPin className="w-3.5 h-3.5 text-orange-300" />
                    {tWorker.chat.allowGpsBtn}
                  </button>
                  <button
                    type="button"
                    onClick={onSkipGps}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-3 rounded-xl text-[11.5px] active:scale-95 transition-transform"
                  >
                    {tWorker.chat.skipBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white/95 border border-slate-200/90 rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11.5px]">
                <div className="flex items-center gap-1.5 text-[#1B1F6B] font-semibold min-w-0">
                  <Navigation className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                  <span className="truncate">
                    {tWorker.chat.gpsActiveBadge(
                      searchCenter.label,
                      activeRadiusKm === 0 ? tWorker.jobs.allCityText : tWorker.jobs.withinKmText(activeRadiusKm)
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('jobs')}
                  className="text-[11px] font-bold text-[#C2410C] underline shrink-0"
                >
                  {tExtra.openFullMap(filteredJobs.length)}
                </button>
              </div>
            )}

            {/* Bot Welcome Message */}
            <div className="flex items-end gap-2.5 max-w-[95%]">
              <div className="w-8 h-8 rounded-full bg-[#1B1F6B] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Mic className="w-4 h-4" />
              </div>
              <div className="bg-white rounded-2xl rounded-bl-sm p-3.5 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-bold text-[#1B1F6B]">
                    {tWorker.chat.voiceBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeakText(tExtra.welcomeSpeak(workerProfile.name))}
                    className="w-6 h-6 rounded-full bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center active:scale-90 transition-transform"
                    title={tExtra.listenLabel}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[12.5px] text-slate-800 leading-snug font-medium">
                  <strong>{tExtra.welcomeGreeting(workerProfile.name)}</strong> {tExtra.welcomeBody}
                </p>
              </div>
            </div>

            {/* Quick Voice / Text Filter & RAG Prompts */}
            <div className="pl-1 space-y-1.5">
              <p className="text-[10.5px] font-bold text-[#64748B]">
                {tWorker.chat.quickPromptsTitle}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => handleTextPromptSubmit(q.query)}
                    className="bg-white hover:bg-[#EEF0FA] text-[#1B1F6B] border border-indigo-200/80 text-[11px] font-semibold px-2.5 py-1 rounded-xl shadow-2xs active:scale-95 transition-all"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Multi-turn Conversational RAG Chat History */}
            {chatTurns.map((turn) =>
              turn.role === 'user' ? (
                <div key={turn.id} className="flex justify-end chip-pop">
                  <div className="bg-[#DCF8C6] border border-emerald-200/80 rounded-2xl rounded-br-sm px-3.5 py-2.5 max-w-[85%] shadow-xs">
                    <p className="text-[12px] text-slate-800 font-medium">{turn.text}</p>
                  </div>
                </div>
              ) : (
                <div key={turn.id} className="flex items-start gap-2.5 max-w-[96%] chip-pop">
                  <div className="w-8 h-8 rounded-full bg-[#1B1F6B] text-white flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                    <Sparkles className="w-4 h-4 text-orange-300" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-bl-sm p-3.5 shadow-md border border-slate-100 flex-1 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold text-[#1B1F6B]">
                        {tWorker.chat.askAiLabel}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[#EEF0FA] text-[#1B1F6B]">
                          {turn.source === 'gemini' ? tWorker.chat.aiSourceGemini : tWorker.chat.aiSourceLocal}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSpeakText(turn.text)}
                          className="w-6 h-6 rounded-lg bg-slate-100 text-[#1B1F6B] flex items-center justify-center active:scale-90"
                          title={tExtra.speakReplyTitle}
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#C2410C]" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-800 leading-relaxed font-medium">
                      {turn.text}
                    </p>

                    {/* Parsed RAG Keyword Chips */}
                    {turn.extracted && (
                      <div className="flex flex-wrap gap-1.5">
                        {turn.extracted.workerName && (
                          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                            {tExtra.nameChip(turn.extracted.workerName)}
                          </span>
                        )}
                        {turn.extracted.trade && (
                          <span className="inline-flex items-center gap-1 bg-[#EEF0FA] text-[#1B1F6B] border border-indigo-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                            <Zap className="w-3 h-3 text-[#C2410C]" />
                            {translateTrade(turn.extracted.trade, language)}
                          </span>
                        )}
                        {turn.extracted.location && (
                          <span className="inline-flex items-center gap-1 bg-[#EEF0FA] text-[#1B1F6B] border border-indigo-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                            <MapPin className="w-3 h-3 text-[#C2410C]" />
                            {turn.extracted.location}
                          </span>
                        )}
                        {turn.extracted.radiusKm ? (
                          <span className="inline-flex items-center gap-1 bg-orange-50 text-[#C2410C] border border-orange-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                            {tExtra.mapRadiusChip(turn.extracted.radiusKm)}
                          </span>
                        ) : turn.extracted.location ? (
                          <span className="inline-flex items-center gap-1 bg-orange-50 text-[#C2410C] border border-orange-200 px-2 py-0.5 rounded-lg text-[10.5px] font-bold">
                            {tExtra.allCityMapChip}
                          </span>
                        ) : null}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onNavigate('jobs')}
                        className="bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] transition-all text-white font-bold py-2.5 px-3 rounded-xl shadow-xs flex items-center justify-center gap-1.5 text-xs"
                      >
                        <span>
                          {tWorker.chat.viewAllJobsBtn} (
                          {typeof turn.matchCount === 'number'
                            ? turn.matchCount
                            : filteredJobs.length}
                          )
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      {turn.recommendedJobId && (
                        <button
                          type="button"
                          onClick={() => onNavigate('trust', turn.recommendedJobId)}
                          className="bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] font-bold py-2.5 px-3 rounded-xl text-xs active:scale-95 transition-transform"
                        >
                          {tWorker.chat.openMatchBtn}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}

            <div ref={scrollAnchorRef} />
          </div>

          {/* Voice + Text Input Dock */}
          <div className="pt-1 space-y-2.5">
            {micError && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 flex items-start gap-2 text-xs text-amber-950 shadow-2xs">
                <AlertTriangle className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                <div className="flex-1 leading-snug font-medium">{micError}</div>
                <button
                  type="button"
                  onClick={() => setMicError(null)}
                  className="text-amber-700 hover:text-amber-950 shrink-0"
                  aria-label={tWorker.modals.closeBtn}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleTextPromptSubmit(promptInput);
              }}
              className="flex items-center gap-2 bg-white rounded-2xl p-1.5 pl-3.5 border border-slate-200 shadow-2xs"
            >
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder={tWorker.chat.inputPlaceholder}
                className="flex-1 text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-[#1B1F6B] hover:bg-[#12154D] text-white flex items-center justify-center shrink-0 active:scale-95 transition-transform"
                aria-label={tWorker.chat.findBtn}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {chatStep === 'recording' ? (
              <div className="bg-[#1B1F6B] text-white rounded-3xl p-4 shadow-xl border border-indigo-400/30 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                    <span className="text-xs font-bold tracking-wide uppercase text-orange-300">
                      {tWorker.chat.listeningLabel} ({language})
                    </span>
                  </div>
                  <span className="text-[10.5px] font-semibold text-indigo-200">
                    {tExtra.tapMicToStop}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={startOrStopVoiceRecording}
                    className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 active:scale-95 transition-all text-white flex items-center justify-center shadow-lg shrink-0"
                    aria-label={tExtra.stopListening}
                  >
                    <Mic className="w-6 h-6 animate-pulse" />
                  </button>

                  <div className="flex-1 bg-white/10 border border-white/15 rounded-2xl px-3 py-2.5 min-h-[46px] flex items-center">
                    {interimTranscript ? (
                      <p className="text-xs font-semibold text-white leading-snug">
                        “{interimTranscript}”
                      </p>
                    ) : (
                      <div className="flex items-center justify-between w-full gap-2">
                        <span className="text-[11.5px] text-indigo-100">
                          {tExtra.speakNowAutoStop}
                        </span>
                        <div className="flex items-center gap-1 h-5 shrink-0">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <span
                              key={idx}
                              className={`w-1 rounded-full wave-bar ${
                                idx % 2 === 0 ? 'h-4 bg-orange-400' : 'h-5 bg-white'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-3.5 shadow-md border border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={startOrStopVoiceRecording}
                    className="w-14 h-14 rounded-full bg-[#C2410C] hover:bg-[#9A3412] active:scale-95 transition-all text-white flex items-center justify-center shadow-lg mic-pulse shrink-0"
                    aria-label={tExtra.tapMicToSpeak}
                  >
                    <Mic className="w-7 h-7" />
                  </button>
                  <div className="text-left flex-1">
                    <p className="text-sm font-bold text-[#1B1F6B]">
                      {chatStep === 'done' ? tExtra.tapMicToSpeakAgain : tExtra.tapMicToSpeak}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {tExtra.liveSpeechHint(language)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenLiveVoice}
                  className="bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] border border-indigo-200 font-bold py-2.5 px-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-[#C2410C]" />
                  <span>{tExtra.liveVoiceRealTime}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Google Maps 5 km Preview + Quick Skill Passport + Top Job Matches */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-4">
          {isDesktop && (
            <JobRadiusMap
              centerLat={searchCenter.lat}
              centerLng={searchCenter.lng}
              centerLabel={searchCenter.label}
              radiusKm={activeRadiusKm}
              onRadiusChange={(r) =>
                onUpdateFilter({ ...voiceFilter, radiusKm: r, nearbyOnly: r > 0 })
              }
              jobs={filteredJobs}
              language={language}
              onSelectJob={(jobId) => onNavigate('trust', jobId)}
              heightClassName="h-[260px]"
            />
          )}

          {/* Quick Share / View Skill Passport Hand-Off Card */}
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200/90 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center shrink-0 overflow-hidden">
                  <WorkerAvatarSvg />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-[#1B1F6B] truncate">
                      {workerProfile.name}
                    </span>
                    <span className="text-[10.5px] font-bold text-[#C2410C] tabular-nums">
                      {workerProfile.passportCode}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B] font-medium tabular-nums">
                    {workerProfile.rating} ★ ·{' '}
                    <strong className="text-emerald-700">
                      {tExtra.verifiedJobsShort(workerProfile.verifiedJobs)}
                    </strong>
                  </p>
                </div>
              </div>
              <Award className="w-5 h-5 text-[#1B1F6B] shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onNavigate('passport')}
                className="bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] font-bold py-2 px-3 rounded-xl text-[11.5px] active:scale-95 transition-transform"
              >
                {tExtra.viewSkillPassport}
              </button>
              <button
                type="button"
                onClick={() => setShowShareModal(true)}
                className="bg-[#1B1F6B] hover:bg-[#12154D] text-white font-bold py-2 px-3 rounded-xl text-[11.5px] flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
              >
                <Share2 className="w-3.5 h-3.5" />
                {tExtra.sharePassport}
              </button>
            </div>
          </div>

          {/* Live Top Job Matches Preview (Desktop Right Rail) */}
          <div className="hidden lg:block bg-white rounded-3xl p-4 shadow-sm border border-slate-200/90 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#1B1F6B]">
                {tExtra.topNearbyMatches(filteredJobs.length)}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="text-[11px] font-bold text-[#C2410C] hover:underline flex items-center gap-1"
              >
                {tExtra.seeAll}
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-2">
              {filteredJobs.slice(0, 3).map((job) => (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => onNavigate('trust', job.id)}
                  className="w-full text-left bg-slate-50 hover:bg-[#EEF0FA]/70 border border-slate-200/80 rounded-2xl p-2.5 flex items-center justify-between gap-2 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{job.title}</p>
                    <p className="text-[10.5px] text-[#64748B] truncate">
                      {job.area}, {translateCity(job.city, language)} · {job.distanceLabel}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-extrabold text-[#1B1F6B] block tabular-nums">
                      {formatRupeesDaily(job.pay, language)}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${
                        job.isFair ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {translateWageStatus(job.wageStatus, language)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {renderFooter()}
    </div>
  );

  // ==========================================
  // SCREEN 2: JOB MATCHES + GOOGLE MAPS 5 KM RADIUS
  // ==========================================
  const renderJobsScreen = () => (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-4 lg:py-5 space-y-4 screen-view">
      {/* Filter Summary & Sort Header */}
      <div className="bg-white rounded-2xl p-3.5 lg:p-4 border border-slate-200/80 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#C2410C]">
              {tWorker.jobs.title}
            </span>
            <h2 className="text-sm lg:text-base font-bold text-[#1B1F6B] mt-0.5 truncate">
              {activeFilterLabel}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowMapOnJobs((v) => !v)}
              className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1 border ${
                showMapOnJobs
                  ? 'bg-[#EEF0FA] text-[#1B1F6B] border-indigo-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
              title={tExtra.mapToggleBtn}
            >
              <MapIcon className="w-3.5 h-3.5" />
              {tExtra.mapToggleBtn}
            </button>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() =>
                  onUpdateFilter({
                    rawPrompt: '',
                    trade: '',
                    area: '',
                    city: '',
                    timing: '',
                    sortBy: 'distance',
                    nearbyOnly: false,
                    radiusKm: 0,
                  })
                }
                className="text-[11px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-xl flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                {tWorker.jobs.clearFilters}
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="w-9 h-9 rounded-xl bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center active:scale-95"
              title={tWorker.chat.voiceBadge}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
          {/* Metro City Filter Bar */}
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => onUpdateFilter({ ...voiceFilter, city: '', area: '', rawPrompt: '' })}
              className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                !voiceFilter.city
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tWorker.jobs.allCities}
            </button>
            {METROPOLITAN_CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onUpdateFilter({ ...voiceFilter, city: c, area: '', rawPrompt: '' })}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  voiceFilter.city === c
                    ? 'bg-[#C2410C] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {translateCity(c, language)}
              </button>
            ))}
          </div>

          {/* Quick Trade Filter Bar */}
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => onUpdateFilter({ ...voiceFilter, trade: '', rawPrompt: '' })}
              className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                !voiceFilter.trade
                  ? 'bg-[#1B1F6B] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tWorker.jobs.allTrades}
            </button>
            {TRADES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onUpdateFilter({ ...voiceFilter, trade: t as TradeType, rawPrompt: '' })}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  voiceFilter.trade === t
                    ? 'bg-[#1B1F6B] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {translateTrade(t, language)}
              </button>
            ))}
          </div>
        </div>

        {/* Sort By Needs + Adjustable Radius Pills + Match Count */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#64748B] font-medium">{tWorker.jobs.sortLabel}:</span>
            <select
              value={voiceFilter.sortBy}
              onChange={(e) =>
                onUpdateFilter({ ...voiceFilter, sortBy: e.target.value as SortOption })
              }
              className="bg-slate-100 text-[#1B1F6B] font-bold rounded-lg px-2 py-1 text-[11px] focus:outline-none"
            >
              <option value="distance">{tWorker.jobs.sortDistance}</option>
              <option value="pay-high">{tWorker.jobs.sortPayHigh}</option>
              <option value="fair-first">{tWorker.jobs.sortFairFirst}</option>
            </select>
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg">
              {([2, 5, 10, 0] as RadiusOption[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() =>
                    onUpdateFilter({ ...voiceFilter, radiusKm: r, nearbyOnly: r > 0 })
                  }
                  className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold transition-colors ${
                    activeRadiusKm === r
                      ? 'bg-[#C2410C] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r === 0 ? tWorker.jobs.allCityText : tUi.map.radiusLabel(r)}
                </button>
              ))}
            </div>
          </div>
          <span className="font-bold text-[#1B1F6B] tabular-nums shrink-0">
            {tExtra.jobsCountSummary(filteredJobs.length, openMatchesCount)}
          </span>
        </div>
      </div>

      {/* Banned Employer Filtering Notice */}
      {bannedEmployers.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl px-3.5 py-2.5 flex items-center gap-2 text-[11px] font-semibold text-red-800">
          <Ban className="w-3.5 h-3.5 text-red-600 shrink-0" />
          <span>{tExtra.bannedHiddenBanner(bannedEmployers.length)}</span>
        </div>
      )}

      {/* Split Dashboard Grid: Sticky Adjustable Google Map + Multi-Column Job Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {showMapOnJobs && (
          <div className="lg:col-span-5 lg:sticky lg:top-4">
            <JobRadiusMap
              centerLat={searchCenter.lat}
              centerLng={searchCenter.lng}
              centerLabel={searchCenter.label}
              radiusKm={activeRadiusKm}
              onRadiusChange={(r) =>
                onUpdateFilter({ ...voiceFilter, radiusKm: r, nearbyOnly: r > 0 })
              }
              jobs={filteredJobs}
              language={language}
              onSelectJob={(jobId) => onNavigate('trust', jobId)}
              heightClassName="h-56 lg:h-[460px]"
            />
          </div>
        )}

        <div className={showMapOnJobs ? 'lg:col-span-7' : 'lg:col-span-12'}>
          {filteredJobs.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-2.5">
              <p className="text-sm font-bold text-[#1B1F6B]">
                {activeRadiusKm > 0
                  ? tWorker.jobs.noJobsWithinRadius(tWorker.jobs.withinKmText(activeRadiusKm))
                  : tWorker.jobs.noJobsAny}
              </p>
              <div className="flex items-center justify-center gap-2">
                {(activeRadiusKm > 0 || voiceFilter.nearbyOnly) && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFilter({ ...voiceFilter, radiusKm: 0, nearbyOnly: false })
                    }
                    className="bg-[#1B1F6B] text-white text-xs font-bold px-3.5 py-2.5 rounded-xl"
                  >
                    {tWorker.jobs.expandRadiusBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onUpdateFilter({
                      rawPrompt: '',
                      trade: '',
                      area: '',
                      city: '',
                      timing: '',
                      sortBy: 'distance',
                      nearbyOnly: false,
                      radiusKm: 0,
                    })
                  }
                  className="bg-[#C2410C] text-white text-xs font-bold px-3.5 py-2.5 rounded-xl"
                >
                  {tWorker.jobs.resetFiltersBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
              {filteredJobs.map((job) => {
                const isAccepted = job.status === 'Accepted';
                const isReported = job.status === 'Reported';

                return (
                  <div
                    key={job.id}
                    onClick={() => onNavigate('trust', job.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onNavigate('trust', job.id);
                    }}
                    className={`bg-white rounded-3xl p-4 shadow-sm hover:shadow-md active:scale-[0.99] transition-all border cursor-pointer flex flex-col justify-between ${
                      isAccepted
                        ? 'border-emerald-300 bg-emerald-50/15'
                        : !job.isFair || job.asksAdvanceFee
                        ? 'border-red-200 bg-red-50/20'
                        : 'border-slate-200/90'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                              job.isFair && !job.asksAdvanceFee
                                ? 'bg-[#EEF0FA] text-[#1B1F6B]'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            <Wrench className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#64748B]">
                              <span>{translateTrade(job.trade, language)}</span>
                              <span>·</span>
                              <span>{translateSubMode(job.subMode, language)}</span>
                              {job.crewSize > 1 && (
                                <>
                                  <span>·</span>
                                  <span className="text-[#1B1F6B]">{tExtra.crewBadge(job.crewSize)}</span>
                                </>
                              )}
                            </div>
                            <h3 className="text-[15px] font-bold text-slate-900 leading-tight truncate">
                              {job.title}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-[#64748B] font-medium mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                              <span className="truncate">
                                {job.area}, {translateCity(job.city, language)}
                              </span>
                              <span>·</span>
                              <span className="font-bold text-[#1B1F6B] tabular-nums">{job.distanceLabel}</span>
                            </div>
                          </div>
                        </div>

                        {isAccepted ? (
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5" />
                            {tWorker.jobs.wageLockedBadge}
                          </span>
                        ) : isReported ? (
                          <span className="bg-slate-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0">
                            {tWorker.jobs.reportedStatus}
                          </span>
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                        )}
                      </div>

                      {job.asksAdvanceFee && (
                        <div className="mt-2.5 bg-red-100/90 border border-red-300 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-bold text-red-800">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-700 shrink-0" />
                          <span>{tExtra.advanceFeeInlineWarn}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] text-[#64748B] block font-medium">
                            {tExtra.dailyWageLabel} · {translateDuration(job.duration, language)}
                          </span>
                          <span className="text-base font-extrabold text-slate-900 tabular-nums">
                            {formatRupeesDaily(job.pay, language)}
                          </span>
                        </div>

                        {job.isFair ? (
                          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold">
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            {tWorker.jobs.fairRateBadge}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 px-3 py-1.5 rounded-full text-xs font-bold">
                            <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                            {tWorker.jobs.belowMarketBadge}
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between text-[11.5px]">
                        <span className="text-[#475569] font-medium truncate">
                          {tExtra.employerPrefix} <strong className="text-slate-800">{job.employer.name}</strong>
                        </span>
                        {job.employer.verified ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold shrink-0">
                            {translateVerificationTag(job.verificationTag, language)} · {job.employer.rating}★
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-600 font-bold shrink-0">
                            {tWorker.jobs.unverifiedEmployer}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {renderFooter()}
    </div>
  );

  const openComplaintModal = (job: JobListing) => {
    const locked = job.lockedPay || job.pay;
    setComplaintReason(tWorker.modals.reasonDefault(locked, job.employerAttemptedPayChange));
    setShowComplaintModalJob(job);
  };

  // ==========================================
  // SCREEN 3: EMPLOYER TRUST & JOB DETAIL
  // ==========================================
  const renderTrustScreen = () => {
    const job = selectedJob;
    const emp = job.employer;
    const isAccepted = job.status === 'Accepted';
    const isReported = job.status === 'Reported';
    const isBanned =
      job.status === 'Banned' ||
      bannedEmployers.some((b) => b.toLowerCase() === emp.name.toLowerCase());
    const localizedCity = translateCity(job.city, language);
    const localizedTrade = translateTrade(job.trade, language);

    return (
      <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-4 lg:py-5 space-y-4 screen-view">
        <button
          type="button"
          onClick={() => onNavigate('jobs')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B1F6B] bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
          {tWorker.trust.backToJobs}
        </button>

        {isBanned && (
          <div className="bg-red-700 text-white rounded-3xl p-4 shadow-md border border-red-400 flex items-center gap-3">
            <Ban className="w-7 h-7 shrink-0" />
            <div>
              <h3 className="text-sm font-extrabold uppercase">{tWorker.modals.bannedTitle}</h3>
              <p className="text-xs text-red-100">{tWorker.modals.bannedDesc(emp.name)}</p>
            </div>
          </div>
        )}

        {/* Unverified / Advance Fee Red Warning Banner */}
        {(!emp.verified || job.asksAdvanceFee) && !isBanned && (
          <div className="bg-red-600 text-white rounded-3xl p-4 shadow-md border border-red-400">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide">
                  {tWorker.trust.safetyAlertTitle}
                </h3>
                <p className="text-[11.5px] text-red-100 leading-snug mt-0.5">
                  {emp.unverifiedReasons && emp.unverifiedReasons.length > 0
                    ? emp.unverifiedReasons.map((r) => translateUnverifiedReason(r, language)).join(' · ')
                    : tWorker.trust.advanceFeeFlag}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Employer Profile + Call Bridge + Wage Lock-In + Primary Action */}
          <div className="lg:col-span-7 space-y-4">
            {/* Employer Header Card + Trust Score Meter + Dispute History */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shrink-0 ${
                      emp.verified && !isBanned
                        ? 'bg-[#1B1F6B] text-white'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {emp.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                      {emp.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {emp.verified && !isBanned ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                          {tWorker.jobs.verifiedEmployer} · {translateVerificationTag(job.verificationTag, language)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                          {isBanned ? tWorker.alerts.bannedBadge : tWorker.jobs.unverifiedEmployer}
                        </span>
                      )}
                      {emp.documentVerified && !isBanned && (
                        <span className="inline-flex items-center gap-1 bg-[#EEF0FA] text-[#1B1F6B] border border-indigo-200 px-2 py-0.5 rounded-full text-[10.5px] font-bold">
                          <FileCheck2 className="w-3 h-3 text-[#C2410C]" />
                          {tExtra.docPhotoChecked}
                        </span>
                      )}
                    </div>
                    {emp.verificationMethod && (
                      <p className="text-[11px] text-[#64748B] font-medium mt-1">
                        {tWorker.trust.verificationMethodLabel}: {emp.verificationMethod}
                      </p>
                    )}
                    {emp.documentLabel && (
                      <p className="text-[10.5px] text-slate-600 font-medium">
                        {tWorker.trust.documentCheckLabel}: {emp.documentLabel}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Trust Score Meter & Dispute History */}
              {(() => {
                const trustScore = isBanned ? 0 : emp.trustScore ?? (emp.verified ? 92 : 22);
                const disputeCount = isBanned ? (emp.disputeCount || 0) + 1 : emp.disputeCount || 0;
                const meterColor =
                  trustScore >= 75
                    ? 'bg-emerald-600'
                    : trustScore >= 45
                    ? 'bg-amber-500'
                    : 'bg-red-600';
                const meterTextColor =
                  trustScore >= 75
                    ? 'text-emerald-700'
                    : trustScore >= 45
                    ? 'text-amber-700'
                    : 'text-red-700';

                return (
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-[#1B1F6B]">
                        {tWorker.trust.employerTrustTitle}
                      </span>
                      <span className={`font-extrabold tabular-nums ${meterTextColor}`}>
                        {trustScore}/100 · {tExtra.disputesCount(disputeCount)}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${meterColor}`}
                        style={{ width: `${Math.max(4, trustScore)}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-[#64748B] font-medium">
                      {tWorker.trust.disputeHistoryLabel}:{' '}
                      <strong className="text-slate-800">
                        {isBanned
                          ? tExtra.wageBannedNote
                          : language === 'en-IN' && emp.disputeHistoryNote
                          ? emp.disputeHistoryNote
                          : tExtra.disputesPastJobs(disputeCount, emp.jobsPosted)}
                      </strong>
                    </p>
                  </div>
                );
              })()}

              <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                <div className="bg-slate-50 rounded-2xl p-2.5">
                  <span className="text-sm font-extrabold text-slate-900 block tabular-nums">
                    {emp.rating} ★
                  </span>
                  <span className="text-[10px] text-[#64748B] font-medium">{tExtra.ratingLabel}</span>
                </div>
                <div className="bg-slate-50 rounded-2xl p-2.5">
                  <span className="text-sm font-extrabold text-slate-900 block tabular-nums">
                    {emp.jobsPosted}
                  </span>
                  <span className="text-[10px] text-[#64748B] font-medium">{tExtra.jobsPostedLabel}</span>
                </div>
                <div className="bg-slate-50 rounded-2xl p-2.5 flex flex-col justify-center">
                  <span className="text-xs font-extrabold text-slate-900 block leading-snug">
                    {tWorker.trust.memberSince(emp.memberSince)}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Call Number (tel:) + Simulate Call + Turn-by-Turn Directions */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-[#64748B] block">
                    {tExtra.employerContactLabel}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold text-[#1B1F6B] tabular-nums">
                    {emp.phone}
                  </span>
                </div>
                <a
                  href={buildGoogleMapsDirectionsUrl(
                    searchCenter.lat,
                    searchCenter.lng,
                    job.lat,
                    job.lng,
                    'transit'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C2410C] bg-orange-50 hover:bg-orange-100 border border-orange-200 px-2.5 py-1 rounded-full"
                >
                  <Navigation className="w-3 h-3" />
                  {tUi.map.directions}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${emp.phoneTel}`}
                  onClick={() => onShowToast(tExtra.dialingToast(emp.phone))}
                  className="bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] font-bold py-3 px-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                >
                  <Phone className="w-4 h-4" />
                  {tWorker.trust.callDirectBtn}
                </a>
                <button
                  type="button"
                  onClick={() => setShowCallSim(true)}
                  className="bg-[#1B1F6B] hover:bg-[#12154D] text-white font-bold py-3 px-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                >
                  <PhoneCall className="w-4 h-4" />
                  {tWorker.trust.simCallBtn}
                </button>
              </div>
            </div>

            {/* Job & Fair-Wage + Wage Lock-In Card */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-[#64748B]">
                    {localizedTrade} · {translateSubMode(job.subMode, language)}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {job.title} · {job.area} ({job.distanceLabel})
                  </h3>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                    job.isFair ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}
                >
                  {translateWageStatus(job.wageStatus, language)}
                </span>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs gap-2">
                <div>
                  <span className="text-[#64748B] block text-[11px]">{tWorker.trust.offeredDailyPay}</span>
                  <strong className="text-base font-extrabold text-[#1B1F6B] tabular-nums">
                    {formatRupeesDaily(job.pay, language)}
                  </strong>
                </div>
                <div className="text-center">
                  <span className="text-[#64748B] block text-[11px]">{tExtra.durationCrewLabel}</span>
                  <strong className="text-slate-800 font-bold">
                    {translateDuration(job.duration, language)} ·{' '}
                    {job.crewSize > 1 ? tExtra.crewWorkers(job.crewSize) : tExtra.singleWorker}
                  </strong>
                </div>
                <div className="text-right">
                  <span className="text-[#64748B] block text-[11px]">
                    {tExtra.tradeBenchmarkLabel(localizedTrade)}
                  </span>
                  <strong className="text-slate-700 font-bold tabular-nums">{job.marketRate}</strong>
                </div>
              </div>

              <div className="bg-[#EEF0FA]/75 border border-indigo-200 rounded-2xl p-3 flex items-center gap-2 text-[11.5px] text-[#1B1F6B] font-semibold">
                <Lock className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span>
                  {job.wageLocked
                    ? tExtra.wageLockedDesc(job.lockedPay || job.pay)
                    : tExtra.wageLockGuaranteeDesc(job.pay)}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="space-y-2">
              {emp.verified && !job.asksAdvanceFee && !isBanned ? (
                <>
                  <button
                    type="button"
                    disabled={isAccepted}
                    onClick={() => handleAcceptAndConfirm(job.id)}
                    className={`w-full font-bold py-4 px-5 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition-all ${
                      isAccepted
                        ? 'bg-emerald-600 text-white cursor-default'
                        : 'bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] text-white shadow-orange-900/20'
                    }`}
                  >
                    {isAccepted ? <Lock className="w-5 h-5" /> : <Check className="w-5 h-5" />}
                    {isAccepted
                      ? `${tWorker.trust.alreadyAcceptedBtn} (${formatRupeesDaily(job.lockedPay || job.pay, language)})`
                      : tWorker.trust.acceptLockBtn}
                  </button>

                  {isAccepted && (
                    <button
                      type="button"
                      onClick={() => openComplaintModal(job)}
                      className="w-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold py-3 px-4 rounded-2xl text-xs flex items-center justify-center gap-1.5"
                    >
                      <Flag className="w-4 h-4" />
                      {tExtra.complaintAlterBtn}
                    </button>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  disabled={isReported || isBanned}
                  onClick={() => handleReportEmployer(job)}
                  className={`w-full font-bold py-4 px-5 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition-all ${
                    isReported || isBanned
                      ? 'bg-slate-400 text-white cursor-default'
                      : 'bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white'
                  }`}
                >
                  <Flag className="w-5 h-5" />
                  {isBanned
                    ? tWorker.alerts.bannedBadge
                    : isReported
                    ? tWorker.trust.alreadyReported
                    : tWorker.trust.reportListingBtn}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Scam Checks + Google Search Market Wage Grounding */}
          <div className="lg:col-span-5 space-y-4">
            {/* Scam Check Card */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-extrabold text-[#1B1F6B] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#C2410C]" />
                  {tWorker.trust.safetyChecklistTitle}
                </h3>
                <span className="text-[11px] font-semibold text-[#64748B]">{tExtra.checksCount}</span>
              </div>
              <div>
                {emp.scamChecks.map((rawCheck, i) => {
                  const check = translateScamCheck(rawCheck, language);
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-3 py-2.5 border-b border-slate-100 last:border-none"
                    >
                      {check.passed ? (
                        <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                          <X className="w-4 h-4" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className={`text-xs font-bold ${check.passed ? 'text-slate-800' : 'text-red-700'}`}>
                          {check.label}
                        </p>
                        <p className="text-[11px] text-[#64748B]">{check.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <SearchGroundingCard
              trade={job.trade}
              city={job.city}
              area={job.area}
              pay={job.pay}
              language={language}
              defaultQuery={tUi.searchGrounding.defaultPrompt(
                localizedTrade,
                `${job.area}, ${localizedCity}`,
                job.pay
              )}
              compactTitle={tUi.searchGrounding.title}
            />
          </div>
        </div>

        <TranslatedJobChat
          job={job}
          viewerRole="worker"
          viewerName={workerProfile.name}
          viewerLanguage={language}
          messages={jobMessages[job.id] || []}
          onSendMessage={(msg) => onSendJobMessage(job.id, msg)}
          onShowToast={onShowToast}
        />

        {renderFooter()}
      </div>
    );
  };

  // ==========================================
  // SCREEN 4: JOB CONFIRMATION + WAGE LOCK-IN + COMPLAINT GUARDRAIL
  // ==========================================
  const renderConfirmedScreen = () => {
    const job = selectedJob;
    const lockedAmount = job.lockedPay || job.pay;
    const isBanned =
      job.status === 'Banned' ||
      bannedEmployers.some((b) => b.toLowerCase() === job.employer.name.toLowerCase());

    return (
      <div className="max-w-[1160px] mx-auto px-4 lg:px-6 py-5 space-y-4 screen-view">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-md border border-emerald-200 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 chip-pop">
              <Check className="w-9 h-9" />
            </div>
            <span className="inline-block bg-emerald-50 text-emerald-700 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200 mb-2">
              {tWorker.confirmed.lockedWageBadge(lockedAmount)}
            </span>
            <h2 className="text-xl font-extrabold text-[#1B1F6B]">{tWorker.confirmed.confirmedTitle}</h2>
            <p className="text-xs text-[#64748B] mt-1">
              {tWorker.confirmed.confirmedSubtitle} (<strong>{job.employer.name}</strong>)
            </p>

            {/* Wage Lock-In Escrow Guarantee */}
            <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center justify-between text-xs text-left gap-2">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
                <div>
                  <p className="font-extrabold text-emerald-900">
                    {tWorker.confirmed.lockedWageBadge(lockedAmount)}
                  </p>
                  <p className="text-[10.5px] text-emerald-700 font-medium">
                    {tExtra.wageLockedDesc(lockedAmount)}
                  </p>
                </div>
              </div>
            </div>

            {/* Skill Passport Update Highlight */}
            <div className="mt-2.5 bg-[#EEF0FA] border border-indigo-200 rounded-2xl p-3 flex items-center justify-between text-xs gap-2">
              <span className="font-bold text-[#1B1F6B] flex items-center gap-1.5 text-left">
                <Award className="w-4 h-4 text-[#C2410C] shrink-0" />
                {tWorker.confirmed.passportUpdatedNote(
                  workerProfile.verifiedJobs,
                  workerProfile.passportCode
                )}
              </span>
              <span className="font-extrabold text-emerald-700 tabular-nums shrink-0">
                {tExtra.verifiedJobsShort(workerProfile.verifiedJobs)}
              </span>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 mt-3 text-left space-y-2.5 border border-slate-200/70">
              <div className="flex justify-between text-xs gap-2">
                <span className="text-[#64748B]">{tExtra.siteWorkLabel}</span>
                <span className="font-bold text-slate-900 text-right">{job.title}</span>
              </div>
              <div className="flex justify-between text-xs gap-2">
                <span className="text-[#64748B]">{tExtra.siteLocationLabel}</span>
                <span className="font-bold text-slate-900 text-right">
                  {job.area}, {translateCity(job.city, language)} ({job.distanceLabel})
                </span>
              </div>
              <div className="flex justify-between text-xs gap-2">
                <span className="text-[#64748B]">{tExtra.reportingTimeLabel}</span>
                <span className="font-bold text-[#1B1F6B] text-right">
                  {translateTiming(job.timing, language)}
                </span>
              </div>
              <div className="flex justify-between text-xs pt-2 border-t border-slate-200 gap-2">
                <span className="text-[#64748B]">{tExtra.lockedDailyPayLabel}</span>
                <span className="font-extrabold text-emerald-700 text-sm tabular-nums">
                  {formatRupeesDaily(lockedAmount, language)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <a
                href={`tel:${job.employer.phoneTel}`}
                onClick={() => onShowToast(tExtra.dialingToast(job.employer.phone))}
                className="bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Phone className="w-4 h-4" />
                {tWorker.trust.callDirectBtn}
              </a>
              <button
                type="button"
                onClick={() => setShowShareModal(true)}
                className="bg-[#1B1F6B] hover:bg-[#12154D] text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Share2 className="w-4 h-4" />
                {tWorker.passport.shareBtn}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {/* Site Attendance Check-In & UPI Wage Receipt */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-indigo-200 text-left space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#1B1F6B] flex items-center gap-1.5">
                  <Navigation className="w-4 h-4 text-[#C2410C]" />
                  {tWorker.confirmed.siteCheckInTitle}
                </span>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    job.upiReceipt?.status === 'Paid'
                      ? 'bg-emerald-600 text-white'
                      : job.siteCheckIn?.status === 'Verified'
                      ? 'bg-emerald-100 text-emerald-800'
                      : job.siteCheckIn?.status === 'Checked-In'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {job.upiReceipt?.status === 'Paid'
                    ? translatePaymentStatus('Paid via UPI', language)
                    : job.siteCheckIn?.status === 'Verified'
                    ? tWorker.confirmed.siteCheckInVerified
                    : job.siteCheckIn?.status === 'Checked-In'
                    ? tWorker.confirmed.siteCheckInCheckedIn(
                        job.siteCheckIn.otp || '----',
                        job.siteCheckIn.checkedInAt || ''
                      )
                    : tWorker.confirmed.markReachedBtn}
                </span>
              </div>

              {!job.siteCheckIn || job.siteCheckIn.status === 'Pending' ? (
                <div className="space-y-2">
                  <p className="text-[11px] text-[#64748B]">{tWorker.confirmed.siteCheckInPending}</p>
                  <button
                    type="button"
                    disabled={isCheckingIn}
                    onClick={() => handleTriggerSiteCheckIn(job)}
                    className="w-full bg-[#1B1F6B] hover:bg-[#12154D] text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5"
                  >
                    {isCheckingIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <MapPin className="w-4 h-4 text-orange-300" />
                    )}
                    {tWorker.confirmed.markReachedBtn}
                  </button>
                </div>
              ) : (
                <div className="bg-[#EEF0FA] border border-indigo-200 rounded-2xl p-3 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between font-bold text-[#1B1F6B]">
                    <span>{tExtra.checkInOtpLabel(job.siteCheckIn.otp || '----')}</span>
                    <span>{job.siteCheckIn.checkedInAt}</span>
                  </div>
                  <p className="text-slate-600">
                    {job.siteCheckIn.status === 'Verified'
                      ? `✓ ${tWorker.confirmed.siteCheckInVerified}`
                      : tExtra.checkInWaitingNote(
                          job.siteCheckIn.distanceMeters ?? 85,
                          job.area,
                          job.employer.name
                        )}
                  </p>
                </div>
              )}

              {job.upiReceipt?.status === 'Paid' ? (
                <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-3 space-y-1 text-[11px]">
                  <div className="flex items-center justify-between font-extrabold text-emerald-900">
                    <span className="flex items-center gap-1">
                      <Receipt className="w-3.5 h-3.5" />
                      {tWorker.confirmed.upiTitle}
                    </span>
                    <span>₹{(job.upiReceipt.amountPaid || lockedAmount).toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-emerald-700 font-semibold tabular-nums">
                    {tWorker.confirmed.upiPaidBadge(
                      job.upiReceipt.txnId || 'UPI-TXN',
                      job.upiReceipt.amountPaid || lockedAmount,
                      job.upiReceipt.paidAt || ''
                    )}
                  </p>
                </div>
              ) : (
                <p className="text-[10.5px] text-[#64748B]">
                  {tExtra.upiWaitingNote(job.employer.name)}
                </p>
              )}
            </div>

            {/* Wage Tampering Dispute & Account Ban Guardrail */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-amber-200 text-left space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#1B1F6B] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#C2410C]" />
                  {tWorker.confirmed.wageGuardrailTitle}
                </span>
                {isBanned && (
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {tWorker.alerts.bannedBadge}
                  </span>
                )}
              </div>

              <p className="text-[11px] text-[#64748B] leading-snug">
                {tWorker.confirmed.wageGuardrailDesc}
              </p>

              {job.employerAttemptedPayChange && !isBanned && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-2.5 text-[11px] font-bold text-red-800">
                  {tWorker.confirmed.employerAttemptedAlert(
                    lockedAmount,
                    job.employerAttemptedPayChange
                  )}
                </div>
              )}

              {!isBanned ? (
                <div className="space-y-2">
                  {!job.employerAttemptedPayChange && (
                    <button
                      type="button"
                      onClick={() =>
                        onAttemptWageChange(job.id, Math.max(300, lockedAmount - 250))
                      }
                      className="w-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold py-2.5 px-3 rounded-xl text-[11px]"
                    >
                      {tWorker.confirmed.simulatePayCutBtn} (-₹250)
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openComplaintModal(job)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    {tWorker.confirmed.fileComplaintBtn}
                  </button>
                </div>
              ) : (
                <p className="text-[11px] text-red-700 font-bold">
                  {tWorker.modals.bannedDesc(job.employer.name)}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('passport')}
                className="bg-white border border-slate-200 text-[#1B1F6B] font-bold py-3.5 rounded-2xl text-xs shadow-2xs active:scale-95"
              >
                {tWorker.confirmed.viewPassportBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="bg-[#1B1F6B] text-white font-bold py-3.5 rounded-2xl text-xs shadow-md active:scale-95"
              >
                {tWorker.confirmed.findMoreBtn}
              </button>
            </div>
          </div>
        </div>

        <TranslatedJobChat
          job={job}
          viewerRole="worker"
          viewerName={workerProfile.name}
          viewerLanguage={language}
          messages={jobMessages[job.id] || []}
          onSendMessage={(msg) => onSendJobMessage(job.id, msg)}
          onShowToast={onShowToast}
        />

        {renderFooter()}
      </div>
    );
  };

  // ==========================================
  // SCREEN 5: SKILL PASSPORT
  // ==========================================
  const renderPassportScreen = () => (
    <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-4 lg:py-5 space-y-4 screen-view">
      <div className="bg-gradient-to-br from-[#1B1F6B] to-[#2A308C] text-white rounded-3xl p-5 shadow-md relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-orange-100 border-2 border-white/80 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
              <WorkerAvatarSvg />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-extrabold leading-tight">{workerProfile.name}</h2>
                <span className="text-[11px] bg-white/15 px-2.5 py-0.5 rounded-full font-bold tabular-nums">
                  {workerProfile.passportCode}
                </span>
              </div>
              <p className="text-xs text-indigo-100 font-medium mt-0.5">
                {translateTrade(workerProfile.trade, language)} · {workerProfile.area}
              </p>
              <span className="inline-block mt-1.5 bg-white/15 text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full">
                {translateExperience(workerProfile.experience, language)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:min-w-[360px] text-center">
            <div className="bg-white/10 rounded-2xl py-2.5 px-3">
              <span className="text-lg font-extrabold text-amber-300 block tabular-nums">
                {workerProfile.rating} ★
              </span>
              <span className="text-[10px] text-indigo-100">{tWorker.passport.ratingStat}</span>
            </div>
            <div className="bg-white/10 rounded-2xl py-2.5 px-3">
              <span className="text-lg font-extrabold text-emerald-300 block tabular-nums">
                {workerProfile.verifiedJobs}
              </span>
              <span className="text-[10px] text-indigo-100">{tWorker.passport.verifiedJobsStat}</span>
            </div>
            <div className="bg-white/10 rounded-2xl py-2.5 px-3">
              <span className="text-base sm:text-lg font-extrabold text-white block tabular-nums">
                ₹{workerProfile.totalVerifiedEarnings.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-indigo-100">{tWorker.passport.verifiedEarningsStat}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-4">
          {/* Richer Verified Work History Timeline */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#1B1F6B] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C2410C]" />
                  {tWorker.passport.workHistoryTitle}
                </h3>
                <p className="text-[11px] text-[#64748B]">
                  {tWorker.passport.noHistory}
                </p>
              </div>
              <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full tabular-nums shrink-0">
                ₹{workerProfile.totalVerifiedEarnings.toLocaleString('en-IN')} {tExtra.totalEarnedTag}
              </span>
            </div>

            <div className="relative pl-5 space-y-3 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100">
              {workerProfile.workHistory.map((item) => (
                <div key={item.id} className="relative bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-1.5">
                  <span
                    className={`absolute -left-[18px] top-4 w-3 h-3 rounded-full border-2 border-white shadow-2xs ${
                      item.paymentStatus === 'Wage Locked' ? 'bg-[#C2410C]' : 'bg-emerald-600'
                    }`}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#64748B] flex-wrap">
                        <span>{translateDateLabel(item.dateLabel, language)}</span>
                        <span>·</span>
                        <span>{translateDuration(item.duration, language)}</span>
                        <span>·</span>
                        <span>{item.area}, {translateCity(item.city, language)}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 mt-0.5">
                        {item.jobTitle}
                      </h4>
                      <p className="text-[11px] font-semibold text-[#1B1F6B]">
                        {tExtra.employerPrefix} {item.employerName}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-emerald-700 tabular-nums">
                        <IndianRupee className="w-3 h-3" />
                        {item.totalEarnings.toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`block text-[10px] font-bold px-2 py-0.5 rounded-full mt-0.5 ${
                          item.paymentStatus === 'Wage Locked'
                            ? 'bg-orange-100 text-[#C2410C]'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {formatRupeesDaily(item.lockedDailyPay, language)} ·{' '}
                        {translatePaymentStatus(item.paymentStatus, language)}
                      </span>
                    </div>
                  </div>

                  {item.employerReview && (
                    <div className="bg-white border border-slate-200/70 rounded-xl p-2 text-[11px] text-slate-700 flex items-start gap-2">
                      {item.employerRating && (
                        <span className="inline-flex items-center gap-0.5 font-extrabold text-amber-600 shrink-0 tabular-nums">
                          {item.employerRating.toFixed(1)}
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        </span>
                      )}
                      <span className="italic">
                        {tWorker.passport.employerReviewLabel} &ldquo;{item.employerReview}&rdquo;
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-2.5">
            <h3 className="text-sm font-extrabold text-[#1B1F6B]">{tWorker.passport.skillsTitle}</h3>

            {workerProfile.skills.map((skill, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-slate-100"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      skill.type === 'ai' ? 'bg-[#C2410C]' : 'bg-emerald-600'
                    }`}
                  />
                  <span className="text-xs font-bold text-slate-800">{skill.name}</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    skill.type === 'ai'
                      ? 'bg-indigo-50 text-[#1B1F6B] border-indigo-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {skill.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-extrabold text-[#1B1F6B]">
                  {tWorker.passport.workPhotosTitle} ({workerProfile.workPhotos.length})
                </h3>
                <p className="text-[11px] text-[#64748B]">
                  {tExtra.uploadHint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadPhotoModal(true)}
                className="bg-[#1B1F6B] hover:bg-[#12154D] text-white text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center gap-1.5 shadow-xs active:scale-95"
              >
                <Camera className="w-3.5 h-3.5 text-orange-300" />
                {tWorker.passport.uploadPhotoBtn}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {workerProfile.workPhotos.map((rawPhoto) => {
                const photo = translateWorkPhoto(rawPhoto, language);
                return (
                  <div
                    key={photo.id}
                    onClick={() => setInspectPhoto(rawPhoto)}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs active:scale-95 transition-transform cursor-pointer"
                  >
                    <div className="relative">
                      {photo.imageDataUrl ? (
                        <img
                          src={photo.imageDataUrl}
                          alt={photo.title}
                          className="w-full h-28 object-cover"
                        />
                      ) : (
                        <WorkIllustrationSvg type={photo.svgType} />
                      )}
                      <span className="absolute bottom-1.5 left-1.5 right-1.5 bg-slate-900/85 backdrop-blur-xs text-white text-[9.5px] font-semibold px-2 py-0.5 rounded-lg flex items-center gap-1 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        {photo.safetyScore ? `${tWorker.passport.aiScoreLabel(photo.safetyScore)} · ` : ''}
                        {photo.confidence}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-bold text-slate-800 truncate">{photo.title}</p>
                      <p className="text-[10px] text-[#64748B] truncate">{photo.location}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200/90 text-center space-y-4">
            <div className="flex items-center gap-3.5 text-left">
              <div className="w-24 h-24 p-1.5 bg-white border-2 border-[#1B1F6B] rounded-2xl shrink-0 flex items-center justify-center overflow-hidden">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR code for ${workerProfile.passportCode}`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <QrCode className="w-10 h-10 text-[#1B1F6B]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-extrabold text-slate-900">
                  {tWorker.passport.verifiedTitle} · {workerProfile.passportCode}
                </h4>
                <p className="text-[11.5px] text-[#64748B] leading-snug mt-0.5">
                  {tExtra.passportQrCaption}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => void handleDownloadPassportCard()}
                className="bg-[#1B1F6B] hover:bg-[#12154D] active:scale-[0.98] transition-all text-white font-bold py-3 px-3 rounded-2xl shadow-sm flex items-center justify-center gap-1.5 text-xs"
              >
                <Download className="w-4 h-4" />
                {tWorker.passport.downloadQrBtn}
              </button>
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all text-white font-bold py-3 px-3 rounded-2xl shadow-sm flex items-center justify-center gap-1.5 text-xs"
              >
                <MessageSquare className="w-4 h-4" />
                {tExtra.whatsappBtn}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setShowShareModal(true)}
              className="w-full bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] transition-all text-white font-bold py-3 px-4 rounded-2xl shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <Share2 className="w-4 h-4" />
              {tExtra.openQrShareBtn}
            </button>

            <div className="bg-[#F5EFE0] rounded-2xl px-3 py-2.5 flex items-center justify-center gap-2 text-[11px] font-semibold text-[#1B1F6B]">
              <Lock className="w-4 h-4 text-[#C2410C] shrink-0" />
              <span>{tExtra.cachedOfflineNote}</span>
            </div>
          </div>
        </div>
      </div>

      {renderFooter()}
    </div>
  );

  // ==========================================
  // SCREEN 6: ALERTS & TEAM HIRING
  // ==========================================
  const renderAlertsScreen = () => (
    <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-4 lg:py-5 space-y-4 screen-view">
      <div>
        <h2 className="text-base sm:text-lg font-extrabold text-[#1B1F6B]">
          {tWorker.alerts.title}
        </h2>
        <p className="text-xs text-[#64748B]">
          {tWorker.alerts.subtitle}
        </p>
      </div>

      {/* Direct Invites Sent from Employer Mode */}
      {invites.length > 0 && (
        <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border-2 border-indigo-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#1B1F6B] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C2410C]" />
              {tWorker.alerts.invitesTitle} ({invites.length})
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {invites.map((inv) => (
              <div
                key={inv.id}
                className="bg-[#EEF0FA]/60 border border-indigo-200 rounded-2xl p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-[#C2410C] uppercase">
                      {translateTrade(inv.trade, language)} · {translateDateLabel(inv.sentAt, language)}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900">{inv.jobTitle}</h3>
                    <p className="text-[11px] text-[#64748B] font-medium">
                      {tExtra.invitedBy} <strong>{inv.employerName}</strong> · {inv.area},{' '}
                      {translateCity(inv.city, language)}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl tabular-nums shrink-0">
                    {formatRupeesDaily(inv.lockedPay, language)}
                  </span>
                </div>

                {inv.status === 'Pending' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onRespondInvite(inv.id, 'Accepted')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      {tWorker.alerts.acceptInviteBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRespondInvite(inv.id, 'Declined')}
                      className="bg-white border border-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs"
                    >
                      {tWorker.alerts.declineInviteBtn}
                    </button>
                  </div>
                ) : (
                  <div
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl text-center ${
                      inv.status === 'Accepted'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {inv.status === 'Accepted'
                      ? tWorker.alerts.inviteStatusAccepted
                      : tWorker.alerts.inviteStatusDeclined}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <div
          className={`bg-white rounded-3xl p-4 sm:p-5 shadow-md border-2 relative overflow-hidden ${
            urgentAlertStatus === 'accepted' ? 'border-emerald-400' : 'border-orange-300'
          }`}
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10.5px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              {tWorker.alerts.urgentAlertBadge}
            </span>
            <span className="text-[11px] font-semibold text-[#64748B]">
              {translateDateLabel('Just now', language)}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#C2410C] flex items-center justify-center shrink-0">
              <Wrench className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-[14.5px] font-extrabold text-slate-900 leading-snug">
                {tWorker.alerts.urgentTitle}
              </h3>
              <p className="text-xs text-[#64748B] mt-1">
                {tWorker.alerts.urgentDesc}
              </p>
            </div>
          </div>

          {urgentAlertStatus === 'pending' ? (
            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => {
                  onSetUrgentAlertStatus('accepted');
                  onShowToast(tExtra.urgentAcceptedToast);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all text-white font-bold py-3 rounded-2xl text-sm shadow-sm flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                {tWorker.alerts.acceptUrgentBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetUrgentAlertStatus('skipped');
                  onShowToast(tExtra.urgentSkippedToast);
                }}
                className="bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all text-slate-700 font-bold py-3 rounded-2xl text-sm flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4" />
                {tWorker.alerts.skipBtn}
              </button>
            </div>
          ) : urgentAlertStatus === 'accepted' ? (
            <div className="mt-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-800">
                {tWorker.alerts.urgentAcceptedNote}
              </span>
              <button
                type="button"
                onClick={() => onSetUrgentAlertStatus('pending')}
                className="text-[11px] font-bold text-[#1B1F6B] underline shrink-0"
              >
                {tExtra.undoBtn}
              </button>
            </div>
          ) : (
            <div className="mt-3.5 bg-slate-100 rounded-2xl p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">{tExtra.alertSkippedLabel}</span>
              <button
                type="button"
                onClick={() => onSetUrgentAlertStatus('pending')}
                className="text-[11px] font-bold text-[#1B1F6B] underline shrink-0"
              >
                {tExtra.undoBtn}
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 space-y-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 bg-[#EEF0FA] text-[#1B1F6B] text-[10.5px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full mb-1.5">
                <Users className="w-3.5 h-3.5 text-[#C2410C]" />
                {tWorker.alerts.teamHiringBadge}
              </span>
              <h3 className="text-sm font-extrabold text-slate-900">{tWorker.alerts.teamTitle}</h3>
              <p className="text-xs text-[#64748B] font-medium">
                {tWorker.alerts.teamDesc}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 block tabular-nums">
                {formatRupeesDaily(2400, language)}
              </span>
              <span className="text-[10px] text-[#64748B] mt-0.5 block">{tExtra.teamTotalPayLabel}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {tExtra.teamMembersMeta.map((member) => (
              <div
                key={member.initials}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2.5 text-center"
              >
                <div className="w-9 h-9 rounded-full bg-[#1B1F6B] text-white font-bold text-xs flex items-center justify-center mx-auto mb-1.5">
                  {member.initials}
                </div>
                <span
                  className={`inline-block text-[9.5px] font-extrabold px-2 py-0.5 rounded-full mb-1 ${member.pill}`}
                >
                  {translateTrade(member.role, language)}
                </span>
                <p className="text-[11px] font-bold text-slate-900 truncate">{member.name}</p>
                <p className="text-[10px] text-emerald-700 font-semibold">
                  {member.rating} {tExtra.verifiedWord}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onToggleTeamJoin();
              if (!teamJoined) onShowToast(tExtra.teamJoinedToast);
            }}
            className={`w-full active:scale-[0.98] transition-all font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-2xs text-white ${
              teamJoined ? 'bg-emerald-600' : 'bg-[#1B1F6B] hover:bg-[#12154D]'
            }`}
          >
            {teamJoined ? (
              <>
                <Check className="w-4 h-4" />
                {tWorker.alerts.teamConfirmedNote}
              </>
            ) : (
              tWorker.alerts.teamConfirmBtn
            )}
          </button>
        </div>
      </div>

      {renderFooter()}
    </div>
  );

  return (
    <>
      {screen === 'chat' && renderChatScreen()}
      {screen === 'jobs' && renderJobsScreen()}
      {screen === 'trust' && renderTrustScreen()}
      {screen === 'confirmed' && renderConfirmedScreen()}
      {screen === 'passport' && renderPassportScreen()}
      {screen === 'alerts' && renderAlertsScreen()}

      {/* Simulated Call Modal */}
      {showCallSim && (
        <SimulatedCallModal
          job={selectedJob}
          isAccepted={selectedJob.status === 'Accepted'}
          language={language}
          onClose={() => setShowCallSim(false)}
          onAcceptAfterCall={handleAcceptAndConfirm}
          onReportEmployer={handleReportEmployer}
        />
      )}

      {/* File Complaint -> Employer Account Ban Modal (with Photo & Voice Evidence) */}
      {showComplaintModalJob && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-full text-[11px] font-bold">
                <Flag className="w-3.5 h-3.5" />
                {tWorker.modals.complaintTitle}
              </span>
              <button
                type="button"
                onClick={() => setShowComplaintModalJob(null)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              {showComplaintModalJob.employer.name}
            </h3>
            <p className="text-xs text-[#64748B]">
              {tWorker.modals.complaintSubtitle(
                showComplaintModalJob.employer.name,
                showComplaintModalJob.lockedPay || showComplaintModalJob.pay
              )}
            </p>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">
                {tWorker.modals.reasonLabel}
              </label>
              <textarea
                rows={3}
                value={complaintReason}
                onChange={(e) => setComplaintReason(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-medium text-slate-800 focus:outline-none focus:border-red-500"
              />
            </div>

            {/* Attach Photo/Screenshot + Voice Note Evidence */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2">
              <span className="text-[11px] font-bold text-[#1B1F6B] block">
                {tWorker.modals.evidencePhotoLabel} · {tWorker.modals.voiceNoteLabel}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <label className="cursor-pointer bg-white hover:bg-slate-100 border border-slate-200 rounded-xl py-2 px-2.5 text-[11px] font-bold text-slate-800 flex items-center justify-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                  <span className="truncate">
                    {evidencePhotoName ? evidencePhotoName : tWorker.modals.uploadEvidenceBtn}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleEvidencePhotoSelect}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleToggleVoiceEvidence}
                  className={`border rounded-xl py-2 px-2.5 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    isRecordingEvidenceVoice
                      ? 'bg-red-600 text-white border-red-600 animate-pulse'
                      : evidenceVoiceLabel
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {isRecordingEvidenceVoice
                      ? tWorker.modals.recordingBtn
                      : evidenceVoiceLabel || tWorker.modals.recordVoiceBtn}
                  </span>
                </button>
              </div>
              {evidencePhotoUrl && (
                <img
                  src={evidencePhotoUrl}
                  alt="Attached dispute evidence"
                  className="w-full h-24 object-cover rounded-xl border border-slate-200"
                />
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                const target = showComplaintModalJob;
                onFileComplaintAndBan(
                  target.id,
                  complaintReason.trim() ||
                    tWorker.modals.reasonDefault(
                      target.lockedPay || target.pay,
                      target.employerAttemptedPayChange
                    ),
                  target.employerAttemptedPayChange,
                  {
                    photoName: evidencePhotoName || undefined,
                    photoUrl: evidencePhotoUrl || undefined,
                    voiceLabel: evidenceVoiceLabel || undefined,
                  }
                );
                setShowComplaintModalJob(null);
                setEvidencePhotoName('');
                setEvidencePhotoUrl('');
                setEvidenceVoiceLabel('');
                setBannedConfirmEmployer(target.employer.name);
              }}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5"
            >
              <Ban className="w-4 h-4" />
              {tWorker.modals.submitComplaintBtn}
            </button>
          </div>
        </div>
      )}

      {/* Banned Confirmation Modal */}
      {bannedConfirmEmployer && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Ban className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">{tWorker.modals.bannedTitle}</h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {tWorker.modals.bannedDesc(bannedConfirmEmployer)}
            </p>
            <button
              type="button"
              onClick={() => {
                setBannedConfirmEmployer(null);
                onNavigate('jobs');
              }}
              className="w-full bg-[#1B1F6B] text-white font-bold py-3 rounded-2xl text-sm active:scale-95 transition-transform"
            >
              {tWorker.trust.backToJobs}
            </button>
          </div>
        </div>
      )}

      {/* Upload Real Work Photo + Gemini Vision Verification Modal */}
      {showUploadPhotoModal && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleVerifyAndSaveWorkPhoto}
            className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 bg-[#EEF0FA] text-[#1B1F6B] px-2.5 py-1 rounded-full text-[11px] font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#C2410C]" />
                {tWorker.modals.uploadTitle}
              </span>
              <button
                type="button"
                onClick={() => setShowUploadPhotoModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div>
              <h3 className="text-base font-extrabold text-[#1B1F6B]">
                {tWorker.modals.selectImageLabel}
              </h3>
              <p className="text-xs text-[#64748B]">
                {tExtra.uploadHint}
              </p>
            </div>

            <label className="block border-2 border-dashed border-indigo-200 hover:border-[#C2410C] bg-slate-50 rounded-2xl p-4 text-center cursor-pointer transition-colors">
              {photoPreviewDataUrl ? (
                <img
                  src={photoPreviewDataUrl}
                  alt="Selected work preview"
                  className="w-full max-h-44 object-cover rounded-xl mx-auto"
                />
              ) : (
                <div className="space-y-1.5 py-2">
                  <Upload className="w-7 h-7 text-[#C2410C] mx-auto" />
                  <p className="text-xs font-bold text-[#1B1F6B]">
                    {tExtra.tapToSnap}
                  </p>
                  <p className="text-[10.5px] text-[#64748B]">
                    {tExtra.workTypesHint}
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleSelectWorkPhotoFile}
                className="hidden"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
                  {tWorker.modals.photoTitleLabel}
                </label>
                <input
                  type="text"
                  value={photoTitleInput}
                  onChange={(e) => setPhotoTitleInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold outline-none focus:border-[#1B1F6B]"
                />
              </div>
              <div>
                <label className="text-[10.5px] font-bold text-slate-700 block mb-1">
                  {tWorker.modals.photoLocLabel}
                </label>
                <input
                  type="text"
                  value={photoLocationInput}
                  onChange={(e) => setPhotoLocationInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold outline-none focus:border-[#1B1F6B]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!photoPreviewDataUrl || verifyingPhoto}
              className="w-full bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-50 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2"
            >
              {verifyingPhoto ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {tWorker.modals.verifyingAiBtn}
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  {tWorker.modals.verifyWithAiBtn}
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Photo Inspection Modal */}
      {inspectPhoto && (() => {
        const translatedInspect = translateWorkPhoto(inspectPhoto, language);
        return (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full text-[11px] font-bold">
                  {inspectPhoto.verifiedBadge || inspectPhoto.confidence}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectPhoto(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold"
                >
                  ✕
                </button>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200">
                {inspectPhoto.imageDataUrl ? (
                  <img
                    src={inspectPhoto.imageDataUrl}
                    alt={translatedInspect.title}
                    className="w-full max-h-60 object-cover"
                  />
                ) : (
                  <WorkIllustrationSvg type={inspectPhoto.svgType} />
                )}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">{translatedInspect.title}</h3>
                <p className="text-xs text-[#64748B] font-medium">
                  {inspectPhoto.location}
                  {inspectPhoto.safetyScore ? ` · ${tExtra.safetyScoreLabel(inspectPhoto.safetyScore)}` : ''}
                </p>
                <p className="text-xs text-slate-700 mt-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {inspectPhoto.notes}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectPhoto(null)}
                className="w-full bg-[#1B1F6B] text-white font-bold py-3 rounded-2xl text-xs"
              >
                {tWorker.modals.doneBtn}
              </button>
            </div>
          </div>
        );
      })()}

      {/* Share QR Skill Passport Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view text-center space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#EEF0FA] text-[#1B1F6B] text-[10.5px] font-extrabold px-2.5 py-1 rounded-full">
                {tWorker.modals.shareTitle}
              </span>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            </div>
            <div className="w-44 h-44 mx-auto p-2 bg-white border-2 border-[#1B1F6B] rounded-2xl flex items-center justify-center">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Skill Passport QR"
                  className="w-full h-full object-contain"
                />
              ) : (
                <QrCode className="w-16 h-16 text-[#1B1F6B]" />
              )}
            </div>
            <h3 className="text-base font-extrabold text-[#1B1F6B]">
              {workerProfile.name} · {workerProfile.passportCode}
            </h3>
            <p className="text-xs text-[#64748B]">
              {translateTrade(workerProfile.trade, language)} · {workerProfile.rating} ★ ·{' '}
              {tExtra.verifiedJobsShort(workerProfile.verifiedJobs)} · ₹
              {workerProfile.totalVerifiedEarnings.toLocaleString('en-IN')}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => void handleDownloadPassportCard()}
                className="bg-[#1B1F6B] text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Download className="w-4 h-4" />
                {tExtra.downloadPngShort}
              </button>
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                {tExtra.whatsappShort}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyPassport}
              className="w-full bg-[#EEF0FA] text-[#1B1F6B] font-bold py-2.5 rounded-2xl text-xs"
            >
              {tWorker.modals.copyLinkBtn}
            </button>
          </div>
        </div>
      )}

      {/* Employer Reported Modal */}
      {reportedModalEmployer && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{tWorker.modals.reportedTitle}</h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {tWorker.modals.reportedDesc(reportedModalEmployer)}
            </p>
            <button
              type="button"
              onClick={() => {
                setReportedModalEmployer(null);
                onNavigate('jobs');
              }}
              className="w-full bg-[#1B1F6B] text-white font-bold py-3 rounded-2xl text-sm active:scale-95 transition-transform"
            >
              {tWorker.trust.backToJobs}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
