export type TradeType = 'Electrician' | 'Plumber' | 'Painter' | 'Mason' | 'Helper';

export type AppMode = 'worker' | 'employer';

export type EmployerSubMode = 'homeowner' | 'contractor';

export type WorkerScreen = 'chat' | 'jobs' | 'trust' | 'confirmed' | 'passport' | 'alerts';

export type JobStatus = 'Open' | 'Accepted' | 'Reported' | 'Banned';

export type RadiusOption = 2 | 5 | 10 | 0;

export interface ScamCheckItem {
  label: string;
  passed: boolean;
  detail: string;
}

export interface EmployerInfo {
  name: string;
  verified: boolean;
  rating: number;
  jobsPosted: number;
  memberSince: string;
  phone: string;
  phoneTel: string;
  verificationMethod?: string;
  documentVerified?: boolean;
  documentLabel?: string;
  trustScore?: number;
  disputeCount?: number;
  disputeHistoryNote?: string;
  unverifiedReasons?: string[];
  scamChecks: ScamCheckItem[];
}

export interface AcceptedWorkerInfo {
  name: string;
  passportCode: string;
  rating: number;
  acceptedAt: string;
}

export interface JobListing {
  id: string;
  title: string;
  trade: TradeType;
  city: string;
  area: string;
  lat: number;
  lng: number;
  distanceKm: number;
  distanceLabel: string;
  pay: number;
  payLabel: string;
  marketRate: string;
  wageStatus: 'Fair rate' | 'Below market';
  isFair: boolean;
  timing: string;
  duration: string;
  crewSize: number;
  subMode: EmployerSubMode;
  verificationTag: string;
  asksAdvanceFee: boolean;
  status: JobStatus;
  wageLocked?: boolean;
  lockedPay?: number;
  employerAttemptedPayChange?: number;
  acceptedBy?: AcceptedWorkerInfo & { uid?: string };
  postedByEmployer?: boolean;
  ownerUid?: string;
  siteCheckIn?: {
    status: 'Pending' | 'Checked-In' | 'Verified';
    otp?: string;
    checkedInAt?: string;
    distanceMeters?: number;
  };
  upiReceipt?: {
    status: 'Unpaid' | 'Paid';
    txnId?: string;
    amountPaid?: number;
    paidAt?: string;
  };
  employer: EmployerInfo;
}

export interface EmployerComplaint {
  id: string;
  jobId: string;
  jobTitle: string;
  employerName: string;
  employerPhone: string;
  reason: string;
  lockedPay: number;
  attemptedPay?: number;
  createdAt: string;
  resolution: 'Employer Account Banned';
  evidencePhotoName?: string;
  evidencePhotoUrl?: string;
  evidenceVoiceLabel?: string;
}

export interface WorkPhoto {
  id: string;
  title: string;
  location: string;
  confidence: string;
  notes: string;
  svgType: 'db' | 'fan' | 'switch' | 'led';
  trade?: TradeType;
  safetyScore?: number;
  verifiedBadge?: string;
  imageDataUrl?: string;
  photoSource?: 'gemini-vision' | 'sample' | 'local-fallback';
}

export interface WorkerSkill {
  name: string;
  badge: string;
  type: 'ai' | 'peer';
}

export interface WorkHistoryItem {
  id: string;
  jobId?: string;
  jobTitle: string;
  employerName: string;
  area: string;
  city: string;
  trade: TradeType;
  dateLabel: string;
  duration: string;
  lockedDailyPay: number;
  totalEarnings: number;
  paymentStatus: 'Paid via UPI' | 'Wage Locked';
  upiReceiptId?: string;
  employerRating?: number;
  employerReview?: string;
}

export interface WorkerProfile {
  name: string;
  passportCode: string;
  trade: TradeType;
  area: string;
  experience: string;
  rating: number;
  verifiedJobs: number;
  totalVerifiedEarnings: number;
  skills: WorkerSkill[];
  workPhotos: WorkPhoto[];
  workHistory: WorkHistoryItem[];
  acceptedJobTitles: string[];
}

export interface DirectoryWorker {
  id: string;
  name: string;
  passportCode: string;
  trade: TradeType;
  city: string;
  area: string;
  experience: string;
  rating: number;
  verifiedJobs: number;
  dailyRate: number;
  availability: string;
  phone: string;
  skills: string[];
  aiVerifiedBadge: string;
}

export interface JobInvite {
  id: string;
  jobId: string;
  jobTitle: string;
  trade: TradeType;
  employerName: string;
  workerId: string;
  workerName: string;
  workerPassportCode: string;
  area: string;
  city: string;
  lockedPay: number;
  timing: string;
  sentAt: string;
  status: 'Pending' | 'Accepted' | 'Declined';
}

export type SortOption = 'distance' | 'pay-high' | 'fair-first';

export type LanguageCode = 'en-IN' | 'hi-IN' | 'kn-IN' | 'ta-IN' | 'te-IN' | 'mr-IN';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  shortLabel: string;
}

export type GpsState = 'prompt' | 'granted' | 'skipped';

export interface SearchCenter {
  lat: number;
  lng: number;
  label: string;
  source: 'gps' | 'voice' | 'city';
}

export interface VoiceFilter {
  rawPrompt: string;
  extractedName?: string;
  trade: TradeType | '';
  area: string;
  city: string;
  timing: string;
  sortBy: SortOption;
  nearbyOnly?: boolean;
  radiusKm?: RadiusOption;
}

export interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'local';
  timestamp: string;
  extracted?: {
    workerName?: string;
    trade?: string;
    location?: string;
    radiusKm?: number;
  };
  matchCount?: number;
  recommendedJobId?: string;
}

export interface AuthUserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: AppMode;
  passportCode: string;
  preferredLanguage: LanguageCode;
}

export interface JobChatMessage {
  id: string;
  jobId: string;
  senderUid: string;
  senderName: string;
  senderRole: AppMode;
  originalText: string;
  sourceLang: LanguageCode;
  translations: Partial<Record<LanguageCode, string>>;
  createdAtLabel: string;
}

export interface PublicPassportView {
  passportCode: string;
  name: string;
  trade: TradeType;
  area: string;
  experience: string;
  rating: number;
  verifiedJobs: number;
  totalVerifiedEarnings: number;
  verifiedPhotosCount: number;
  topBadge?: string;
}

