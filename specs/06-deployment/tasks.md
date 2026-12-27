# 06 Deployment: tasks

- [x] **T1: Build settings** (R3, R6). Add `vercel.json`. Check: a clean clone installs with that command and builds with no environment variable.
- [x] **T2: Import the repo** (R1, R2, R6; AC-1, AC-3, AC-6). Owner.
- [x] **T3: Firewall rule** (R5; AC-7). Owner.
- [x] **T4: Check the live site** (R1, R4; AC-1, AC-4, AC-5).
- [x] **T5: Links in the README and on the repo page** (R8; AC-10). Its push also checks AC-2.
- [x] **T6: Live chat and logs** (R7; AC-8, AC-9). Owner.

## Check log

| Date | Criterion | Result |
| --- | --- | --- |
| 2026-12-27 | T1 | Pass. A clean clone installed with the command in `vercel.json` and built with no environment variable |
| 2026-12-27 | AC-1 | Pass at https://fernmoor-insurance-demo.vercel.app. HTTP redirects with 308, no login asked |
| 2026-12-27 | AC-5 | Pass on the live address |
| 2026-12-27 | AC-4 | Partly. One at a time, the 61st request got 429, and requests with a faked `X-Real-IP` or `X-Forwarded-For` were still refused, so Vercel overwrites both. 75 requests sent 5 at a time all passed, since several instances count separately. Repeat once the firewall rule (T3) is active |
| 2026-12-27 | AC-10 | Pass. Links added to the README and the repo page |
| 2026-12-27 | AC-2 | Pass. Vercel reported the README commit as deployed with no manual step |
| 2026-12-27 | AC-4 | Pass with the firewall rule. 90 requests sent 5 at a time, each with a different faked address: 60 got 200 and 30 got 429, all from the firewall. After a minute, 200 again |
| 2026-12-27 | AC-7 | Rule active, seen from its own 429 answers (`x-vercel-mitigated: deny`). Firewall view in the dashboard not looked at yet |
| 2026-12-27 | AC-9 | Pass. The owner's Vercel log export shows `claim_lookup` lines with only the event, time, demo customer and outcome |
| 2026-12-27 | AC-3, AC-6, AC-7 | Pass, reported by the owner |
| 2026-12-27 | AC-8 | Pass through OpenRouter, reported by the owner. Not confirmed with AI Wallet |
