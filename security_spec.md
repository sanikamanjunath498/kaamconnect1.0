# KaamConnect Firestore Security Specification (Phase 0)

## Data Invariants
1. User accounts (`/users/{userId}`) are readable and writable only by the owning UID (or bootstrapped admin) with `email_verified == true`, and `uid`/`createdAt` remain immutable.
2. Public Skill Passports (`/publicPassports/{passportCode}`) contain zero PII (no phone or email), can be fetched individually by exact `passportCode` for QR verification (`get` only, no `list` scraping), and can only be written by the owning worker (`ownerUid == request.auth.uid`).
3. Work photos and work history subcollections (`/workers/{userId}/workPhotos`, `/workers/{userId}/workHistory`) verify parent worker ownership and disallow arbitrary shadow fields or base64 binary blobs.
4. Job postings (`/jobs/{jobId}`) enforce strict schema validation (`isValidJobPost`), restrict updates to explicit action branches (`AcceptJob`, `SiteCheckIn`, `EmployerVerifyCheckIn`, `EmployerMarkPaid`, `AttemptWageChange`, `ReportOrBanJob`), lock `lockedPay` once `status == 'Accepted'`, and require `ownerUid == request.auth.uid` on creation.
5. Job thread messages (`/jobs/{jobId}/messages/{messageId}`) require parent job existence (`exists(...)`), bound translation maps to supported languages (`en-IN`, `hi-IN`, `kn-IN`, `ta-IN`, `te-IN`, `mr-IN`), and enforce `senderUid == request.auth.uid`.
6. Complaints (`/complaints/{complaintId}`) and persistent bans (`/bannedEmployers/{employerKey}`) are append-only by verified reporters referencing an existing job (`exists(...)`) and cannot be deleted or cleared by banned employers (`update`/`delete` restricted to admin).

## Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Job Creation**: `create /jobs/job-x` with `auth == null`.
2. **Unverified Email Write**: `create /jobs/job-x` with `email_verified == false`.
3. **Identity Spoofing on Job Creation**: `create /jobs/job-x` with `ownerUid: "someone-else"`.
4. **Shadow Field Injection on Worker Passport**: `create /workers/uid1` with extra ghost key `isAdmin: true`.
5. **ID Poisoning**: `get /jobs/${"a".repeat(200)}` (exceeds 128 chars or contains invalid characters).
6. **Direct Wage Tampering After Lock**: `update /jobs/job-accepted` changing `pay` or `lockedPay` while `status == 'Accepted'`.
7. **Unauthorized Employer Check-In Verification**: non-owner worker trying to set `siteCheckInStatus: 'Verified'`.
8. **Unauthorized Worker Accepting Someone Else's UID**: `update /jobs/job-open` with `acceptedWorkerUid: "other-uid"`.
9. **Client Timestamp Forgery**: `create /complaints/cmp-1` with client-supplied `createdAt != request.time`.
10. **Banned Employer Self-Unban**: non-admin calling `delete /bannedEmployers/bad-contractor`.
11. **PII Leak / Blanket User Scraping**: `list /users` as a non-admin user.
12. **Orphaned Job Message**: `create /jobs/nonexistent-job/messages/msg-1` when parent `/jobs/nonexistent-job` does not exist.
