import assert from 'node:assert/strict';
import test from 'node:test';
import { claimsOf, DEMO_USER_ID, policiesOf } from './portal.ts';

test('the demo customer has every status, one claim per ID, newest first, each on their own policy', () => {
  const claims = claimsOf(DEMO_USER_ID);
  const policyIds = policiesOf(DEMO_USER_ID).map(({ id }) => id);
  assert.equal(new Set(claims.map(({ status }) => status)).size, 5);
  assert.equal(new Set(claims.map(({ id }) => id)).size, claims.length);
  const days = claims.map(({ updatedOn }) => updatedOn);
  assert.deepEqual(days, days.toSorted().reverse());
  for (const { id, policyId } of claims) assert.ok(policyIds.includes(policyId), id);
});
