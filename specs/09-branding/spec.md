# 09 Branding and repo presentation

## Problem

The site has no icon and a generic name, a shared link shows no picture, and the GitHub repo has no license, topics or screenshot. It reads as a scaffold.

## Decisions by the owner

- The name is **Fernmoor**. A web search on 2026-12-27 found no insurer with that name. This was not a trademark check.
- The repo becomes `fernmoor-insurance-demo`, and the live address changes to match.
- The license is MIT.

## User stories

- As a visitor, I recognize the site by its name and icon, and I can tell it is a demo.
- As someone sent the link, I see a proper preview before opening it.
- As a developer on GitHub, I understand the project from the repo page and may reuse the code.

## Requirements

- **R1:** The page header shall show the icon and the name Fernmoor. The browser tab shall show the icon, and a title with the name and the word "demo".
- **R2:** The page shall keep saying that all policies and claims are made up.
- **R3:** The icon shall be readable at 16 px, on light and dark, and the site shall also give phones a home screen icon.
- **R4:** When the link is shared, the preview shall show a 1200 by 630 picture with the icon, the name and what the demo does.
- **R5:** The name shall be used the same way in the page, chat instructions, README, `AGENTS.md`, specs and `package.json`.
- **R6:** The README shall open with the icon and name, one sentence on what it is, the live link and a screenshot that follows the reader's light or dark theme.
- **R7:** The repo shall have an MIT `LICENSE`, a description, the live link and topics. The empty Wiki and Projects tabs shall be off.
- **R8:** After the rename, every link in the repo and on its page shall open the new addresses.

## Out of scope

- Layout, colors and components from 07. The icon's green is used in the icon and the preview picture only.
- A marketing page, a slogan, web fonts and new dependencies.
- Any claim to be a real insurer: no license numbers, address, phone number or reviews.

## What the owner does

1. Change the address in Vercel's dashboard.
2. Upload the preview picture in the GitHub repo settings. GitHub has no command for it.

## Acceptance criteria

- **AC-1:** The page header shows the icon and "Fernmoor", in light and dark, at 1280 px and 320 px, without sideways scrolling.
- **AC-2:** The served page has a title with "Fernmoor" and "demo", and links to an SVG icon and a 180 px Apple icon. Both load.
- **AC-3:** The page still says "All policies and claims are made up."
- **AC-4:** The served page names a preview picture by its full public address, and that picture loads at 1200 by 630.
- **AC-5:** No tracked file outside `specs/` still says "Insurance portal demo", and no file links to the old addresses.
- **AC-6:** `gh repo view` shows the new name, a description, the live link, at least 5 topics and the MIT license, with Wiki and Projects off.
- **AC-7:** The old GitHub link redirects to the new one, and the new live address opens the portal.
- **AC-8:** 01's AC-1 to AC-6 and 07's AC-6 to AC-8 still pass, all commands exit 0, and there is no new dependency.
