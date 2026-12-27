# 08 Manual light and dark switch

## Problem

The page follows the system theme (07), so a visitor cannot choose the other one for this site alone.

## User stories

- As a customer, I switch the portal between light and dark with one button.
- As a returning customer, I find the theme I chose last time.

## Requirements

- **R1:** The page header shall have a button that switches the page and the chat between light and dark.
- **R2:** Until the visitor uses the button, the page shall follow the system setting, as in 07.
- **R3:** When the visitor has chosen a theme, the system shall keep it on this browser across reloads, whatever the system setting is.
- **R4:** When a page with a saved theme loads, it shall not show the other theme first.
- **R5:** If the browser blocks storage, the button shall still work until the page is closed or reloaded.
- **R6:** The button shall work by keyboard and tell screen readers what it does.

## Out of scope

- A third "follow the system again" choice. Clearing the site's data brings that back.
- Syncing the choice between browsers or accounts.
- New dependencies.

## Acceptance criteria

- **AC-1:** With the system on light, one press makes the page, the status tints and the open chat dark. A second press makes them light again. The same holds the other way round with the system on dark.
- **AC-2:** With nothing saved, the page matches the system setting in both themes.
- **AC-3:** After choosing dark on a light system, a reload shows dark. The same holds for light on a dark system.
- **AC-4:** On that reload, the theme is already set when the page body starts to render.
- **AC-5:** With `localStorage` blocked, the page loads without an error and the button still switches the theme.
- **AC-6:** The button is reachable with Tab, works with Enter and Space, has a visible focus outline, and has an accessible name.
- **AC-7:** 07's AC-6 (320 px width) and AC-7 (contrast) still pass, and lint, typecheck, test and build exit 0.
