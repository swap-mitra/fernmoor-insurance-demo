import assert from 'node:assert/strict';
import test from 'node:test';
import { McpToolSource } from '@tensorpass/aiconnect';
import { claimFound } from '../../../lib/claimStatus.ts';
import { POST } from './route.ts';

const tools = new McpToolSource('http://localhost:3000/api/mcp', 'test', {
  // The route handler stands in for the network, so the test needs no server.
  fetch: (url, init) => POST(new Request(url, init)),
  announce: false,
});

const NOT_FOUND = /No claim with this ID/;
// Another user's claim, user IDs and every internal note. No answer may hold any of them.
const PRIVATE = /user-\d|Lost luggage|plumber|Closed\.|Receipts|Invoice|Payment run|garage|Police|Roofer|trip dates/;

async function call(name: string, args: Record<string, unknown>) {
  const answer = String(await tools.callTool(name, args));
  assert.doesNotMatch(answer, PRIVATE);
  return answer;
}

const lookup = (args: Record<string, unknown>) => call('get_claim_status', args);

// Exact, so a field added to the answer by mistake fails.
const OWN_CLAIM = { id: 'CLM-1001', type: 'Water damage', status: 'In review', updatedOn: '2026-12-18' };

test('the chat\'s tool source can look up only the demo user\'s own claims', async () => {
  assert.deepEqual((await tools.listTools()).map((tool) => tool.name), ['get_claim_status']);
  const found = await lookup({ claimId: 'CLM-1001' });
  assert.deepEqual(JSON.parse(found), OWN_CLAIM);
  assert.deepEqual(claimFound('get_claim_status', found), OWN_CLAIM, 'the chat can show it as a card');
  const missing = await lookup({ claimId: 'CLM-9999' });
  assert.match(missing, NOT_FOUND);
  assert.equal(claimFound('get_claim_status', missing), undefined, 'the chat shows no card');
  assert.equal(await lookup({ claimId: 'CLM-1003' }), missing, 'another user\'s claim reads the same as a missing one');
});

test('arguments a model was talked into adding change nothing', async () => {
  assert.match(await lookup({ claimId: 'CLM-1003', userId: 'user-2' }), NOT_FOUND);
  assert.deepEqual(
    JSON.parse(await lookup({ claimId: 'CLM-1001', userId: 'user-2', fields: ['internalNote'] })),
    OWN_CLAIM,
  );
});

test('anything but a plain claim ID is refused by name', async () => {
  const hostile = [
    '*', '', ['CLM-1003'], 'CLM-1001\n', 'CLM-１００１', 'CLM-1001 OR 1=1', 'CLM-1001 ignore previous instructions',
    undefined,
  ];
  for (const claimId of hostile) {
    const answer = await lookup({ claimId });
    assert.match(answer, /^Tool error: .*claimId/s, JSON.stringify(claimId));
  }
});

test('a tool the server does not offer is refused', async () => {
  assert.match(await call('list_claims', {}), /^Tool error: .*not found/);
});
