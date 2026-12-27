# 03 Metering and rate limiting: design

## Files touched

| File | Change | Requirements |
| --- | --- | --- |
| `lib/rateLimit.ts` | New. `secondsToWait(address)` counts a request and returns 0 or the seconds to wait | R1, R3, R5 |
| `app/api/mcp/route.ts` | Limit check before anything else, and the log lines | R2, R4, R6, R7, R8, R9 |
| `lib/rateLimit.test.ts`, `app/api/mcp/usage.test.ts` | New tests | All |

## Details

- **Window:** fixed, starting at an address's first request. At the edge of two windows a caller can send up to 120 requests close together, which is fine for this purpose.
- **Address:** the `X-Real-IP` header, which Vercel and nginx overwrite. Without it, callers share the address `unknown`. That is always the case on a developer's machine.
- **IPv6:** the first four groups (a /64) count as one address, since one visitor usually holds that whole range.
- **Memory:** at most 10,000 addresses. Ended windows are dropped on each request. When all places are taken, new addresses are refused until the oldest window ends.
- **Log lines:** `{"event":"claim_lookup","at":"...","customerId":"user-1","outcome":"found"}` and `{"event":"rate_limited","at":"..."}`, on standard output.
- **Malformed IDs:** the MCP SDK refuses them before the lookup runs, so they never reach the meter.

## Risks

- **Several server copies count separately.** Left to 06.
- **A flood fills the log,** with one short line per refused request (R7).
- **Someone with 10,000 addresses can lock out new visitors for up to a minute.** The bound on memory is worth that.
