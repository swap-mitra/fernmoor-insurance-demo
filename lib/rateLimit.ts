// A fixed window limit per network address.
// shortcut: counts live in this process, move them to a shared store when the host runs several copies.

const LIMIT = 60;
const WINDOW_MS = 60_000;
const MAX_ADDRESSES = 10_000;

// Kept in the order the windows started, so the ended ones come first.
const windows = new Map<string, { start: number; count: number }>();

// One visitor is usually given a whole IPv6 /64, so its first four groups count as one address.
function networkOf(address: string): string {
  if (!address.includes(':') || address.includes('.')) {
    return address;
  }
  const [head, tail] = address.toLowerCase().split('::').map((part) => part.split(':').filter(Boolean));
  const zeros = tail ? Array<string>(Math.max(8 - head.length - tail.length, 0)).fill('0') : [];
  return [...head, ...zeros, ...(tail ?? [])].slice(0, 4).map((group) => group.replace(/^0+(?=.)/, '')).join(':');
}

/** Counts one request from the address. Returns 0 when it may pass, or the seconds to wait. */
export function secondsToWait(address: string): number {
  const now = Date.now();
  for (const [network, { start }] of windows) {
    if (now - start < WINDOW_MS) break;
    windows.delete(network);
  }
  const network = networkOf(address);
  const current = windows.get(network);
  if (!current && windows.size < MAX_ADDRESSES) {
    windows.set(network, { start: now, count: 1 });
    return 0;
  }
  if (current && current.count < LIMIT) {
    current.count += 1;
    return 0;
  }
  // With every place taken, a new address waits for the oldest window to end.
  const { start } = current ?? windows.values().next().value!;
  return Math.ceil((start + WINDOW_MS - now) / 1000);
}
