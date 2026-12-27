# 07 Portal UI and dark mode: tasks

Tick a task only when its check has passed.

- [x] **T1: Dates in words** (R4, AC-4). Add `formatDate` to `lib/portal.ts` with a test in `lib/portal.test.ts`, and make `npm test` cover `lib/`.
  - Check: the test passes with the time zone set west of UTC, and fails when `timeZone: 'UTC'` is removed.
- [x] **T2: Page structure** (R2, R3, R4, R5; AC-2, AC-3, AC-4, AC-5). In `app/page.tsx`, put claims first, give each status its own element, name each claim's policy, and show dates with `formatDate`.
  - Check: the served HTML meets AC-2 to AC-5.
- [x] **T3: Dark mode and styles** (R1, R3, R6, R7, R8; AC-1, AC-6, AC-7, AC-8). Set `data-aic-theme="auto"` in `app/layout.tsx`, and write the list, status and narrow-screen styles in `app/globals.css`.
  - Check: AC-1, AC-6, AC-7 and AC-8 measured in Chrome, in light and dark, at 320 px and 1280 px.
- [x] **T4: Final checks** (AC-9, AC-10). Run Impeccable's detector on `app/`, then lint, typecheck, test and build. Recheck feature 01's AC-1 to AC-6, and confirm `package.json` has no new dependency.
  - Check: all pass, and any detector finding left has a written reason below.

## Manual check log

| Date | Criterion | Theme and width | Result |
| --- | --- | --- | --- |
| 2026-12-27 | AC-1 | Both, 1280 and 320 | Pass. Light: page `246,247,249`, chat `255,255,255`. Dark: page `14,15,19`, chat `23,24,29` |
| 2026-12-27 | AC-2, AC-3, AC-4, AC-5 | Both, 1280 and 320 | Pass, read from the rendered page |
| 2026-12-27 | AC-6 | Both, 320 | Pass. Scroll width 305 with a visible scrollbar, 320 with the chat open |
| 2026-12-27 | AC-7 | Both, 1280 and 320 | Pass. Lowest contrast 5.63:1 in light, 6.74:1 in dark |
| 2026-12-27 | AC-8 | Both, 1280 and 320 | Pass. Tab reaches the button, 2 px outline, Enter opens the chat |
| 2026-12-27 | AC-9 | n/a | Pass. Detector returned no findings |
| 2026-12-27 | AC-10 | n/a | Pass. Feature 01 AC-1 to AC-6 rechecked, no new dependency |

Checked in headless Chrome on Linux only. No phone, other browser or screen reader was used.

## Found while building

- The build broke `light-dark()` in the light theme, so the green tint was missing. Replaced with two variables and a media query, and `design.md` updated.
- Page styles reached the chat panel, which renders inside the page header. Selectors are now scoped, and no page rule matches anything in the panel.
