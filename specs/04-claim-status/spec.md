# 04 Claim status component

## Problem

The markup for a claim's status sits inside the portal page, so nothing else can use it and no test covers it. In the chat, the status appears only in the model's own words, and a model can word it wrongly.

## User stories

- As a customer, I see a claim's status shown the same way on the page and in the chat.
- As a customer, I can compare the assistant's answer with a card built from the lookup itself.
- As a developer, I can use the component from its doc without reading its source.

## Requirements

- **R1:** The system shall have one React component that shows a claim's type, ID, status and last update.
- **R2:** The component shall take only the four fields the chat may see (00's C5), so that `internalNote` cannot reach it by type or by output.
- **R3:** The portal page shall show its claims with this component and keep everything it shows today, including the policy.
- **R4:** When a lookup in the chat finds a claim, the chat shall show that claim with this component under the answer. The card shall be built from the tool's result, never from the model's text.
- **R5:** When a lookup is still running, finds nothing, fails, or returns something that is not a claim, the chat shall show no card and keep working.
- **R6:** The status shall always be written in words. Color only supports it.
- **R7:** The component shall have a usage doc with an example, its props, its statuses and its accessibility notes. The README shall link to it.
- **R8:** Tests shall cover the component's output and the reading of tool results, and run with `npm test`.

## Out of scope

- Publishing the component as an npm package, or a Storybook.
- Filing, changing or filtering claims.
- New fields in the lookup, and changes to the endpoint.
- New dependencies.

## Acceptance criteria

- **AC-1:** A test renders the component for each of the five statuses and finds the type, the ID, the status in words, and the date both in words and as a machine-readable `<time>`.
- **AC-2:** A test passes the component a claim that also holds an `internalNote`, and the note is not in the output. Passing a status outside the five fails the type check.
- **AC-3:** Tests of the result reader give a claim for a real result from the endpoint, and nothing for: a running lookup, a claim that was not found, text that is not JSON, JSON with a missing or wrongly typed field, an unknown status, and a different tool's result.
- **AC-4:** The page shows the same words for CLM-1001 and CLM-1002 as before, including the policy type and ID.
- **AC-5:** In the live chat, "What is the status of claim CLM-1001?" shows a card with "In review", and asking about CLM-1003 (another user's claim) shows none. Manual, needs an AI account.
- **AC-6:** In light and dark, at 1280 px and 320 px, the page and the card do not scroll sideways, and text contrast is at least 4.5:1.
- **AC-7:** Copying the doc's example into a page passes the type check and shows the claim.
- **AC-8:** The README links to the doc and has no TODO left. Lint, typecheck, test and build exit 0, and `package.json` has no new dependency.
