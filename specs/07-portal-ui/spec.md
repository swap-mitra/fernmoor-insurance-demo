# 07 Portal UI and dark mode

## Problem

The page is a plain scaffold. Policies and claims look identical, a claim's status is buried in its title, dates are raw (`2026-12-18`), and the page stays light when the visitor's system is dark.

## User stories

- As a customer, I see at a glance where each claim stands.
- As a customer with a dark system theme, I get a dark page and a dark chat.
- As a customer on a phone, I can read everything and open the chat.
- As a customer using a keyboard or screen reader, I can do the same.

## Requirements

- **R1:** When the visitor's system prefers dark, the page and the chat shall both use dark colors. Otherwise both shall use light colors.
- **R2:** The system shall show claims before policies, since claims are what customers come to check.
- **R3:** The system shall show each claim's status as its own labelled element, apart from the claim type. The status shall be readable as text, and never by color alone.
- **R4:** The system shall show dates in words, such as "18 December 2026".
- **R5:** The page shall show which policy each claim belongs to by type and ID, such as "Home, POL-2001".
- **R6:** The page shall fit a 320 px wide screen without sideways scrolling.
- **R7:** Text shall meet WCAG AA contrast in both themes: 4.5:1, or 3:1 for large text.
- **R8:** Colors shall come from AI Connect's `--aic-*` tokens where one fits, so the page and the chat match.

## Out of scope

- A manual light/dark switch. The page follows the system setting.
- New portal features, such as claim detail pages, filters or filing a claim.
- Changes to the data the page or the chat can see, or to the lookup endpoint.
- Restyling inside the chat panel beyond its theme.
- A reusable claim status component with docs (04).
- New dependencies, web fonts and images.

## Acceptance criteria

- **AC-1:** With the browser set to prefer dark, the computed background of both the page and the open chat panel is dark. With light, both are light.
- **AC-2:** The Claims heading comes before the Policies heading in the HTML.
- **AC-3:** Each claim's status text ("In review", "Paid") is in its own element, and that element does not contain the claim type.
- **AC-4:** The page shows "18 December 2026", and no visible text has a date in `YYYY-MM-DD` form.
- **AC-5:** `CLM-1001` shows "Home" and `POL-2001`. `CLM-1002` shows "Car" and `POL-2002`.
- **AC-6:** At 320 px wide, the document's scroll width is not larger than the window's width.
- **AC-7:** Measured contrast of all page text meets R7 in both themes.
- **AC-8:** With the keyboard alone, a visitor can reach and open the chat, and the focused button has a visible outline.
- **AC-9:** Impeccable's detector reports no findings on `app/`, or each one left has a written reason.
- **AC-10:** Feature 01's AC-1 to AC-6 still pass, and `package.json` has no new dependency.
