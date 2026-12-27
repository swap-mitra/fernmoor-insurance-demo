'use client';

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

// Runs in the visitor's browser, so it holds public text only.
const SYSTEM = [
  'You help a customer of a demo insurance portal check the status of their claims.',
  'Call get_claim_status before you state a claim\'s status, and state only what it returns.',
  'If the customer gives no claim ID, ask for it. It looks like CLM-1001.',
].join(' ');

function createClient() {
  return new AiConnect({
    siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY || undefined,
    // Free answers go to third-party providers that may train on them, which does not suit a customer area.
    freeAnswers: false,
  });
}

export function ClaimChat() {
  const [client] = useState(createClient);
  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPanel
        mcp="/api/mcp"
        system={SYSTEM}
        guards={{ scope: 'The status of the customer\'s insurance claims' }}
        title="Claims assistant"
        suggestions={['What is the status of claim CLM-1001?']}
        toolLabels={{ get_claim_status: 'Looking up the claim' }}
      />
    </AiConnectProvider>
  );
}
