import assert from 'node:assert/strict';
import test, { beforeEach, mock } from 'node:test';
import { secondsToWait } from './rateLimit.ts';

mock.timers.enable({ apis: ['Date'], now: 0 });
// Every test starts in a new window, with the earlier counts ended.
beforeEach(() => mock.timers.tick(60_000));

const send = (address: string, times: number) => Array.from({ length: times }, () => secondsToWait(address));

test('the 61st request waits, another address does not, and the next window lets it through', () => {
  assert.ok(send('198.51.100.1', 60).every((wait) => wait === 0));
  assert.equal(secondsToWait('198.51.100.1'), 60);
  assert.equal(secondsToWait('198.51.100.2'), 0);
  mock.timers.tick(59_500);
  assert.equal(secondsToWait('198.51.100.1'), 1);
  mock.timers.tick(500);
  assert.equal(secondsToWait('198.51.100.1'), 0);
});

test('addresses of one IPv6 /64 share a limit, however they are written', () => {
  send('2001:db8::1', 30);
  send('2001:0DB8:0:0:ffff::2', 30);
  assert.equal(secondsToWait('2001:db8:0:0:1:2:3:4'), 60);
  assert.equal(secondsToWait('2001:db8:0:1::1'), 0);
});

test('a full table refuses new addresses until a window ends', () => {
  for (let i = 0; i < 10_000; i += 1) {
    assert.equal(secondsToWait(`10.0.${i >> 8}.${i & 255}`), 0);
  }
  assert.equal(secondsToWait('192.0.2.1'), 60);
  assert.equal(secondsToWait('10.0.0.0'), 0, 'an address already counted still passes');
  mock.timers.tick(60_000);
  assert.equal(secondsToWait('192.0.2.1'), 0);
});
