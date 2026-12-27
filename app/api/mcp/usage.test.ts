import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { POST } from './route.ts';

const log = mock.method(console, 'log', () => {});
const ADDRESS = '198.51.100.7';

const post = (body: object, address?: string) => POST(new Request('http://localhost:3000/api/mcp', {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    ...(address && { 'x-real-ip': address }),
  },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, ...body }),
}));

const lookup = async (claimId: string, address?: string) => {
  const response = await post({ method: 'tools/call', params: { name: 'get_claim_status', arguments: { claimId } } }, address);
  await response.text();
  return response;
};

// The lines written since the last call, without their time, after checking they hold nothing private.
function newLines() {
  const lines = log.mock.calls.map((call) => String(call.arguments[0]));
  log.mock.resetCalls();
  return lines.map((line) => {
    assert.doesNotMatch(line, /CLM-|198\.51|Water|review|2026-12-18/);
    const { at, ...rest } = JSON.parse(line);
    assert.ok(!Number.isNaN(Date.parse(at)));
    return rest;
  });
}

test('each lookup that ran writes one line, and a malformed ID writes none', async () => {
  for (const claimId of ['CLM-1001', 'CLM-1003', 'CLM-9999', 'CLM-1']) await lookup(claimId, '198.51.100.1');
  assert.deepEqual(newLines(), [
    { event: 'claim_lookup', customerId: 'user-1', outcome: 'found' },
    { event: 'claim_lookup', customerId: 'user-1', outcome: 'not_found' },
    { event: 'claim_lookup', customerId: 'user-1', outcome: 'not_found' },
  ]);
});

test('the 61st request gets 429 and runs no lookup, and another address still passes', async () => {
  // A malformed ID counts toward the limit too.
  for (let i = 0; i < 60; i += 1) assert.equal((await lookup('CLM-1', ADDRESS)).status, 200);
  newLines();
  const refused = await post({ method: 'tools/list' }, ADDRESS);
  assert.equal(refused.status, 429);
  const retryAfter = Number(refused.headers.get('retry-after'));
  assert.ok(Number.isInteger(retryAfter) && retryAfter >= 1 && retryAfter <= 60, `Retry-After is ${retryAfter}`);
  assert.deepEqual(await refused.json(), {
    jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Too many requests, retry later.' },
  });
  await lookup('CLM-1001', ADDRESS);
  assert.deepEqual(newLines(), [{ event: 'rate_limited' }, { event: 'rate_limited' }]);
  assert.equal((await lookup('CLM-1001', '198.51.100.8')).status, 200);
});

test('requests with no address share one limit', async () => {
  for (let i = 0; i < 60; i += 1) await lookup('CLM-1');
  assert.equal((await lookup('CLM-1')).status, 429);
});
