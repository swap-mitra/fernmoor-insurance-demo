# 04 Claim status component: tasks

- [x] **T1: Component and page** (R1, R2, R3, R6, R8; AC-1, AC-2, AC-4).
- [x] **T2: Card in the chat** (R4, R5, R8; AC-3, AC-5, AC-6).
- [x] **T3: Doc and README** (R7; AC-7, AC-8).
- [x] **T4: Live chat check with a real AI account** (AC-5). Owner.

## Check log

| Date | Criterion | Result |
| --- | --- | --- |
| 2026-12-27 | AC-1, AC-2, AC-3 | Pass in `npm test`. Nine deliberate breaks each made a test fail |
| 2026-12-27 | AC-4 | Pass. The page text is identical to the live site before the change |
| 2026-12-27 | AC-5 | Pass with a stand-in AI in the real panel and endpoint. It wrongly said "Approved", and the card still said "In review". No card for CLM-1003, a malformed ID or a general question. |
| 2026-12-27 | AC-5 | Pass, reported by the owner with a real AI account. Through `openrouter/auto` |
| 2026-12-27 | AC-6 | Pass in headless Chrome. No sideways scroll, lowest contrast 5.63:1 light and 6.74:1 dark |
| 2026-12-27 | AC-7 | Pass. The doc's example compiles and shows the claim |
| 2026-12-27 | AC-8 | Pass. No new dependency |

Also checked: the built browser files hold no staff note.
