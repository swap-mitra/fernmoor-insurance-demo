# 08 Manual light and dark switch: tasks

- [x] **T1: Switch** (R1, R2, R5, R6; AC-1, AC-2, AC-5, AC-6). The button, its style, and the status tints keyed on the attribute.
- [x] **T2: Remember the choice** (R3, R4, R5; AC-3, AC-4, AC-5). Save on press, and apply in `<head>`.
- [x] **T3: Final checks** (AC-7). Contrast and width again, detector, lint, typecheck, test, build.

## Manual check log

| Date | Criterion | Result |
| --- | --- | --- |
| 2026-12-27 | AC-1, AC-2 | Pass on both system settings. Page, status tints and open chat all switch |
| 2026-12-27 | AC-3, AC-4 | Pass both ways. The saved theme was already set when the body was created |
| 2026-12-27 | AC-5 | Pass. With storage blocked: no errors, and the button switches the theme |
| 2026-12-27 | AC-6 | Pass. Tab, Enter and Space work, 2 px outline, name "Switch between light and dark" |
| 2026-12-27 | AC-7 | Pass. No sideways scroll at 320 px, lowest contrast 5.63:1 light and 6.74:1 dark, all commands exit 0 |

Checked in headless Chrome on Linux, on the production build and the dev server, with no console errors. A saved value that is not a theme is ignored. No screen reader or other browser was used.
