import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AppMode,
  AuthUserProfile,
  DirectoryWorker,
  EmployerComplaint,
  JobChatMessage,
  JobInvite,
  JobListing,
  LanguageCode,
  PublicPassportView,
  TradeType,
  WorkerProfile,
  WorkHistoryItem,
  WorkPhoto,
} from '../types';
import { computeEmployerTrustScore, getAreaCoords, INITIAL_JOBS } from '../data/kaamData';

const OFFLINE_CACHE_KEY = 'kaamconnect_offline_cache_v1';

export interface OfflineSnapshot {
  workerProfile: WorkerProfile;
  jobs: JobListing[];
  bannedEmployers: string[];
  complaints: EmployerComplaint[];
  jobMessages: Record<string, JobChatMessage[]>;
  savedAt: string;
}

export function saveOfflineSnapshot(snapshot: Omit<OfflineSnapshot, 'savedAt'>): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: OfflineSnapshot = {
      ...snapshot,
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function loadOfflineSnapshot(): OfflineSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(OFFLINE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OfflineSnapshot;
    if (!parsed || !parsed.workerProfile || !Array.isArray(parsed.jobs)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function normalizePassportId(code: string): string {
  const cleaned = code.replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned || 'KC-4092';
}

export function toEmployerKey(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `emp-${Date.now()}`;
}

function buildJobDocPayload(job: JobListing, ownerUid: string, isCreate: boolean) {
  const payload: Record<string, unknown> = {
    id: job.id,
    ownerUid: job.ownerUid || ownerUid,
    title: job.title.slice(0, 120),
    trade: job.trade,
    city: job.city.slice(0, 60),
    area: job.area.slice(0, 80),
    lat: job.lat,
    lng: job.lng,
    pay: job.pay,
    payLabel: job.payLabel.slice(0, 40),
    marketRate: job.marketRate.slice(0, 60),
    wageStatus: job.wageStatus,
    isFair: job.isFair,
    timing: job.timing.slice(0, 60),
    duration: job.duration.slice(0, 40),
    crewSize: Math.max(1, job.crewSize || 1),
    subMode: job.subMode,
    verificationTag: job.verificationTag.slice(0, 80),
    asksAdvanceFee: job.asksAdvanceFee,
    status: isCreate ? 'Open' : job.status,
    employerName: job.employer.name.slice(0, 80),
    employerVerified: job.employer.verified,
    employerRating: job.employer.rating,
    employerJobsPosted: job.employer.jobsPosted,
    employerMemberSince: job.employer.memberSince.slice(0, 40),
    employerPhone: job.employer.phone.slice(0, 32),
    employerPhoneTel: job.employer.phoneTel.slice(0, 32),
    updatedAt: serverTimestamp(),
  };

  if (isCreate) {
    payload.createdAt = serverTimestamp();
  }
  if (job.employer.verificationMethod) {
    payload.employerVerificationMethod = job.employer.verificationMethod.slice(0, 120);
  }
  if (typeof job.employer.documentVerified === 'boolean') {
    payload.employerDocVerified = job.employer.documentVerified;
  }
  if (job.employer.documentLabel) {
    payload.employerDocLabel = job.employer.documentLabel.slice(0, 120);
  }
  if (typeof job.employer.trustScore === 'number') {
    payload.employerTrustScore = job.employer.trustScore;
  }
  if (typeof job.employer.disputeCount === 'number') {
    payload.employerDisputeCount = job.employer.disputeCount;
  }
  return payload;
}

export function mapFirestoreDocToJob(data: Record<string, unknown>): JobListing {
  const trade = (data.trade as TradeType) || 'Electrician';
  const city = String(data.city || 'Pune');
  const area = String(data.area || 'Kothrud');
  const fallbackCoords = getAreaCoords(area, city);
  const verified = Boolean(data.employerVerified);
  const docVerified = Boolean(data.employerDocVerified);
  const asksAdvanceFee = Boolean(data.asksAdvanceFee);
  const rating = Number(data.employerRating ?? 4.5);
  const jobsPosted = Number(data.employerJobsPosted ?? 1);
  const disputeCount = Number(data.employerDisputeCount ?? 0);
  const subMode = data.subMode === 'contractor' ? 'contractor' : 'homeowner';
  const pay = Number(data.pay ?? 800);

  return {
    id: String(data.id),
    ownerUid: typeof data.ownerUid === 'string' ? data.ownerUid : undefined,
    title: String(data.title || 'Skilled Work'),
    trade,
    city,
    area,
    lat: Number(data.lat ?? fallbackCoords.lat),
    lng: Number(data.lng ?? fallbackCoords.lng),
    distanceKm: 0,
    distanceLabel: 'Nearby',
    pay,
    payLabel: String(data.payLabel || `Rs ${pay}/day`),
    marketRate: String(data.marketRate || 'Rs 700–950'),
    wageStatus: data.wageStatus === 'Below market' ? 'Below market' : 'Fair rate',
    isFair: Boolean(data.isFair ?? true),
    timing: String(data.timing || 'Tomorrow, 9:00 AM'),
    duration: String(data.duration || '1 day'),
    crewSize: Number(data.crewSize ?? 1),
    subMode,
    verificationTag: String(data.verificationTag || (verified ? 'Verified Employer' : 'Unverified')),
    asksAdvanceFee,
    status: (data.status as JobListing['status']) || 'Open',
    wageLocked: Boolean(data.wageLocked),
    lockedPay: typeof data.lockedPay === 'number' ? data.lockedPay : undefined,
    employerAttemptedPayChange:
      typeof data.employerAttemptedPayChange === 'number'
        ? data.employerAttemptedPayChange
        : undefined,
    acceptedBy: data.acceptedWorkerName
      ? {
          uid: typeof data.acceptedWorkerUid === 'string' ? data.acceptedWorkerUid : undefined,
          name: String(data.acceptedWorkerName),
          passportCode: String(data.acceptedWorkerPassport || '#KC-4092'),
          rating: Number(data.acceptedWorkerRating ?? 4.8),
          acceptedAt: String(data.acceptedAtLabel || 'Just now'),
        }
      : undefined,
    siteCheckIn: data.siteCheckInStatus
      ? {
          status: data.siteCheckInStatus as 'Pending' | 'Checked-In' | 'Verified',
          otp: typeof data.siteCheckInOtp === 'string' ? data.siteCheckInOtp : undefined,
          checkedInAt:
            typeof data.siteCheckInTime === 'string' ? data.siteCheckInTime : undefined,
          distanceMeters:
            typeof data.siteCheckInDistanceM === 'number'
              ? data.siteCheckInDistanceM
              : undefined,
        }
      : undefined,
    upiReceipt: data.upiPaymentStatus
      ? {
          status: data.upiPaymentStatus as 'Unpaid' | 'Paid',
          txnId: typeof data.upiTxnId === 'string' ? data.upiTxnId : undefined,
          amountPaid: typeof data.upiAmountPaid === 'number' ? data.upiAmountPaid : undefined,
          paidAt: typeof data.upiPaidAt === 'string' ? data.upiPaidAt : undefined,
        }
      : undefined,
    postedByEmployer: true,
    employer: {
      name: String(data.employerName || 'Employer'),
      verified,
      rating,
      jobsPosted,
      memberSince: String(data.employerMemberSince || '2025'),
      phone: String(data.employerPhone || '+91 98230 11223'),
      phoneTel: String(data.employerPhoneTel || 'tel:+919823011223'),
      verificationMethod:
        typeof data.employerVerificationMethod === 'string'
          ? data.employerVerificationMethod
          : undefined,
      documentVerified: docVerified,
      documentLabel:
        typeof data.employerDocLabel === 'string' ? data.employerDocLabel : undefined,
      trustScore:
        typeof data.employerTrustScore === 'number'
          ? data.employerTrustScore
          : computeEmployerTrustScore({
              verified,
              documentVerified: docVerified,
              asksAdvanceFee,
              rating,
              jobsPosted,
              disputeCount,
            }),
      disputeCount,
      scamChecks: [
        {
          label: 'Zero advance fee check',
          passed: !asksAdvanceFee,
          detail: asksAdvanceFee
            ? 'Flagged for asking registration/advance fee.'
            : 'No advance or deposit requested.',
        },
        {
          label: verified ? 'Employer KYC verified' : 'Unverified employer alert',
          passed: verified,
          detail: String(
            data.employerVerificationMethod ||
              (verified ? 'Verified via KaamConnect KYC.' : 'Verification pending.')
          ),
        },
        {
          label: 'Document & site photo check',
          passed: docVerified,
          detail: docVerified
            ? String(data.employerDocLabel || 'Property / GST document verified.')
            : 'Document verification pending.',
        },
      ],
    },
  };
}

export async function ensureUserAndWorkerDocs(params: {
  uid: string;
  email: string;
  displayName: string;
  role: AppMode;
  language: LanguageCode;
  workerProfile: WorkerProfile;
}): Promise<AuthUserProfile> {
  const { uid, email, displayName, role, language, workerProfile } = params;
  const userPath = `users/${uid}`;
  const workerPath = `workers/${uid}`;
  const passportId = normalizePassportId(workerProfile.passportCode);
  const publicPath = `publicPassports/${passportId}`;

  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);

    let resolvedProfile: AuthUserProfile;
    if (userSnap.exists()) {
      const data = userSnap.data();
      resolvedProfile = {
        uid,
        email: String(data.email || email),
        displayName: String(data.displayName || displayName),
        role: data.role === 'employer' ? 'employer' : 'worker',
        passportCode: String(data.passportCode || workerProfile.passportCode),
        preferredLanguage: (data.preferredLanguage as LanguageCode) || language,
      };
    } else {
      resolvedProfile = {
        uid,
        email,
        displayName: displayName || workerProfile.name,
        role,
        passportCode: workerProfile.passportCode,
        preferredLanguage: language,
      };
      await setDoc(userRef, {
        ...resolvedProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    const workerRef = doc(db, 'workers', uid);
    const workerSnap = await getDoc(workerRef);
    if (!workerSnap.exists()) {
      await setDoc(workerRef, {
        ownerUid: uid,
        name: (displayName || workerProfile.name).slice(0, 80),
        passportCode: workerProfile.passportCode,
        trade: workerProfile.trade,
        area: workerProfile.area,
        experience: workerProfile.experience,
        rating: workerProfile.rating,
        verifiedJobs: workerProfile.verifiedJobs,
        totalVerifiedEarnings: workerProfile.totalVerifiedEarnings,
        updatedAt: serverTimestamp(),
      });
    }

    const publicRef = doc(db, 'publicPassports', normalizePassportId(resolvedProfile.passportCode));
    const publicSnap = await getDoc(publicRef);
    if (!publicSnap.exists()) {
      await setDoc(publicRef, {
        passportCode: normalizePassportId(resolvedProfile.passportCode),
        ownerUid: uid,
        name: (displayName || workerProfile.name).slice(0, 80),
        trade: workerProfile.trade,
        area: workerProfile.area,
        experience: workerProfile.experience,
        rating: workerProfile.rating,
        verifiedJobs: workerProfile.verifiedJobs,
        totalVerifiedEarnings: workerProfile.totalVerifiedEarnings,
        verifiedPhotosCount: workerProfile.workPhotos.length,
        topBadge: workerProfile.skills[0]?.badge || 'Verified Tradesperson',
        updatedAt: serverTimestamp(),
      });
    }

    return resolvedProfile;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${userPath} / ${workerPath} / ${publicPath}`);
  }
}

export async function updateUserRoleAndLanguage(
  uid: string,
  patch: Partial<Pick<AuthUserProfile, 'role' | 'preferredLanguage' | 'displayName'>>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function syncWorkerPassportToCloud(
  uid: string,
  profile: WorkerProfile
): Promise<void> {
  const passportId = normalizePassportId(profile.passportCode);
  try {
    await updateDoc(doc(db, 'workers', uid), {
      name: profile.name.slice(0, 80),
      passportCode: profile.passportCode,
      trade: profile.trade,
      area: profile.area.slice(0, 100),
      experience: profile.experience.slice(0, 40),
      rating: profile.rating,
      verifiedJobs: profile.verifiedJobs,
      totalVerifiedEarnings: profile.totalVerifiedEarnings,
      updatedAt: serverTimestamp(),
    });

    await setDoc(
      doc(db, 'publicPassports', passportId),
      {
        passportCode: passportId,
        ownerUid: uid,
        name: profile.name.slice(0, 80),
        trade: profile.trade,
        area: profile.area.slice(0, 100),
        experience: profile.experience.slice(0, 40),
        rating: profile.rating,
        verifiedJobs: profile.verifiedJobs,
        totalVerifiedEarnings: profile.totalVerifiedEarnings,
        verifiedPhotosCount: profile.workPhotos.length,
        topBadge:
          profile.workPhotos[0]?.verifiedBadge ||
          profile.skills[0]?.badge ||
          'Verified Tradesperson',
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `workers/${uid}`);
  }
}

export async function saveWorkPhotoToCloud(uid: string, photo: WorkPhoto): Promise<void> {
  try {
    await setDoc(doc(db, 'workers', uid, 'workPhotos', photo.id), {
      ownerUid: uid,
      title: photo.title.slice(0, 120),
      location: photo.location.slice(0, 120),
      trade: photo.trade || 'Electrician',
      confidence: photo.confidence.slice(0, 160),
      notes: photo.notes.slice(0, 300),
      safetyScore: photo.safetyScore ?? 92,
      verifiedBadge: (photo.verifiedBadge || photo.confidence).slice(0, 80),
      svgType: photo.svgType,
      photoSource: photo.photoSource || 'gemini-vision',
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `workers/${uid}/workPhotos/${photo.id}`);
  }
}

export async function saveWorkHistoryToCloud(
  uid: string,
  entry: WorkHistoryItem
): Promise<void> {
  try {
    await setDoc(doc(db, 'workers', uid, 'workHistory', entry.id), {
      ownerUid: uid,
      jobId: entry.jobId || `job-${Date.now()}`,
      jobTitle: entry.jobTitle.slice(0, 120),
      employerName: entry.employerName.slice(0, 80),
      area: entry.area.slice(0, 80),
      city: entry.city.slice(0, 60),
      trade: entry.trade,
      dateLabel: entry.dateLabel.slice(0, 40),
      duration: entry.duration.slice(0, 40),
      lockedDailyPay: entry.lockedDailyPay,
      totalEarnings: entry.totalEarnings,
      paymentStatus: entry.paymentStatus,
      ...(entry.upiReceiptId ? { upiReceiptId: entry.upiReceiptId.slice(0, 64) } : {}),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `workers/${uid}/workHistory/${entry.id}`);
  }
}

export async function ensureJobInFirestore(job: JobListing, uid: string): Promise<void> {
  const jobRef = doc(db, 'jobs', job.id);
  try {
    const snap = await getDoc(jobRef);
    if (!snap.exists()) {
      await setDoc(jobRef, buildJobDocPayload(job, uid, true));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `jobs/${job.id}`);
  }
}

export async function postJobToCloud(job: JobListing, uid: string): Promise<void> {
  try {
    await setDoc(doc(db, 'jobs', job.id), buildJobDocPayload(job, uid, true));
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `jobs/${job.id}`);
  }
}

export async function acceptJobInCloud(
  job: JobListing,
  uid: string,
  workerProfile: WorkerProfile
): Promise<void> {
  await ensureJobInFirestore(job, uid);
  try {
    await updateDoc(doc(db, 'jobs', job.id), {
      status: 'Accepted',
      wageLocked: true,
      lockedPay: job.pay,
      acceptedWorkerUid: uid,
      acceptedWorkerName: workerProfile.name.slice(0, 80),
      acceptedWorkerPassport: workerProfile.passportCode.slice(0, 24),
      acceptedWorkerRating: workerProfile.rating,
      acceptedAtLabel: 'Just now',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `jobs/${job.id}`);
  }
}

export async function submitSiteCheckInInCloud(
  job: JobListing,
  uid: string,
  otp: string,
  checkedInAt: string,
  distanceMeters: number
): Promise<void> {
  await ensureJobInFirestore(job, uid);
  try {
    await updateDoc(doc(db, 'jobs', job.id), {
      siteCheckInStatus: 'Checked-In',
      siteCheckInOtp: otp,
      siteCheckInTime: checkedInAt,
      siteCheckInDistanceM: distanceMeters,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `jobs/${job.id}`);
  }
}

export async function verifySiteCheckInInCloud(jobId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'jobs', jobId), {
      siteCheckInStatus: 'Verified',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `jobs/${jobId}`);
  }
}

export async function markJobPaidInCloud(
  jobId: string,
  txnId: string,
  amountPaid: number,
  paidAt: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'jobs', jobId), {
      upiPaymentStatus: 'Paid',
      upiTxnId: txnId,
      upiAmountPaid: amountPaid,
      upiPaidAt: paidAt,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `jobs/${jobId}`);
  }
}

export async function fileComplaintAndBanInCloud(
  job: JobListing,
  uid: string,
  complaint: EmployerComplaint
): Promise<void> {
  await ensureJobInFirestore(job, uid);
  const employerKey = toEmployerKey(job.employer.name);
  try {
    await setDoc(doc(db, 'complaints', complaint.id), {
      reporterUid: uid,
      jobId: job.id,
      jobTitle: job.title.slice(0, 120),
      employerName: job.employer.name.slice(0, 80),
      reason: complaint.reason.slice(0, 300),
      lockedPay: complaint.lockedPay,
      ...(typeof complaint.attemptedPay === 'number'
        ? { attemptedPay: complaint.attemptedPay }
        : {}),
      ...(complaint.evidencePhotoName
        ? { evidencePhotoName: complaint.evidencePhotoName.slice(0, 120) }
        : {}),
      ...(complaint.evidenceVoiceLabel
        ? { evidenceVoiceLabel: complaint.evidenceVoiceLabel.slice(0, 120) }
        : {}),
      resolution: 'Employer Account Banned',
      createdAt: serverTimestamp(),
    });

    await setDoc(doc(db, 'bannedEmployers', employerKey), {
      employerKey,
      employerName: job.employer.name.slice(0, 80),
      reason: complaint.reason.slice(0, 300),
      reportedByUid: uid,
      jobId: job.id,
      createdAt: serverTimestamp(),
    });

    await updateDoc(doc(db, 'jobs', job.id), {
      status: 'Banned',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `complaints/${complaint.id}`);
  }
}

export async function sendJobChatMessageToCloud(
  job: JobListing,
  uid: string,
  msg: JobChatMessage
): Promise<void> {
  await ensureJobInFirestore(job, uid);
  try {
    await setDoc(doc(db, 'jobs', job.id, 'messages', msg.id), {
      jobId: job.id,
      senderUid: uid,
      senderName: msg.senderName.slice(0, 80),
      senderRole: msg.senderRole,
      originalText: msg.originalText.slice(0, 600),
      sourceLang: msg.sourceLang,
      translations: msg.translations,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `jobs/${job.id}/messages/${msg.id}`);
  }
}

export async function sendInviteToCloud(
  invite: JobInvite,
  job: JobListing,
  uid: string
): Promise<void> {
  await ensureJobInFirestore(job, uid);
  try {
    await setDoc(doc(db, 'invites', invite.id), {
      jobId: invite.jobId,
      jobTitle: invite.jobTitle.slice(0, 120),
      trade: invite.trade,
      employerUid: uid,
      employerName: invite.employerName.slice(0, 80),
      workerId: invite.workerId,
      workerName: invite.workerName.slice(0, 80),
      workerPassportCode: invite.workerPassportCode.slice(0, 24),
      area: invite.area.slice(0, 80),
      city: invite.city.slice(0, 60),
      lockedPay: invite.lockedPay,
      timing: invite.timing.slice(0, 60),
      status: 'Pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `invites/${invite.id}`);
  }
}

export async function fetchPublicPassport(
  passportCode: string
): Promise<PublicPassportView | null> {
  const id = normalizePassportId(passportCode);
  try {
    const snap = await getDoc(doc(db, 'publicPassports', id));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      passportCode: `#${String(d.passportCode || id)}`,
      name: String(d.name || 'KaamConnect Worker'),
      trade: (d.trade as TradeType) || 'Electrician',
      area: String(d.area || 'India'),
      experience: String(d.experience || '4 yrs'),
      rating: Number(d.rating ?? 4.8),
      verifiedJobs: Number(d.verifiedJobs ?? 0),
      totalVerifiedEarnings: Number(d.totalVerifiedEarnings ?? 0),
      verifiedPhotosCount: Number(d.verifiedPhotosCount ?? 0),
      topBadge: typeof d.topBadge === 'string' ? d.topBadge : undefined,
    };
  } catch {
    return null;
  }
}

export function subscribeToCloudState(params: {
  uid: string;
  passportCode: string;
  onJobs: (cloudJobs: JobListing[]) => void;
  onBannedEmployers: (names: string[]) => void;
  onWorkerSync: (patch: Partial<WorkerProfile>) => void;
  onWorkPhotos: (photos: WorkPhoto[]) => void;
  onWorkHistory: (items: WorkHistoryItem[]) => void;
  onComplaints: (complaints: EmployerComplaint[]) => void;
  onError: (msg: string) => void;
}): Unsubscribe {
  const {
    uid,
    onJobs,
    onBannedEmployers,
    onWorkerSync,
    onWorkPhotos,
    onWorkHistory,
    onComplaints,
    onError,
  } = params;

  const unsubs: Unsubscribe[] = [];

  // 1. Live jobs pool (bounded query)
  const jobsQuery = query(
    collection(db, 'jobs'),
    where('status', 'in', ['Open', 'Accepted', 'Reported', 'Banned']),
    limit(60)
  );
  unsubs.push(
    onSnapshot(
      jobsQuery,
      (snap) => {
        const mapped = snap.docs.map((d) => mapFirestoreDocToJob(d.data()));
        onJobs(mapped);
      },
      (err) => {
        onError(err.message);
      }
    )
  );

  // 2. Persistent banned employers
  const bansQuery = query(
    collection(db, 'bannedEmployers'),
    where('employerName', '!=', ''),
    limit(50)
  );
  unsubs.push(
    onSnapshot(
      bansQuery,
      (snap) => {
        const names = snap.docs
          .map((d) => String(d.data().employerName || '').trim())
          .filter(Boolean);
        onBannedEmployers(names);
      },
      (err) => {
        onError(err.message);
      }
    )
  );

  // 3. Worker profile
  unsubs.push(
    onSnapshot(
      doc(db, 'workers', uid),
      (snap) => {
        if (!snap.exists()) return;
        const d = snap.data();
        onWorkerSync({
          name: String(d.name || 'Raju K.'),
          passportCode: String(d.passportCode || '#KC-4092'),
          trade: (d.trade as TradeType) || 'Electrician',
          area: String(d.area || 'Kothrud, Pune'),
          experience: String(d.experience || '6 yrs'),
          rating: Number(d.rating ?? 4.8),
          verifiedJobs: Number(d.verifiedJobs ?? 14),
          totalVerifiedEarnings: Number(d.totalVerifiedEarnings ?? 14650),
        });
      },
      (err) => {
        onError(err.message);
      }
    )
  );

  // 4. Work photos subcollection (one-time/live sync bounded)
  const photosQuery = query(
    collection(db, 'workers', uid, 'workPhotos'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  unsubs.push(
    onSnapshot(
      photosQuery,
      (snap) => {
        const list: WorkPhoto[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || 'Verified Work'),
            location: String(data.location || 'Site'),
            trade: (data.trade as TradeType) || 'Electrician',
            confidence: String(data.confidence || 'AI Verified'),
            notes: String(data.notes || ''),
            safetyScore: Number(data.safetyScore ?? 92),
            verifiedBadge: String(data.verifiedBadge || 'Gemini Vision Verified'),
            svgType: (data.svgType as WorkPhoto['svgType']) || 'db',
            photoSource: (data.photoSource as WorkPhoto['photoSource']) || 'gemini-vision',
          };
        });
        onWorkPhotos(list);
      },
      () => {
        // Fallback silently if index not yet warmed
      }
    )
  );

  // 5. Work history subcollection
  const histQuery = query(
    collection(db, 'workers', uid, 'workHistory'),
    orderBy('createdAt', 'desc'),
    limit(30)
  );
  unsubs.push(
    onSnapshot(
      histQuery,
      (snap) => {
        const list: WorkHistoryItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            jobId: String(data.jobId || ''),
            jobTitle: String(data.jobTitle || 'Job'),
            employerName: String(data.employerName || 'Employer'),
            area: String(data.area || ''),
            city: String(data.city || ''),
            trade: (data.trade as TradeType) || 'Electrician',
            dateLabel: String(data.dateLabel || 'Today'),
            duration: String(data.duration || '1 day'),
            lockedDailyPay: Number(data.lockedDailyPay ?? 800),
            totalEarnings: Number(data.totalEarnings ?? 800),
            paymentStatus:
              data.paymentStatus === 'Paid via UPI' ? 'Paid via UPI' : 'Wage Locked',
            upiReceiptId:
              typeof data.upiReceiptId === 'string' ? data.upiReceiptId : undefined,
            employerRating:
              typeof data.employerRating === 'number' ? data.employerRating : undefined,
            employerReview:
              typeof data.employerReview === 'string' ? data.employerReview : undefined,
          };
        });
        onWorkHistory(list);
      },
      () => {}
    )
  );

  // 6. Reporter's complaints
  const complaintsQuery = query(
    collection(db, 'complaints'),
    where('reporterUid', '==', uid),
    limit(30)
  );
  unsubs.push(
    onSnapshot(
      complaintsQuery,
      (snap) => {
        const list: EmployerComplaint[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            jobId: String(data.jobId || ''),
            jobTitle: String(data.jobTitle || ''),
            employerName: String(data.employerName || ''),
            employerPhone: 'Protected',
            reason: String(data.reason || ''),
            lockedPay: Number(data.lockedPay ?? 0),
            attemptedPay:
              typeof data.attemptedPay === 'number' ? data.attemptedPay : undefined,
            evidencePhotoName:
              typeof data.evidencePhotoName === 'string'
                ? data.evidencePhotoName
                : undefined,
            evidenceVoiceLabel:
              typeof data.evidenceVoiceLabel === 'string'
                ? data.evidenceVoiceLabel
                : undefined,
            createdAt: 'Saved in Cloud',
            resolution: 'Employer Account Banned',
          };
        });
        onComplaints(list);
      },
      () => {}
    )
  );

  return () => {
    unsubs.forEach((u) => u());
  };
}

