# 07 Portal UI and dark mode: design

## Approach

The page is a tool, not a landing page, so it stays quiet: one system font, one column, and color used only for claim status. Two full-width lists with row dividers replace the stacked cards.

```
Your insurance                         [Claims assistant]
Demo portal. All policies and claims are made up.

Claims
+---------------------------------------------------------+
| Water damage                              ( In review ) |
| CLM-1001, Home, POL-2001. Updated on 18 December 2026   |
|---------------------------------------------------------|
| Windscreen                                     ( Paid ) |
| CLM-1002, Car, POL-2002. Updated on 30 November 2026    |
+---------------------------------------------------------+

Policies
+---------------------------------------------------------+
| Home                                                    |
| POL-2001. Renews on 1 April 2027                        |
+---------------------------------------------------------+
```

On a narrow screen, the button drops under the title and the status under the claim type.

## Files touched

| File | Change | Requirements |
| --- | --- | --- |
| `app/layout.tsx` | `data-aic-theme="auto"` on `<html>` | R1 |
| `app/page.tsx` | Claims first, status element, policy name, dates in words | R2, R3, R4, R5 |
| `app/globals.css` | Layout, list and status styles, narrow screens | R1, R3, R6, R7, R8 |
| `lib/portal.ts` | `formatDate(isoDate)` | R4 |
| `lib/portal.test.ts` | Test for `formatDate` | R4 |
| `package.json` | Test command also covers `lib/`. No new dependency | R4 |

## Details

- **Dark mode (R1):** AI Connect's stylesheet already has dark values for its `--aic-*` tokens. `data-aic-theme="auto"` turns them on when the system is dark. On `<html>` it reaches both the page and the chat, with no JavaScript and no flash on load.
- **Status (R3):** `<span class="status" data-status="In review">In review</span>`. The text is always the status itself, and the tint only supports it.

  | Statuses | Tint, light | Tint, dark |
  | --- | --- | --- |
  | Received, In review | `--aic-cyan-faint` | `--aic-cyan-faint` |
  | Approved, Paid | `#d8f3df` | `#143a22` |
  | Declined | `#fbe0dc` | `#4a1d17` |

  AI Connect has no success or soft danger tint, so those two are the page's own, set as `--status-good` and `--status-bad` with a dark value in a `prefers-color-scheme` rule. The build's CSS compiler breaks `light-dark()` in the light theme here, so it is not used.
- **Scope:** the chat panel renders inside the page's header, so page styles are scoped to `main > header > hgroup` and `main > section` and do not reach it.
- **Dates (R4):** `Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })`. UTC matters: without it, a server west of UTC shows the day before. Each date is in `<time dateTime="2026-12-18">`, so the ISO form stays in the attribute, not in visible text.
- **Contrast (R7):** calculated from the token values. The lowest is muted text on the light page background, at 5.6:1. Ink on every status tint is above 10:1 in both themes. The build measures this again on the rendered page.
- **Focus (AC-8):** the chat button keeps AI Connect's own focus style.

## Failure handling

The page renders fixed data on the server, so it has no loading or error state. No endpoint, tool or chat behavior changes.

## Checks

- **Automated:** `formatDate`, run with the time zone set west of UTC. The existing lookup test stays as it is.
- **Manual, recorded in `tasks.md`:** AC-1 to AC-9 in headless Chrome, in light and dark, at 320 px and 1280 px. Adding a browser test tool would need a new dependency, which the spec rules out.

## Risks

- **AI Connect could rename a token or the theme attribute.** The lockfile pins 0.1.27, so this can only happen on an upgrade.

## Open questions

None.
