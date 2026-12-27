import assert from 'node:assert/strict';
import test from 'node:test';

test('a date keeps its day on a server west of UTC', async () => {
  // Set before the import, since the module builds its formatter as it loads.
  process.env.TZ = 'America/Los_Angeles';
  const { formatDate } = await import('./portal.ts');
  assert.equal(formatDate('2026-12-18'), '18 December 2026');
});
