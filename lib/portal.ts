// Made-up portal data. Every person, policy and claim here is fictional.

export interface Policy {
  id: string;
  userId: string;
  type: 'Home' | 'Car' | 'Travel';
  renewsOn: string;
}

export interface Claim {
  id: string;
  userId: string;
  policyId: string;
  type: string;
  status: 'Received' | 'In review' | 'Approved' | 'Paid' | 'Declined';
  updatedOn: string;
  /** For staff only. Never leaves the server. */
  internalNote: string;
}

/** The claim fields the chat may see. */
export type ClaimStatus = Pick<Claim, 'id' | 'type' | 'status' | 'updatedOn'>;

// shortcut: one fixed demo user and no login, replace with the session's user before using real data.
export const DEMO_USER_ID = 'user-1';

const POLICIES: Policy[] = [
  { id: 'POL-2001', userId: 'user-1', type: 'Home', renewsOn: '2027-04-01' },
  { id: 'POL-2002', userId: 'user-1', type: 'Car', renewsOn: '2027-09-15' },
  { id: 'POL-2003', userId: 'user-2', type: 'Travel', renewsOn: '2027-02-10' },
];

const CLAIMS: Claim[] = [
  {
    id: 'CLM-1001', userId: 'user-1', policyId: 'POL-2001', type: 'Water damage', status: 'In review',
    updatedOn: '2026-12-18', internalNote: 'Waiting for the plumber report.',
  },
  {
    id: 'CLM-1002', userId: 'user-1', policyId: 'POL-2002', type: 'Windscreen', status: 'Paid',
    updatedOn: '2026-11-30', internalNote: 'Closed.',
  },
  {
    id: 'CLM-1003', userId: 'user-2', policyId: 'POL-2003', type: 'Lost luggage', status: 'Received',
    updatedOn: '2026-12-21', internalNote: 'Receipts missing.',
  },
];

// Dates are plain days, so they are read and written in UTC. A local zone west of it would show the day before.
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

/** Writes a `YYYY-MM-DD` date in words, such as 18 December 2026. */
export const formatDate = (isoDate: string) => DATE_FORMAT.format(new Date(isoDate));

export const policiesOf = (userId: string) => POLICIES.filter((policy) => policy.userId === userId);

export const claimsOf = (userId: string) => CLAIMS.filter((claim) => claim.userId === userId);

/** Finds one of the user's own claims. Another user's claim is undefined, the same as a missing one. */
export function findClaim(userId: string, claimId: string): ClaimStatus | undefined {
  const claim = claimsOf(userId).find(({ id }) => id === claimId);
  return claim && { id: claim.id, type: claim.type, status: claim.status, updatedOn: claim.updatedOn };
}
