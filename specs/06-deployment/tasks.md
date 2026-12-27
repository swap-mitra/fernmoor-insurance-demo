# 06 Deployment: tasks

- [x] **T1: Build settings** (R3, R6). Add `vercel.json`. Check: a clean clone installs with that command and builds with no environment variable.
- [ ] **T2: Import the repo** (R1, R2, R6; AC-1, AC-3, AC-6). Owner.
- [ ] **T3: Firewall rule** (R5; AC-7). Owner.
- [ ] **T4: Check the live site** (R1, R4; AC-1, AC-4, AC-5).
- [x] **T5: Links in the README and on the repo page** (R8; AC-10). Its push also checks AC-2.
- [ ] **T6: Live chat and logs** (R7; AC-8, AC-9). Owner.

## Check log

| Date | Criterion | Result |
| --- | --- | --- |
| 2026-12-27 | T1 | Pass. A clean clone installed with the command in `vercel.json` and built with no environment variable |
| 2026-12-27 | AC-1 | Pass at https://insurance-portal-demo-chi.vercel.app. HTTP redirects with 308, no login asked |
| 2026-12-27 | AC-5 | Pass on the live address |
| 2026-12-27 | AC-4 | Partly. One at a time, the 61st request got 429, and requests with a faked `X-Real-IP` or `X-Forwarded-For` were still refused, so Vercel overwrites both. 75 requests sent 5 at a time all passed, since several instances count separately. Repeat once the firewall rule (T3) is active |
| 2026-12-27 | AC-10 | Pass. Links added to the README and the repo page |
