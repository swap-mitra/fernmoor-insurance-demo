import assert from 'node:assert/strict';
import test from 'node:test';

// Set before the import, since the module builds its date formatter as it loads.
process.env.TZ = 'America/Los_Angeles';
const { claimFound, formatDate } = await import('./claimStatus.ts');

const CLAIM = { id: 'CLM-1001', type: 'Water damage', status: 'In review', updatedOn: '2026-12-18' };

test('a date keeps its day on a server west of UTC', () => {
  assert.equal(formatDate('2026-12-18'), '18 December 2026');
});

test('a found claim is read with its four fields only', () => {
  const result = JSON.stringify({ ...CLAIM, internalNote: 'Staff only' });
  assert.deepEqual(claimFound('get_claim_status', result), CLAIM);
});

test('anything but a found claim gives nothing', () => {
  const results = [
    null, '', 'Tool error: No claim with this ID was found for this customer.', 'null', '[]', '"CLM-1001"',
    JSON.stringify({ ...CLAIM, type: undefined }),
    JSON.stringify({ ...CLAIM, id: 1001 }),
    JSON.stringify({ ...CLAIM, status: 'Approved by the assistant' }),
    JSON.stringify({ ...CLAIM, updatedOn: 'yesterday' }),
  ];
  for (const result of results) {
    assert.equal(claimFound('get_claim_status', result), undefined, String(result));
  }
  assert.equal(claimFound('another_tool', JSON.stringify(CLAIM)), undefined);
});
