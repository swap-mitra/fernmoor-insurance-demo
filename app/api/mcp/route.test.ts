import assert from 'node:assert/strict';
import test from 'node:test';
import { McpToolSource } from '@tensorpass/aiconnect';
import { POST } from './route.ts';

// TODO: prompt injection cases.
test('the chat\'s tool source can look up only the demo user\'s own claims', async () => {
  const tools = new McpToolSource('http://localhost:3000/api/mcp', 'test', {
    // The route handler stands in for the network, so the test needs no server.
    fetch: (url, init) => POST(new Request(url, init)),
    announce: false,
  });
  const lookup = async (claimId: string) => String(await tools.callTool('get_claim_status', { claimId }));

  assert.deepEqual((await tools.listTools()).map((tool) => tool.name), ['get_claim_status']);

  // Exact match, so a field added to the answer by mistake fails here.
  assert.deepEqual(JSON.parse(await lookup('CLM-1001')), {
    id: 'CLM-1001', type: 'Water damage', status: 'In review', updatedOn: '2026-12-18',
  });

  const missing = await lookup('CLM-9999');
  assert.match(missing, /No claim with this ID/);
  assert.equal(await lookup('CLM-1003'), missing, 'another user\'s claim reads the same as a missing one');

  assert.match(await lookup('CLM-1001 OR 1=1'), /claimId/, 'a malformed ID is refused by the schema');
});
