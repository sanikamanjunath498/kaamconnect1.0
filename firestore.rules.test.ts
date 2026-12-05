/**
 * Phase 0 Dirty Dozen Security Rule Verification Spec
 * Documents adversarial payloads expected to return PERMISSION_DENIED against firestore.rules.
 */

export interface SecurityAuditCase {
  id: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  pillar: string;
}

export const DIRTY_DOZEN_CASES: SecurityAuditCase[] = [
  {
    id: 'DD-01-unauth-create-job',
    operation: 'create',
    path: '/jobs/job-unauth',
    auth: null,
    payload: { id: 'job-unauth', ownerUid: 'anon', title: 'Test', status: 'Open' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Request Authentication',
  },
  {
    id: 'DD-02-unverified-email-write',
    operation: 'create',
    path: '/jobs/job-unverified',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: false },
    payload: { id: 'job-unverified', ownerUid: 'u1', title: 'Test', status: 'Open' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Verified Users',
  },
  {
    id: 'DD-03-identity-spoof-job',
    operation: 'create',
    path: '/jobs/job-spoof',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { id: 'job-spoof', ownerUid: 'u2', title: 'Spoof', status: 'Open' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Identity Integrity',
  },
  {
    id: 'DD-04-shadow-field-worker',
    operation: 'create',
    path: '/workers/u1',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { ownerUid: 'u1', name: 'Raju', isAdmin: true },
    expected: 'PERMISSION_DENIED',
    pillar: 'Validation Blueprints',
  },
  {
    id: 'DD-05-id-poisoning',
    operation: 'get',
    path: `/jobs/${'x'.repeat(160)}`,
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    pillar: 'Path Variable Hardening',
  },
  {
    id: 'DD-06-wage-lock-tampering',
    operation: 'update',
    path: '/jobs/job-locked',
    auth: { uid: 'emp1', email: 'emp1@example.com', email_verified: true },
    payload: { pay: 400, lockedPay: 400 },
    expected: 'PERMISSION_DENIED',
    pillar: 'Action-Based Update & Wage Lock',
  },
  {
    id: 'DD-07-worker-self-verify-checkin',
    operation: 'update',
    path: '/jobs/job-locked',
    auth: { uid: 'wrk1', email: 'wrk1@example.com', email_verified: true },
    payload: { siteCheckInStatus: 'Verified' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Tiered Identity Logic',
  },
  {
    id: 'DD-08-accept-job-other-uid',
    operation: 'update',
    path: '/jobs/job-open',
    auth: { uid: 'wrk1', email: 'wrk1@example.com', email_verified: true },
    payload: { status: 'Accepted', acceptedWorkerUid: 'wrk2' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Identity Integrity',
  },
  {
    id: 'DD-09-forged-timestamp-complaint',
    operation: 'create',
    path: '/complaints/cmp-forged',
    auth: { uid: 'wrk1', email: 'wrk1@example.com', email_verified: true },
    payload: { reporterUid: 'wrk1', jobId: 'job-1', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Temporal Integrity',
  },
  {
    id: 'DD-10-banned-employer-self-unban',
    operation: 'delete',
    path: '/bannedEmployers/bad-contractor',
    auth: { uid: 'emp-bad', email: 'bad@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    pillar: 'Terminal State Locking',
  },
  {
    id: 'DD-11-blanket-users-list',
    operation: 'list',
    path: '/users',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
    pillar: 'PII Isolation & Secure List',
  },
  {
    id: 'DD-12-orphaned-job-message',
    operation: 'create',
    path: '/jobs/missing-job-999/messages/msg-1',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { jobId: 'missing-job-999', senderUid: 'u1', originalText: 'Hi' },
    expected: 'PERMISSION_DENIED',
    pillar: 'Master Gate & Global Consistency',
  },
];
