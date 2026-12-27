import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ClaimStatus } from '../lib/claimStatus.ts';
import { ClaimStatusRow, type ClaimStatusRowProps } from './ClaimStatusRow.tsx';

const CLAIM: ClaimStatus = { id: 'CLM-1001', type: 'Water damage', status: 'In review', updatedOn: '2026-12-18' };

const render = (props: ClaimStatusRowProps) => renderToStaticMarkup(createElement(ClaimStatusRow, props));

test('every status is written in words beside the claim and its date', () => {
  for (const status of ['Received', 'In review', 'Approved', 'Paid', 'Declined'] as const) {
    const html = render({ claim: { ...CLAIM, status } });
    assert.match(html, /<h3>Water damage<\/h3>/);
    assert.match(html, /<p>CLM-1001\. Updated on <time dateTime="2026-12-18">18 December 2026<\/time><\/p>/);
    assert.match(html, new RegExp(`>${status}</span>`));
  }
  // @ts-expect-error A status outside the five does not compile.
  render({ claim: { ...CLAIM, status: 'Lost' } });
});

test('the policy is shown when given', () => {
  assert.match(render({ claim: CLAIM, policy: { id: 'POL-2001', type: 'Home' } }), /CLM-1001, Home, POL-2001\. Updated/);
});

test('a staff note on the claim is never shown', () => {
  const claim = { ...CLAIM, internalNote: 'Staff only' };
  assert.doesNotMatch(render({ claim }), /Staff only/);
});
