import Image from 'next/image';
import { formatDate } from '../lib/claimStatus.ts';
import { claimsOf, DEMO_USER_ID, policiesOf } from '../lib/portal.ts';
import { ClaimChat } from './ClaimChat.tsx';
import { ClaimStatusRow } from './ClaimStatusRow.tsx';
import icon from './icon.svg';
import { ThemeSwitch } from './ThemeSwitch.tsx';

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
              <ClaimStatusRow claim={claim} policy={policies.find(({ id }) => id === claim.policyId)} />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="policies">
        <h2 id="policies">Policies</h2>
        <ul>
          {policies.map((policy) => (
            <li key={policy.id}>
              <h3>{policy.type}</h3>
              <p>
                {policy.id}. Renews on <time dateTime={policy.renewsOn}>{formatDate(policy.renewsOn)}</time>
              </p>
            </li>
          ))}
        </ul>
      </section>
      <footer>
        Built with <a href="https://github.com/tensorpass/aiconnect">TensorPass AI Connect</a>
      </footer>
    </main>
  );
}
