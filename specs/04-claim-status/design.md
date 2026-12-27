# 04 Claim status component: design

## Files

- `lib/claimStatus.ts`: the `ClaimStatus` type, `formatDate`, and `claimFound(toolName, result)`, which reads a tool result. Split from `lib/portal.ts` because the browser loads it, and `portal.ts` holds the staff notes.
- `app/ClaimStatusRow.tsx`: the component. Props: `claim`, and an optional `policy` for the portal page.
- `app/ClaimChat.tsx`: passes `renderToolResults` to `AiChatPanel` and draws one card per claim found.
- `test/loadTsx.js`: compiles `.tsx` for `npm test` with the TypeScript already installed, since Node cannot read JSX.
- `docs/claim-status.md`: the usage doc.

## Failure handling

`claimFound` checks the result with zod and gives `undefined` for anything that is not a claim. The chat then shows no card, and the panel already marks a failed lookup itself.

## Risks

- In a client component, React sends every prop to the browser, shown or not. The doc says to pass only the four fields.
- The chat keeps a conversation for the tab's visit, so a card can show an older status. The card shows its last update.
