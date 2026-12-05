import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Home,
  ShieldCheck,
  AlertTriangle,
  Users,
  Calendar,
  MapPin,
  IndianRupee,
  Phone,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  BadgeCheck,
  Sparkles,
  Lock,
  Ban,
  KeyRound,
  UserSearch,
  Send,
  Star,
  Award,
  FileCheck2,
  Upload,
  Camera,
  Mic,
  MessageSquare,
  Receipt,
} from 'lucide-react';
import {
  DirectoryWorker,
  EmployerComplaint,
  EmployerSubMode,
  JobChatMessage,
  JobInvite,
  JobListing,
  LanguageCode,
  TradeType,
} from '../types';
import {
  computeEmployerTrustScore,
  evaluateWage,
  getAreaCoords,
  METROPOLITAN_CITIES,
  TRADE_BENCHMARKS,
  TRADES,
} from '../data/kaamData';
import {
  EMPLOYER_TRANSLATIONS,
  EmployerPreset,
  formatRupeesDaily,
  translateAvailability,
  translateCity,
  translateDuration,
  translateJobStatus,
  translateSubMode,
  translateTiming,
  translateTrade,
  translateVerificationTag,
  translateWageStatus,
} from '../data/i18n';
import { SearchGroundingCard } from './SearchGroundingCard';
import { TranslatedJobChat } from './TranslatedJobChat';

interface EmployerModeProps {
  jobs: JobListing[];
  workers: DirectoryWorker[];
  invites: JobInvite[];
  complaints: EmployerComplaint[];
  bannedEmployers: string[];
  onPostJob: (job: JobListing) => void;
  onSendInvite: (worker: DirectoryWorker, job: JobListing) => void;
  onAttemptWageChange: (jobId: string, attemptedPay: number) => void;
  onVerifySiteCheckIn: (jobId: string) => void;
  onMarkJobPaid: (jobId: string) => void;
  jobMessages: Record<string, JobChatMessage[]>;
  onSendJobMessage: (jobId: string, msg: JobChatMessage) => void;
  employerLanguage: LanguageCode;
  onSwitchToWorkerJobs: () => void;
  onOpenLiveVoice: () => void;
}

