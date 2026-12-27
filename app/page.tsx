import Image from 'next/image';
import { claimsOf, DEMO_USER_ID, formatDate, policiesOf } from '../lib/portal.ts';
import { ClaimChat } from './ClaimChat.tsx';
import icon from './icon.svg';
import { ThemeSwitch } from './ThemeSwitch.tsx';

const day = (isoDate: string) => <time dateTime={isoDate}>{formatDate(isoDate)}</time>;

// TODO: move the claim rows to a claim status component with docs and tests.
export default function Home() {
  const policies = policiesOf(DEMO_USER_ID);
  return (
    <main>
      <header>
        <span className="brand">
          <Image src={icon} alt="" width={36} height={36} />
          Fernmoor
        </span>
        <div className="actions">
          <ThemeSwitch />
          <ClaimChat />
        </div>
      </header>
      <hgroup>
        <h1>Your insurance</h1>
        <p>Demo portal. All policies and claims are made up.</p>
      </hgroup>
      <section aria-labelledby="claims">
        <h2 id="claims">Claims</h2>
        <ul>
          {claimsOf(DEMO_USER_ID).map((claim) => (
            <li key={claim.id}>
              <div>
                <h3>{claim.type}</h3>
                <p>
                  {claim.id}, {policies.find(({ id }) => id === claim.policyId)?.type}, {claim.policyId}.
                  {' '}Updated on {day(claim.updatedOn)}
                </p>
              </div>
              <span className="status" data-status={claim.status}>{claim.status}</span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="policies">
        <h2 id="policies">Policies</h2>
        <ul>
          {policies.map((policy) => (
            <li key={policy.id}>
              <div>
                <h3>{policy.type}</h3>
                <p>{policy.id}. Renews on {day(policy.renewsOn)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
