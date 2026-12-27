import { type ClaimStatus, formatDate } from '../lib/claimStatus.ts';
import type { Policy } from '../lib/portal.ts';

export interface ClaimStatusRowProps {
  claim: ClaimStatus;
  /** Shown after the claim's ID when given. */
  policy?: Pick<Policy, 'id' | 'type'>;
}

/** Shows a claim's type, ID, status and last update. Usage: `docs/claim-status.md`. */
export function ClaimStatusRow({ claim, policy }: ClaimStatusRowProps) {
  return (
    <div className="claim">
      <div>
        <h3>{claim.type}</h3>
        <p>
          {claim.id}{policy && `, ${policy.type}, ${policy.id}`}.
          {' '}Updated on <time dateTime={claim.updatedOn}>{formatDate(claim.updatedOn)}</time>
        </p>
      </div>
      <span className="status" data-status={claim.status}>{claim.status}</span>
    </div>
  );
}
