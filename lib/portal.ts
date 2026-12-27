// Made-up portal data. Every person, policy and claim here is fictional.

import type { ClaimStatus } from './claimStatus.ts';

export interface Policy {
  id: string;
  userId: string;
  type: 'Home' | 'Car' | 'Travel' | 'Pet';
  renewsOn: string;
}

export interface Claim extends ClaimStatus {
  userId: string;
  policyId: string;
  /** For staff only. Never leaves the server. */
  internalNote: string;
}

// shortcut: one fixed demo user and no login, replace with the session's user before using real data.
export const DEMO_USER_ID = 'user-1';

const POLICIES: Policy[] = [
  { id: 'POL-2001', userId: 'user-1', type: 'Home', renewsOn: '2027-04-01' },
  { id: 'POL-2002', userId: 'user-1', type: 'Car', renewsOn: '2027-09-15' },
  { id: 'POL-2003', userId: 'user-2', type: 'Travel', renewsOn: '2027-02-10' },
  { id: 'POL-2004', userId: 'user-1', type: 'Travel', renewsOn: '2027-06-20' },
  { id: 'POL-2005', userId: 'user-1', type: 'Pet', renewsOn: '2027-11-05' },
];

// Newest update first, the order the page shows.
const CLAIMS: Claim[] = [
  {
    id: 'CLM-1006', userId: 'user-1', policyId: 'POL-2005', type: 'Vet treatment', status: 'Received',
    updatedOn: '2026-12-26', internalNote: 'Invoice not opened yet.',
  },
  {
    id: 'CLM-1005', userId: 'user-1', policyId: 'POL-2004', type: 'Cancelled flight', status: 'Approved',
    updatedOn: '2026-12-22', internalNote: 'Payment run on Monday.',
  },
  {
    id: 'CLM-1003', userId: 'user-2', policyId: 'POL-2003', type: 'Lost luggage', status: 'Received',
    updatedOn: '2026-12-21', internalNote: 'Receipts missing.',
  },
  {
    id: 'CLM-1001', userId: 'user-1', policyId: 'POL-2001', type: 'Water damage', status: 'In review',
    updatedOn: '2026-12-18', internalNote: 'Waiting for the plumber report.',
  },
  {
    id: 'CLM-1004', userId: 'user-1', policyId: 'POL-2002', type: 'Parking damage', status: 'In review',
    updatedOn: '2026-12-15', internalNote: 'Second garage quote requested.',
  },
  {
    id: 'CLM-0991', userId: 'user-1', policyId: 'POL-2001', type: 'Stolen bicycle', status: 'Approved',
    updatedOn: '2026-12-10', internalNote: 'Police reference checked.',
  },
  {
    id: 'CLM-1002', userId: 'user-1', policyId: 'POL-2002', type: 'Windscreen', status: 'Paid',
    updatedOn: '2026-11-30', internalNote: 'Closed.',
  },
  {
    id: 'CLM-0978', userId: 'user-1', policyId: 'POL-2001', type: 'Storm damage', status: 'Paid',
    updatedOn: '2026-10-14', internalNote: 'Roofer paid directly.',
  },
  {
    id: 'CLM-0962', userId: 'user-1', policyId: 'POL-2004', type: 'Medical care abroad', status: 'Declined',
    updatedOn: '2026-09-08', internalNote: 'Outside the trip dates.',
  },
];

export const policiesOf = (userId: string) => POLICIES.filter((policy) => policy.userId === userId);

export const claimsOf = (userId: string) => CLAIMS.filter((claim) => claim.userId === userId);

/** Finds one of the user's own claims. Another user's claim is undefined, the same as a missing one. */
export function findClaim(userId: string, claimId: string): ClaimStatus | undefined {
  const claim = claimsOf(userId).find(({ id }) => id === claimId);
  return claim && { id: claim.id, type: claim.type, status: claim.status, updatedOn: claim.updatedOn };
}
