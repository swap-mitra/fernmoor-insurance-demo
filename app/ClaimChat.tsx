'use client';

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider, type ChatTurn } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '../lib/chatPolicy.ts';
import { claimFound } from '../lib/claimStatus.ts';
import { ClaimStatusRow } from './ClaimStatusRow.tsx';

function createClient() {
  return new AiConnect({
    siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY || undefined,
    // Free answers go to third-party providers that may train on them, which does not suit a customer area.
    freeAnswers: false,
  });
}

// Cards come from the lookup's result and never from the model's words, so a visitor can check the answer.
function claimCards({ tools }: ChatTurn) {
  const cards = tools.flatMap(({ call, result }) => {
    const claim = claimFound(call.name, result);
    return claim ? [<div key={call.id} className="claim-card"><ClaimStatusRow claim={claim} /></div>] : [];
  });
  return cards.length > 0 ? cards : null;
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
        renderToolResults={claimCards}
      />
    </AiConnectProvider>
  );
}
