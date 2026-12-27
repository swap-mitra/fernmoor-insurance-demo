# 08 Manual light and dark switch: design

## Approach

The theme lives in one place, `data-aic-theme` on `<html>`, which already styles the page and the chat (07). `auto` follows the system. The button sets it to `light` or `dark` and saves the choice.

## Files touched

| File | Change | Requirements |
| --- | --- | --- |
| `app/ThemeSwitch.tsx` | New client component, the button | R1, R2, R3, R5, R6 |
| `app/layout.tsx` | Inline script that applies the saved theme, in `<head>` | R3, R4, R5 |
| `app/page.tsx` | Button beside the chat button, title and intro in `<hgroup>` | R1 |
| `app/globals.css` | Button style, status tints keyed on the attribute | R1, R6 |

## Details

- **Press:** the button reads the theme on screen (the attribute, or the system setting when it is `auto`) and sets the opposite. It keeps no React state, so server and browser render the same HTML.
- **Storage:** `localStorage` key `theme`, value `light` or `dark`. Any other value is ignored, since the visitor can edit it.
- **No flash (R4):** the script runs in `<head>`, before the body exists. It changes an attribute React rendered, so `<html>` has `suppressHydrationWarning`.
- **Name (R6):** the button has the fixed name "Switch between light and dark" and an inline SVG icon.
- **Status tints:** 07 keyed the dark values on the system setting alone. They now follow `data-aic-theme` the way AI Connect's tokens do.
- **Scope:** the button and the chat share a `<div>` in the header, so page styles are scoped to `main > hgroup` and `main > section`, and still do not reach the chat panel.

## Failure handling

Blocked storage throws on access. The script then leaves `auto`, and the button still switches the theme without saving it. Both are deliberate (R5), so nothing is shown to the visitor.

## Checks

Measured in headless Chrome and recorded in `tasks.md`, as in 07.

## Risks

A strict Content-Security-Policy would block the inline script. The demo sets none. If deployment (06) adds one, it needs a hash for this script.