export const EmployerMode: React.FC<EmployerModeProps> = ({
  jobs,
  workers,
  invites,
  complaints,
  bannedEmployers,
  onPostJob,
  onSendInvite,
  onAttemptWageChange,
  onVerifySiteCheckIn,
  onMarkJobPaid,
  jobMessages,
  onSendJobMessage,
  employerLanguage,
  onSwitchToWorkerJobs,
  onOpenLiveVoice,
}) => {
  const tEmp = EMPLOYER_TRANSLATIONS[employerLanguage];
  const homeownerPresets = tEmp.presets.homeowner;
  const contractorPresets = tEmp.presets.contractor;

  const [subMode, setSubMode] = useState<EmployerSubMode>('homeowner');
  const [mobileTab, setMobileTab] = useState<'post' | 'workers' | 'listings'>('post');
  const [rightPanelTab, setRightPanelTab] = useState<'listings' | 'workers'>('listings');
  const [openChatJobId, setOpenChatJobId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('Switchboard Repair');
  const [trade, setTrade] = useState<TradeType>('Electrician');
  const [city, setCity] = useState('Pune');
  const [area, setArea] = useState('Kothrud');
  const [pay, setPay] = useState<number>(850);
  const [duration, setDuration] = useState('1 day');
  const [crewSize, setCrewSize] = useState<number>(3);
  const [employerName, setEmployerName] = useState('Mrs. Kulkarni');
  const [phone, setPhone] = useState('+91 98230 55112');
  const [timing, setTiming] = useState('Tomorrow, 9:30 AM');
  const [asksAdvanceFee, setAsksAdvanceFee] = useState(false);

  // Explicit Verification + Document/Photo Check states
  const [otpInput, setOtpInput] = useState('4821');
  const [rwaName, setRwaName] = useState('Kothrud Sahyadri Co-op Housing');
  const [gstinInput, setGstinInput] = useState('27AABCU9603R1ZM');
  const [homeownerVerified, setHomeownerVerified] = useState(true);
  const [contractorVerified, setContractorVerified] = useState(true);
  const [docFileName, setDocFileName] = useState('RWA_GatePass_ID_Check.jpg');
  const [docPreviewUrl, setDocPreviewUrl] = useState<string | null>(null);
  const [docVerified, setDocVerified] = useState(true);

  // Find Verified Workers Nearby filters
  const [workerTradeFilter, setWorkerTradeFilter] = useState<TradeType | ''>('');
  const [workerCityFilter, setWorkerCityFilter] = useState<string>('');
  const [minRatingFilter, setMinRatingFilter] = useState<number>(0);
  const [minPassportJobs, setMinPassportJobs] = useState<number>(0);
  const [workerSearch, setWorkerSearch] = useState('');
  const [inviteModalWorker, setInviteModalWorker] = useState<DirectoryWorker | null>(null);
  const [selectedInviteJobId, setSelectedInviteJobId] = useState<string>('');

  const prevLangRef = useRef<LanguageCode>(employerLanguage);

  useEffect(() => {
    const prevLang = prevLangRef.current;
    if (prevLang === employerLanguage) return;
    prevLangRef.current = employerLanguage;

    const prevDict = EMPLOYER_TRANSLATIONS[prevLang];
    const nextDict = EMPLOYER_TRANSLATIONS[employerLanguage];
    const prevAllPresets = [...prevDict.presets.homeowner, ...prevDict.presets.contractor];
    const nextAllPresets = [...nextDict.presets.homeowner, ...nextDict.presets.contractor];
    const matchedIdx = prevAllPresets.findIndex((p) => p.title === title);
    if (matchedIdx !== -1 && nextAllPresets[matchedIdx]) {
      setTitle(nextAllPresets[matchedIdx].title);
      setDuration(nextAllPresets[matchedIdx].duration);
    }
  }, [employerLanguage, title]);

  const isCurrentEmployerBanned = bannedEmployers.some(
    (b) => b.toLowerCase() === employerName.trim().toLowerCase()
  );

  const handleSubModeChange = (mode: EmployerSubMode) => {
    setSubMode(mode);
    if (mode === 'homeowner') {
      const p = homeownerPresets[0];
      setTitle(p.title);
      setTrade(p.trade);
      setPay(p.pay);
      setDuration(p.duration);
      setCrewSize(1);
      setEmployerName('Mrs. Kulkarni');
      setDocFileName('RWA_GatePass_ID_Check.jpg');
      setAsksAdvanceFee(false);
    } else {
      const p = contractorPresets[0];
      setTitle(p.title);
      setTrade(p.trade);
      setPay(p.pay);
      setDuration(p.duration);
      setCrewSize(p.crewSize ?? 3);
      setEmployerName('Patil Infra Contractors');
      setDocFileName('GST_Trade_License_Photo.jpg');
      setAsksAdvanceFee(false);
    }
  };

  const applyPreset = (p: EmployerPreset) => {
    setTitle(p.title);
    setTrade(p.trade);
    setPay(p.pay);
    setDuration(p.duration);
    if (typeof p.crewSize === 'number') {
      setCrewSize(p.crewSize);
    }
  };

  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocFileName(file.name);
    setDocVerified(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDocPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const wageCheck = evaluateWage(trade, Number(pay) || 0);
  const effectiveCrew = subMode === 'contractor' ? Math.max(1, crewSize) : 1;
  const acceptedCount = jobs.filter((j) => j.status === 'Accepted').length;
  const isVerifiedFlowComplete =
    !asksAdvanceFee && (subMode === 'homeowner' ? homeownerVerified : contractorVerified);

  const openEligibleJobs = useMemo(
    () =>
      jobs.filter(
        (j) =>
          j.status === 'Open' &&
          !j.asksAdvanceFee &&
          j.employer.verified &&
          !bannedEmployers.some((b) => b.toLowerCase() === j.employer.name.toLowerCase())
      ),
    [jobs, bannedEmployers]
  );

  const filteredWorkers = useMemo(() => {
    return workers.filter((w) => {
      if (workerTradeFilter && w.trade !== workerTradeFilter) return false;
      if (workerCityFilter && w.city !== workerCityFilter) return false;
      if (minRatingFilter > 0 && w.rating < minRatingFilter) return false;
      if (minPassportJobs > 0 && w.verifiedJobs < minPassportJobs) return false;
      if (workerSearch.trim()) {
        const q = workerSearch.trim().toLowerCase();
        const hay = `${w.name} ${w.passportCode} ${w.trade} ${w.area} ${w.city} ${w.skills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [workers, workerTradeFilter, workerCityFilter, minRatingFilter, minPassportJobs, workerSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCurrentEmployerBanned) return;

    const numericPay = Math.max(100, Number(pay) || 0);
    const wageEval = evaluateWage(trade, numericPay);
    const cleanTel = phone.replace(/[^+\d]/g, '') || '+919823055112';
    const isVerified = isVerifiedFlowComplete;
    const isDocChecked = isVerified && docVerified;
    const coords = getAreaCoords(area.trim() || 'Kothrud', city.trim() || 'Pune');
    const jobsPostedCount = isVerified ? (subMode === 'contractor' ? 19 : 6) : 0;
    const ratingVal = isVerified ? (isDocChecked ? 4.9 : 4.6) : 2.2;

    const newJob: JobListing = {
      id: `job-${Date.now()}`,
      title: title.trim() || `${trade} work`,
      trade,
      city: city.trim() || 'Pune',
      area: area.trim() || 'Kothrud',
      lat: coords.lat,
      lng: coords.lng,
      distanceKm: 1.4,
      distanceLabel: '1.4 km',
      pay: numericPay,
      payLabel: `Rs ${numericPay}/day`,
      marketRate: wageEval.marketRate,
      wageStatus: wageEval.wageStatus,
      isFair: wageEval.isFair,
      timing: timing.trim() || 'Tomorrow, 9:30 AM',
      duration: duration.trim() || (subMode === 'homeowner' ? '1 day' : '5 days'),
      crewSize: effectiveCrew,
      subMode,
      verificationTag: isVerified
        ? subMode === 'homeowner'
          ? isDocChecked
            ? 'OTP, RWA & Photo ID Verified'
            : 'OTP & RWA Verified'
          : isDocChecked
          ? 'GSTIN & License Photo Verified'
          : 'GSTIN Verified'
        : 'Unverified',
      asksAdvanceFee,
      status: 'Open',
      wageLocked: false,
      postedByEmployer: true,
      employer: {
        name:
          employerName.trim() ||
          (subMode === 'homeowner' ? 'Verified Homeowner' : 'Verified Contractor'),
        verified: isVerified,
        rating: ratingVal,
        jobsPosted: jobsPostedCount,
        memberSince: isVerified ? '2024' : 'Nov 2026',
        phone: phone.trim() || '+91 98230 55112',
        phoneTel: cleanTel,
        verificationMethod: isVerified
          ? subMode === 'homeowner'
            ? `Aadhaar OTP (${otpInput || '4821'}) & RWA (${rwaName})`
            : `GSTIN ${gstinInput || '27AABCU9603R1ZM'} Verified`
          : 'Unverified employer account',
        documentVerified: isDocChecked,
        documentLabel: isDocChecked ? `Uploaded & Checked: ${docFileName}` : 'No KYC photo uploaded',
        disputeCount: asksAdvanceFee ? 1 : 0,
        disputeHistoryNote: asksAdvanceFee
          ? 'Flagged for advance-fee simulation check'
          : `0 disputes across ${jobsPostedCount} jobs`,
        trustScore: computeEmployerTrustScore({
          verified: isVerified,
          rating: ratingVal,
          jobsPosted: jobsPostedCount,
          asksAdvanceFee,
          documentVerified: isDocChecked,
          disputeCount: asksAdvanceFee ? 1 : 0,
        }),
        unverifiedReasons: asksAdvanceFee
          ? ['Asks advance fee', 'Unverified posting']
          : !isVerified
          ? ['KYC verification incomplete']
          : undefined,
        scamChecks: [
          {
            label: 'Identity & Document verified',
            passed: isVerified,
            detail: isVerified
              ? subMode === 'homeowner'
                ? `Aadhaar OTP, ${rwaName} & ${isDocChecked ? docFileName : 'ID'} verified`
                : `GSTIN ${gstinInput} & ${isDocChecked ? docFileName : 'license'} verified`
              : 'Verification not completed',
          },
          {
            label: 'Payment & Dispute history',
            passed: isVerified,
            detail: isVerified
              ? 'Wage Lock-In & UPI payout enabled · 0 disputes'
              : 'No verified payment history',
          },
          {
            label: 'No advance fee',
            passed: !asksAdvanceFee,
            detail: asksAdvanceFee
              ? 'Warning: Listing flagged for asking advance fee'
              : 'Zero-advance-fee assurance enabled',
          },
        ],
      },
    };

    onPostJob(newJob);
    setMobileTab('listings');
    setRightPanelTab('listings');
  };

  const openCount = jobs.filter(
    (j) =>
      j.status === 'Open' &&
      !bannedEmployers.some((b) => b.toLowerCase() === j.employer.name.toLowerCase())
  ).length;

  const showListings = mobileTab === 'listings' || rightPanelTab === 'listings';
  const showWorkers = mobileTab === 'workers' || rightPanelTab === 'workers';

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-4 lg:py-5 space-y-4 screen-view">
      {/* Desktop Summary Strip */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#64748B] block">
            {tEmp.summary.verifiedWorkersPool}
          </span>
          <strong className="text-xl font-extrabold text-[#1B1F6B] tabular-nums">{workers.length}</strong>
        </div>
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#64748B] block">
            {tEmp.summary.openMatchesSentInvites}
          </span>
          <strong className="text-xl font-extrabold text-[#C2410C] tabular-nums">
            {openCount} / {invites.length}
          </strong>
        </div>
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#64748B] block">
            {tEmp.summary.acceptedWageLocked}
          </span>
          <strong className="text-xl font-extrabold text-emerald-700 tabular-nums">{acceptedCount}</strong>
        </div>
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#64748B] block">
            {tEmp.summary.bannedAccounts}
          </span>
          <strong className="text-xl font-extrabold text-red-600 tabular-nums">{bannedEmployers.length}</strong>
        </div>
      </div>

      {/* Mobile Employer Section Tabs: Post Job | Find Workers | Active Listings */}
      <div className="lg:hidden grid grid-cols-3 gap-1 bg-slate-200/80 p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => setMobileTab('post')}
          className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${
            mobileTab === 'post'
              ? 'bg-white text-[#1B1F6B] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5 shrink-0" />
          {tEmp.tabs.postJob}
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('workers')}
          className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${
            mobileTab === 'workers'
              ? 'bg-white text-[#1B1F6B] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <UserSearch className="w-3.5 h-3.5 shrink-0" />
          {tEmp.tabs.workers} ({workers.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('listings')}
          className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${
            mobileTab === 'listings'
              ? 'bg-white text-[#1B1F6B] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>
            {tEmp.tabs.listings} ({jobs.length})
          </span>
        </button>
      </div>

      {/* Banned Employer Warning Banner (Shared Live Consequence + Dispute Evidence) */}
      {complaints.length > 0 && (
        <div className="bg-red-600 text-white rounded-3xl p-3.5 shadow-md border border-red-400 space-y-2">
          <div className="flex items-center gap-2">
            <Ban className="w-4 h-4 shrink-0" />
            <span className="text-xs font-extrabold uppercase tracking-wide">
              {tEmp.banBanner.title(complaints.length)}
            </span>
          </div>
          {complaints.slice(0, 3).map((c) => (
            <div key={c.id} className="bg-red-700/60 rounded-2xl p-2.5 text-[11px] text-red-50 space-y-1">
              <p className="leading-snug">
                <strong>{c.employerName}</strong> {tEmp.banBanner.bannedSuffix} {c.reason} ({c.jobTitle}).
              </p>
              {(c.evidencePhotoName || c.evidenceVoiceLabel) && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {c.evidencePhotoName && (
                    <span className="inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-lg text-[10px] font-bold">
                      <Camera className="w-3 h-3" />
                      {tEmp.banBanner.photoLabel} {c.evidencePhotoName}
                    </span>
                  )}
                  {c.evidenceVoiceLabel && (
                    <span className="inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-lg text-[10px] font-bold">
                      <Mic className="w-3 h-3" />
                      {c.evidenceVoiceLabel}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Live Voice Assistant Trigger for Employers (Mobile) */}
      <button
        type="button"
        onClick={onOpenLiveVoice}
        className="lg:hidden w-full bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] border border-indigo-200 font-bold py-2.5 px-3 rounded-2xl text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
      >
        <Sparkles className="w-4 h-4 text-[#C2410C]" />
        <span>{tEmp.liveVoiceBtn}</span>
      </button>

      {/* Responsive Desktop Side-by-Side Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Panel: Post Job & Stronger KYC Verification */}
        <div className={`${mobileTab === 'post' ? 'block' : 'hidden'} lg:block lg:col-span-5 space-y-3`}>
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Homeowner vs Contractor Sub-Mode Switcher */}
            <div className="bg-white rounded-3xl p-3.5 shadow-xs border border-slate-200/90 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#1B1F6B]">{tEmp.subMode.title}</span>
                <span className="text-[10.5px] font-semibold text-[#64748B]">
                  {subMode === 'homeowner' ? tEmp.subMode.homeownerDesc : tEmp.subMode.contractorDesc}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleSubModeChange('homeowner')}
                  className={`p-2.5 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                    subMode === 'homeowner'
                      ? 'bg-[#EEF0FA] border-[#1B1F6B] text-[#1B1F6B]'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      subMode === 'homeowner' ? 'bg-[#1B1F6B] text-white' : 'bg-white text-slate-500'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-tight">{tEmp.subMode.homeownerTitle}</p>
                    <p className="text-[10px] opacity-80 truncate">{tEmp.subMode.homeownerSub}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSubModeChange('contractor')}
                  className={`p-2.5 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                    subMode === 'contractor'
                      ? 'bg-[#EEF0FA] border-[#1B1F6B] text-[#1B1F6B]'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      subMode === 'contractor' ? 'bg-[#1B1F6B] text-white' : 'bg-white text-slate-500'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-tight">{tEmp.subMode.contractorTitle}</p>
                    <p className="text-[10px] opacity-80 truncate">{tEmp.subMode.contractorSub}</p>
                  </div>
                </button>
              </div>

              {/* Expanded Employer Verification Method + Document/Photo Check */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-[#1B1F6B] flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-[#C2410C]" />
                    {subMode === 'homeowner'
                      ? tEmp.kyc.homeownerTitle
                      : tEmp.kyc.contractorTitle}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isVerifiedFlowComplete && docVerified
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {isVerifiedFlowComplete && docVerified ? tEmp.kyc.fullVerified : tEmp.kyc.pending}
                  </span>
                </div>

                {subMode === 'homeowner' ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={rwaName}
                      onChange={(e) => setRwaName(e.target.value)}
                      placeholder={tEmp.kyc.rwaPlaceholder}
                      className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-slate-800"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={otpInput}
                        onChange={(e) => {
                          setOtpInput(e.target.value);
                          setHomeownerVerified(false);
                        }}
                        placeholder={tEmp.kyc.otpPlaceholder}
                        className="flex-1 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-slate-800 tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() => setHomeownerVerified(true)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                          homeownerVerified
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#1B1F6B] text-white'
                        }`}
                      >
                        {homeownerVerified ? tEmp.kyc.otpVerified : tEmp.kyc.verifyOtp}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={gstinInput}
                      onChange={(e) => {
                        setGstinInput(e.target.value.toUpperCase());
                        setContractorVerified(false);
                      }}
                      placeholder={tEmp.kyc.gstinPlaceholder}
                      className="flex-1 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-slate-800 uppercase tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => setContractorVerified(gstinInput.trim().length >= 8)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                        contractorVerified
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#1B1F6B] text-white'
                      }`}
                    >
                      {contractorVerified ? tEmp.kyc.gstinVerified : tEmp.kyc.verifyGstin}
                    </button>
                  </div>
                )}

                {/* Document & Site Photo Check */}
                <div className="bg-white border border-slate-200 rounded-xl p-2.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold text-slate-800 flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#1B1F6B]" />
                      {tEmp.kyc.docCheckTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDocVerified((v) => !v)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        docVerified
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {docVerified ? tEmp.kyc.photoChecked : tEmp.kyc.notUploaded}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="flex-1 cursor-pointer bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] rounded-lg px-2.5 py-1.5 text-[10.5px] font-bold flex items-center justify-center gap-1.5 transition-colors">
                      <Upload className="w-3 h-3 text-[#C2410C]" />
                      <span className="truncate">
                        {docVerified ? tEmp.kyc.uploadedPrefix(docFileName) : tEmp.kyc.uploadIdPrompt}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleDocumentUpload}
                        className="hidden"
                      />
                    </label>
                    {docPreviewUrl && (
                      <img
                        src={docPreviewUrl}
                        alt={tEmp.kyc.docCheckTitle}
                        className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-800 pt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{tEmp.kyc.zeroAdvanceNote}</span>
                </div>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-[#64748B] px-1">
                {subMode === 'homeowner' ? tEmp.presets.homeownerLabel : tEmp.presets.contractorLabel}
              </span>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {(subMode === 'homeowner' ? homeownerPresets : contractorPresets).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className="shrink-0 bg-white border border-slate-200 hover:border-[#1B1F6B] text-slate-800 text-[11px] font-semibold px-3 py-1.5 rounded-xl transition-colors"
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Details Form Card */}
            <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-200/90 space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  {tEmp.form.jobTitleLabel}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                  placeholder={tEmp.form.jobTitlePlaceholder}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {tEmp.form.tradeLabel}
                  </label>
                  <select
                    value={trade}
                    onChange={(e) => setTrade(e.target.value as TradeType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                  >
                    {TRADES.map((t) => (
                      <option key={t} value={t}>
                        {translateTrade(t, employerLanguage)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {tEmp.form.payPerDayLabel}
                  </label>
                  <input
                    type="number"
                    min={200}
                    max={5000}
                    step={50}
                    value={pay}
                    onChange={(e) => setPay(Number(e.target.value))}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 tabular-nums focus:outline-none focus:border-[#1B1F6B]"
                  />
                </div>
              </div>

              {/* Real-time Fair-Wage Benchmark Check */}
              <div
                className={`rounded-2xl p-2.5 border flex items-center justify-between text-[11px] ${
                  wageCheck.isFair
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  {wageCheck.isFair ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" />
                  )}
                  <span>{translateWageStatus(wageCheck.wageStatus, employerLanguage)}</span>
                </div>
                <span className="font-semibold">
                  {tEmp.form.rateSuffix(
                    translateTrade(trade, employerLanguage),
                    TRADE_BENCHMARKS[trade].marketRange
                  )}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {tEmp.form.areaLabel}
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                    placeholder={tEmp.form.areaPlaceholder}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {tEmp.form.cityLabel}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                    placeholder={tEmp.form.cityPlaceholder}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {tEmp.form.durationLabel}
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                  />
                </div>
                {subMode === 'contractor' ? (
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      {tEmp.form.crewSizeLabel}
                    </label>
                    <select
                      value={crewSize}
                      onChange={(e) => setCrewSize(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                    >
                      {[2, 3, 4, 5, 6, 8].map((n) => (
                        <option key={n} value={n}>
                          {tEmp.form.crewOptionLabel(n, n * (Number(pay) || 0))}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      {tEmp.form.reportingTimeLabel}
                    </label>
                    <input
                      type="text"
                      value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {subMode === 'homeowner' ? tEmp.form.homeownerNameLabel : tEmp.form.contractorFirmLabel}
                  </label>
                  <input
                    type="text"
                    value={employerName}
                    onChange={(e) => setEmployerName(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">
                    {tEmp.form.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-[#1B1F6B]"
                  />
                </div>
              </div>

              {/* Optional Scam Guardrail Test Toggle */}
              <label className="flex items-center gap-2.5 bg-amber-50/70 border border-amber-200/80 rounded-2xl p-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={asksAdvanceFee}
                  onChange={(e) => setAsksAdvanceFee(e.target.checked)}
                  className="w-4 h-4 accent-[#C2410C] rounded"
                />
                <span className="text-[11px] font-semibold text-amber-900 leading-tight">
                  {tEmp.form.simulateAdvanceFlag}
                </span>
              </label>
            </div>

            {isCurrentEmployerBanned ? (
              <div className="bg-red-50 border border-red-300 text-red-800 rounded-2xl p-3 text-xs font-bold flex items-center gap-2">
                <Ban className="w-4 h-4 text-red-600 shrink-0" />
                <span>{tEmp.form.bannedPostingAlert(employerName)}</span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] transition-all text-white font-bold py-3.5 px-5 rounded-2xl shadow-lg shadow-orange-900/20 flex items-center justify-center gap-2 text-sm"
              >
                <PlusCircle className="w-4 h-4" />
                {tEmp.form.postJobBtn}
              </button>
            )}
          </form>

          {/* Live Google Search Wage Benchmark Verification (Mobile under form) */}
          <div className="lg:hidden">
            <SearchGroundingCard
              trade={trade}
              city={city}
              area={area}
              pay={pay}
              language={employerLanguage}
              defaultQuery={tEmp.form.defaultGroundingQuery(
                translateTrade(trade, employerLanguage),
                area ? `${area}, ${translateCity(city, employerLanguage)}` : translateCity(city, employerLanguage)
              )}
              compactTitle={tEmp.form.searchGroundingTitle}
            />
          </div>
        </div>

        {/* Right Panel: Find Verified Workers Nearby OR Active Listings */}
        <div
          className={`${
            showListings || showWorkers ? 'block' : 'hidden'
          } lg:block lg:col-span-7 space-y-4`}
        >
          <div className="hidden lg:block">
            <SearchGroundingCard
              trade={trade}
              city={city}
              area={area}
              pay={pay}
              language={employerLanguage}
              defaultQuery={tEmp.form.defaultGroundingQuery(
                translateTrade(trade, employerLanguage),
                area ? `${area}, ${translateCity(city, employerLanguage)}` : translateCity(city, employerLanguage)
              )}
              compactTitle={tEmp.form.searchGroundingTitle}
            />
          </div>

          {/* Desktop Switcher: Active Listings | Find Verified Workers Nearby */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-2xs">
            <button
              type="button"
              onClick={() => setRightPanelTab('workers')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
                rightPanelTab === 'workers'
                  ? 'bg-[#1B1F6B] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <UserSearch className="w-4 h-4 text-orange-400" />
              {tEmp.tabs.findWorkersTab(workers.length)}
            </button>
            <button
              type="button"
              onClick={() => setRightPanelTab('listings')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
                rightPanelTab === 'listings'
                  ? 'bg-[#1B1F6B] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BriefcaseIcon />
              {tEmp.tabs.activeListingsTab(jobs.length)}
            </button>
          </div>

          {/* SECTION A: FIND VERIFIED WORKERS NEARBY */}
          <div className={`${mobileTab === 'workers' ? 'block' : 'hidden'} ${rightPanelTab === 'workers' ? 'lg:block' : 'lg:hidden'} space-y-3.5`}>
            <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-[#1B1F6B]">
                    {tEmp.workersPool.title}
                  </h3>
                  <p className="text-[11px] text-[#64748B]">
                    {tEmp.workersPool.subtitle}
                  </p>
                </div>
                <span className="bg-[#EEF0FA] text-[#1B1F6B] text-[11px] font-extrabold px-2.5 py-1 rounded-full shrink-0 tabular-nums">
                  {tEmp.workersPool.countBadge(filteredWorkers.length)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <input
                  type="text"
                  value={workerSearch}
                  onChange={(e) => setWorkerSearch(e.target.value)}
                  placeholder={tEmp.workersPool.searchPlaceholder}
                  className="sm:col-span-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#1B1F6B]"
                />
                <select
                  value={workerTradeFilter}
                  onChange={(e) => setWorkerTradeFilter(e.target.value as TradeType | '')}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800"
                >
                  <option value="">{tEmp.workersPool.allTrades}</option>
                  {TRADES.map((t) => (
                    <option key={t} value={t}>
                      {translateTrade(t, employerLanguage)}
                    </option>
                  ))}
                </select>
                <select
                  value={workerCityFilter}
                  onChange={(e) => setWorkerCityFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800"
                >
                  <option value="">{tEmp.workersPool.allCities}</option>
                  {METROPOLITAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {translateCity(c, employerLanguage)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-bold text-[#64748B]">{tEmp.workersPool.minRating}</span>
                {[0, 4.7, 4.8].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMinRatingFilter(r)}
                    className={`px-2.5 py-1 rounded-lg font-bold border ${
                      minRatingFilter === r
                        ? 'bg-[#1B1F6B] text-white border-[#1B1F6B]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {r === 0 ? tEmp.workersPool.allRatings : `${r}+ ★`}
                  </button>
                ))}
                <span className="font-bold text-[#64748B] ml-1">{tEmp.workersPool.passportJobs}</span>
                {[0, 15, 25].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setMinPassportJobs(cnt)}
                    className={`px-2.5 py-1 rounded-lg font-bold border ${
                      minPassportJobs === cnt
                        ? 'bg-[#C2410C] text-white border-[#C2410C]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {cnt === 0 ? tEmp.workersPool.anyJobs : `${cnt}+`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
              {filteredWorkers.map((worker) => {
                const alreadyInvited = invites.some((inv) => inv.workerId === worker.id);
                return (
                  <div
                    key={worker.id}
                    className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-xs space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-2xl bg-[#1B1F6B] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                            {worker.name
                              .split(' ')
                              .map((p) => p[0])
                              .join('')
                              .slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className="text-sm font-extrabold text-slate-900 truncate">
                                {worker.name}
                              </h4>
                              <span className="text-[10px] font-bold bg-[#EEF0FA] text-[#1B1F6B] px-2 py-0.5 rounded-full tabular-nums">
                                {worker.passportCode}
                              </span>
                            </div>
                            <p className="text-[11px] font-semibold text-[#C2410C]">
                              {translateTrade(worker.trade, employerLanguage)} · {worker.area}, {translateCity(worker.city, employerLanguage)}
                            </p>
                          </div>
                        </div>

                        <span className="text-[10.5px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                          {translateAvailability(worker.availability, employerLanguage)}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 rounded-2xl p-2 border border-slate-100 text-[11px]">
                        <div>
                          <span className="font-extrabold text-slate-900 flex items-center justify-center gap-0.5 tabular-nums">
                            {worker.rating}
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          </span>
                          <span className="text-[10px] text-[#64748B]">{tEmp.workersPool.ratingCol}</span>
                        </div>
                        <div>
                          <span className="font-extrabold text-emerald-700 flex items-center justify-center gap-0.5 tabular-nums">
                            <Award className="w-3 h-3" />
                            {worker.verifiedJobs}
                          </span>
                          <span className="text-[10px] text-[#64748B]">{tEmp.workersPool.passportJobsCol}</span>
                        </div>
                        <div>
                          <span className="font-extrabold text-[#1B1F6B] tabular-nums">
                            ₹{worker.dailyRate}
                          </span>
                          <span className="text-[10px] text-[#64748B] block">{tEmp.workersPool.dailyRateCol}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-lg">
                          {worker.aiVerifiedBadge}
                        </span>
                        {worker.skills.slice(0, 2).map((s) => (
                          <span
                            key={s}
                            className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      <a
                        href={`tel:${worker.phone.replace(/[^+\d]/g, '')}`}
                        className="bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1 shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {tEmp.workersPool.callBtn}
                      </a>
                      <button
                        type="button"
                        disabled={isCurrentEmployerBanned}
                        onClick={() => {
                          setInviteModalWorker(worker);
                          setSelectedInviteJobId(openEligibleJobs[0]?.id || '');
                        }}
                        className={`flex-1 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                          alreadyInvited
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#C2410C] hover:bg-[#9A3412] text-white'
                        } disabled:opacity-45`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        {alreadyInvited ? tEmp.workersPool.invitedResend : tEmp.workersPool.sendInviteBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION B: SHARED ACTIVE LISTINGS */}
          <div className={`${mobileTab === 'listings' ? 'block' : 'hidden'} ${rightPanelTab === 'listings' ? 'lg:block' : 'lg:hidden'} space-y-4`}>
            {/* Quick Banner to jump to Worker Mode */}
            <div className="bg-[#EEF0FA] border border-indigo-200 rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold text-[#1B1F6B]">
                  {tEmp.listings.sharedPoolTitle(jobs.length)}
                </p>
                <p className="text-[11px] text-slate-600">
                  {tEmp.listings.sharedPoolSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onSwitchToWorkerJobs}
                className="shrink-0 bg-[#1B1F6B] text-white text-[11px] font-bold px-3 py-2 rounded-xl flex items-center gap-1 active:scale-95 transition-transform"
              >
                {tEmp.listings.workerViewBtn}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
              {jobs.map((job) => {
                const isBanned =
                  job.status === 'Banned' ||
                  bannedEmployers.some(
                    (b) => b.toLowerCase() === job.employer.name.toLowerCase()
                  );

                return (
                  <div
                    key={job.id}
                    className={`bg-white rounded-3xl p-4 shadow-xs border space-y-2.5 ${
                      isBanned
                        ? 'border-red-400 bg-red-50/30'
                        : job.status === 'Accepted'
                        ? 'border-emerald-300 bg-emerald-50/20'
                        : job.asksAdvanceFee
                        ? 'border-red-200 bg-red-50/15'
                        : 'border-slate-200/90'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#64748B]">
                          <span>{translateSubMode(job.subMode, employerLanguage)}</span>
                          <span>·</span>
                          <span className="text-[#1B1F6B]">
                            {translateVerificationTag(job.verificationTag, employerLanguage)}
                          </span>
                        </div>
                        <h3 className="text-sm font-extrabold text-slate-900 mt-0.5">{job.title}</h3>
                        <p className="text-[11px] text-[#64748B] font-medium">
                          {job.employer.name} · {translateTrade(job.trade, employerLanguage)} · {job.area},{' '}
                          {translateCity(job.city, employerLanguage)}
                        </p>
                      </div>

                      {/* Live Status Badge */}
                      {isBanned ? (
                        <span className="shrink-0 bg-red-600 text-white text-[10.5px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                          <Ban className="w-3 h-3" />
                          {translateJobStatus('Banned', employerLanguage)}
                        </span>
                      ) : job.status === 'Accepted' ? (
                        <span className="shrink-0 bg-emerald-600 text-white text-[10.5px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          {translateJobStatus('Accepted', employerLanguage)}
                        </span>
                      ) : job.status === 'Reported' ? (
                        <span className="shrink-0 bg-slate-700 text-white text-[10.5px] font-bold px-2.5 py-1 rounded-full">
                          {translateJobStatus('Reported', employerLanguage)}
                        </span>
                      ) : (
                        <span className="shrink-0 bg-amber-100 text-amber-800 text-[10.5px] font-bold px-2.5 py-1 rounded-full">
                          {translateJobStatus('Open', employerLanguage)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] pt-1 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1 font-extrabold text-slate-900 tabular-nums">
                        <IndianRupee className="w-3 h-3 text-[#C2410C]" />
                        {formatRupeesDaily(job.pay, employerLanguage)}
                      </span>
                      <span className="text-slate-300">|</span>
                      <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                        <Calendar className="w-3 h-3" />
                        {translateDuration(job.duration, employerLanguage)}
                      </span>
                      {job.crewSize > 1 && (
                        <>
                          <span className="text-slate-300">|</span>
                          <span className="inline-flex items-center gap-1 text-[#1B1F6B] font-bold">
                            <Users className="w-3 h-3" />
                            {tEmp.listings.crewOf(job.crewSize)}
                          </span>
                        </>
                      )}
                      <span className="text-slate-300">|</span>
                      <span className={`font-bold ${job.isFair ? 'text-emerald-700' : 'text-red-700'}`}>
                        {translateWageStatus(job.wageStatus, employerLanguage)}
                      </span>
                    </div>

                    {job.asksAdvanceFee && (
                      <div className="bg-red-50 border border-red-200 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-bold text-red-700">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        {tEmp.listings.advanceFeeFlagged}
                      </div>
                    )}

                    {job.status === 'Accepted' && job.acceptedBy && !isBanned && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5 space-y-2 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="font-bold text-emerald-900">
                              {tEmp.listings.assignedLabel} {job.acceptedBy.name} ({job.acceptedBy.passportCode})
                            </p>
                            <p className="text-emerald-700 font-semibold flex items-center gap-1">
                              <Lock className="w-3 h-3" />
                              {tEmp.listings.wageLockedText(job.lockedPay || job.pay)}
                            </p>
                          </div>
                          <BadgeCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                        </div>

                        {/* Site Check-In & Attendance Verification */}
                        <div className="bg-white/90 border border-emerald-200/80 rounded-xl p-2 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-800 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#C2410C]" />
                              {tEmp.listings.siteCheckInTitle}
                            </span>
                            {job.siteCheckIn?.status === 'Verified' ? (
                              <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                                {tEmp.listings.verifiedBadge}
                              </span>
                            ) : job.siteCheckIn?.status === 'Checked-In' ? (
                              <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full tabular-nums">
                                OTP: {job.siteCheckIn.otp}
                              </span>
                            ) : (
                              <span className="text-[10px] font-semibold text-slate-500">
                                {tEmp.listings.pendingCheckIn}
                              </span>
                            )}
                          </div>

                          {job.siteCheckIn?.status === 'Checked-In' && (
                            <div className="flex items-center justify-between gap-2 pt-0.5">
                              <span className="text-[10px] text-slate-600">
                                {tEmp.listings.reachedAt(
                                  job.siteCheckIn.checkedInAt || '',
                                  job.siteCheckIn.distanceMeters ?? 75
                                )}
                              </span>
                              <button
                                type="button"
                                onClick={() => onVerifySiteCheckIn(job.id)}
                                className="bg-[#1B1F6B] hover:bg-[#12154D] text-white font-bold px-2.5 py-1 rounded-lg text-[10px] active:scale-95 transition-transform"
                              >
                                {tEmp.listings.confirmOtpBtn}
                              </button>
                            </div>
                          )}

                          {job.siteCheckIn?.status === 'Verified' && (
                            <p className="text-[10px] font-semibold text-emerald-700">
                              {tEmp.listings.attendanceConfirmed(job.siteCheckIn.otp || '✓')}
                            </p>
                          )}
                        </div>

                        {/* End-of-Day UPI Wage Receipt */}
                        <div className="bg-white/90 border border-emerald-200/80 rounded-xl p-2">
                          {job.upiReceipt?.status === 'Paid' ? (
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <p className="text-[10.5px] font-extrabold text-emerald-800 flex items-center gap-1">
                                  <Receipt className="w-3.5 h-3.5 text-emerald-600" />
                                  {tEmp.listings.upiIssued(job.upiReceipt.amountPaid || job.pay)}
                                </p>
                                <p className="text-[10px] text-slate-600 tabular-nums">
                                  {tEmp.listings.txnLabel} {job.upiReceipt.txnId} · {job.upiReceipt.paidAt}
                                </p>
                              </div>
                              <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                                {tEmp.listings.paidBadge}
                              </span>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onMarkJobPaid(job.id)}
                              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 px-2.5 rounded-lg text-[10.5px] flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                              {tEmp.listings.markPaidBtn}
                            </button>
                          )}
                        </div>

                        {job.employerAttemptedPayChange ? (
                          <div className="bg-red-100 border border-red-300 rounded-xl px-2.5 py-1.5 text-[10.5px] font-bold text-red-800">
                            {tEmp.listings.blockedPayCut(job.employerAttemptedPayChange)}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onAttemptWageChange(job.id, Math.max(300, (job.lockedPay || job.pay) - 250))
                            }
                            className="w-full bg-white hover:bg-amber-50 border border-amber-300 text-amber-900 font-bold py-1.5 px-2.5 rounded-xl text-[10.5px] transition-colors"
                          >
                            {tEmp.listings.testGuardrailBtn}
                          </button>
                        )}

                        {/* Expandable Multilingual Worker-Employer Chat */}
                        <button
                          type="button"
                          onClick={() =>
                            setOpenChatJobId((prev) => (prev === job.id ? null : job.id))
                          }
                          className="w-full bg-[#EEF0FA] hover:bg-indigo-100 text-[#1B1F6B] border border-indigo-200 font-bold py-1.5 px-2.5 rounded-xl text-[10.5px] flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#C2410C]" />
                          {openChatJobId === job.id
                            ? tEmp.listings.hideChatBtn
                            : tEmp.listings.showChatBtn((jobMessages[job.id] || []).length)}
                        </button>

                        {openChatJobId === job.id && (
                          <div className="pt-1">
                            <TranslatedJobChat
                              job={job}
                              viewerRole="employer"
                              viewerName={job.employer.name}
                              viewerLanguage={employerLanguage}
                              messages={jobMessages[job.id] || []}
                              onSendMessage={(msg) => onSendJobMessage(job.id, msg)}
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {isBanned && (
                      <div className="bg-red-100 border border-red-300 rounded-2xl p-2.5 text-[11px] font-bold text-red-800 flex items-center gap-2">
                        <Ban className="w-4 h-4 shrink-0" />
                        <span>{tEmp.listings.bannedNotice}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[10.5px] text-[#64748B]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C2410C]" />
                        {translateTiming(job.timing, employerLanguage)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium tabular-nums">
                        <Phone className="w-3 h-3" />
                        {job.employer.phone}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Send Direct Job Invite Modal */}
      {inviteModalWorker && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-100 screen-view space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 bg-[#EEF0FA] text-[#1B1F6B] px-2.5 py-1 rounded-full text-[11px] font-bold">
                <Send className="w-3.5 h-3.5 text-[#C2410C]" />
                {tEmp.inviteModal.badge}
              </span>
              <button
                type="button"
                onClick={() => setInviteModalWorker(null)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {tEmp.inviteModal.title(inviteModalWorker.name, inviteModalWorker.passportCode)}
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                {tEmp.inviteModal.subtitle(
                  translateTrade(inviteModalWorker.trade, employerLanguage),
                  inviteModalWorker.area,
                  translateCity(inviteModalWorker.city, employerLanguage),
                  inviteModalWorker.rating,
                  inviteModalWorker.verifiedJobs
                )}
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-700 block">
                {tEmp.inviteModal.selectJobLabel}
              </label>
              <select
                value={selectedInviteJobId}
                onChange={(e) => setSelectedInviteJobId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#1B1F6B]"
              >
                {openEligibleJobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title} · {j.area}, {translateCity(j.city, employerLanguage)} (
                    {formatRupeesDaily(j.pay, employerLanguage)})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={!selectedInviteJobId}
              onClick={() => {
                const chosenJob = openEligibleJobs.find((j) => j.id === selectedInviteJobId);
                if (chosenJob) {
                  onSendInvite(inviteModalWorker, chosenJob);
                }
                setInviteModalWorker(null);
              }}
              className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform disabled:opacity-45"
            >
              <Send className="w-4 h-4" />
              {tEmp.inviteModal.sendBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

function BriefcaseIcon() {
  return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
}