export function subscribeToJobMessages(
  jobId: string,
  onMessages: (messages: JobChatMessage[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'jobs', jobId, 'messages'),
    orderBy('createdAt', 'asc'),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: JobChatMessage[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          jobId: String(data.jobId || jobId),
          senderUid: String(data.senderUid || ''),
          senderName: String(data.senderName || 'User'),
          senderRole: data.senderRole === 'employer' ? 'employer' : 'worker',
          originalText: String(data.originalText || ''),
          sourceLang: (data.sourceLang as LanguageCode) || 'en-IN',
          translations: (data.translations as Partial<Record<LanguageCode, string>>) || {},
          createdAtLabel: 'Synced',
        };
      });
      onMessages(list);
    },
    () => {}
  );
}

export function mergeJobsWithSeed(cloudJobs: JobListing[], currentJobs: JobListing[]): JobListing[] {
  const byId = new Map<string, JobListing>();
  for (const j of INITIAL_JOBS) byId.set(j.id, j);
  for (const j of currentJobs) byId.set(j.id, j);
  for (const j of cloudJobs) byId.set(j.id, j);
  return Array.from(byId.values());
}

export async function loadJobMessagesOnce(jobId: string): Promise<JobChatMessage[]> {
  try {
    const q = query(
      collection(db, 'jobs', jobId, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        jobId: String(data.jobId || jobId),
        senderUid: String(data.senderUid || ''),
        senderName: String(data.senderName || 'User'),
        senderRole: data.senderRole === 'employer' ? 'employer' : 'worker',
        originalText: String(data.originalText || ''),
        sourceLang: (data.sourceLang as LanguageCode) || 'en-IN',
        translations: (data.translations as Partial<Record<LanguageCode, string>>) || {},
        createdAtLabel: 'Synced',
      };
    });
  } catch {
    return [];
  }
}

export type { DirectoryWorker };
