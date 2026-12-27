# ClaimStatusRow

Shows one claim: its type, ID, status and last update. The portal page uses it for each claim, and the chat uses it for the card under an answer. It holds no state, so it works in server and client components.

## Example

```tsx
import { ClaimStatusRow } from './ClaimStatusRow.tsx';

export default function Example() {
  return (
    <ClaimStatusRow
      claim={{ id: 'CLM-1001', type: 'Water damage', status: 'In review', updatedOn: '2026-12-18' }}
      policy={{ id: 'POL-2001', type: 'Home' }}
    />
  );
}
```

The import path is for a file in `app/`. The styles are in `app/globals.css`, under `.claim` and `.status`.

## Props

| Prop | Type | Notes |
| --- | --- | --- |
| `claim` | `ClaimStatus` | Required. `id`, `type`, `status`, and `updatedOn` as `YYYY-MM-DD` |
| `policy` | `{ id, type }` | Optional. Shown after the claim's ID |

It shows only these fields. In a client component, pass only these fields too: React sends every prop to the browser, shown or not.

## Statuses

| Status | Color |
| --- | --- |
| `Received`, `In review` | Blue |
| `Approved`, `Paid` | Green |
| `Declined` | Red |

Any other status fails the type check.

## In the chat

`claimFound(toolName, result)` in `lib/claimStatus.ts` turns a tool result into a `claim`. It gives `undefined` for a running, failed or unexpected result, and then the chat shows no card. The card comes from the lookup, not from the model's words, so a visitor can check the answer against it.

## Accessibility

- The status is always written in words. Color only supports it.
- The claim's type is an `h3`, so place the component under an `h2`.
- The date is a `<time>` element with a machine-readable value.
