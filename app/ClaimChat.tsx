'use client';

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '../lib/chatPolicy.ts';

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
        system={chatPolicy.instructions}
        guards={chatPolicy}
        title="Claims assistant"
        suggestions={chatPolicy.sampleQuestions}
        toolLabels={{ get_claim_status: 'Looking up the claim' }}
      />
    </AiConnectProvider>
  );
}
