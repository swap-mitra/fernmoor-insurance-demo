# 00 Product: insurance portal demo

## Vision

A small mock insurance portal that shows an AI chat answering from a site's own data safely. A customer asks about a claim, the chat looks it up through one narrow tool, and the answer runs on the customer's own AI account through AI Connect.

## Users

- **Customer:** wants the status of their own claim without searching the portal. In this demo, one fixed fictional user.
- **Developer reading the repo:** wants to run it in minutes and see how the tool, its limits and its tests work.

## Feature map

| Spec | Feature                    | Outcome                                                                      | Depends on |
| ---- | -------------------------- | ---------------------------------------------------------------------------- | ---------- |
| 01   | Portal and claim lookup    | The page lists policies and claims, and the chat looks up a claim's status   | none       |
| 02   | Prompt injection and scope | Hostile input gets no private data, and the chat stays an insurance helper   | 01         |
| 03   | Metering and rate limiting | The endpoint counts calls and refuses callers over a limit                   | 01         |
| 04   | Claim status component     | A documented, tested React component shows a claim's status                  | 01         |
| 05   | Audit and AI scope         | Half a page on what AI should and should not do in this portal               | 01         |
| 06   | Deployment                 | The portal and its chat work at a public HTTPS address                       | 01, 03     |
| 07   | Portal UI and dark mode    | The page is clear on any screen and follows the system light or dark setting | 01         |
| 08   | Theme switch               | A button switches the page and chat between light and dark, and is remembered | 07         |
| 09   | Branding                   | The demo has a name, icon, link preview and a complete GitHub page            | 01, 07     |

## Constraints

- **C1:** Next.js, React 19, strict TypeScript, npm. Ask before adding a runtime dependency.
- **C2:** All data is fictional and in memory. No database.
- **C3:** Access limits and input checks live on the server. The prompt is never the only protection.
- **C4:** The user is set on the server and is never a tool argument.
- **C5:** The chat may see only a claim's ID, type, status and last update.
- **C6:** Use only AI Connect APIs found in its docs or source. Free answers stay off.
- **C7:** No secrets in the repo. The TensorPass site key is public and optional.
- **C8:** Lint, typecheck, test and build pass before a feature is done.

## Out of scope

Real login, real customer data, filing or changing claims, and payments.

## Acceptance criteria

- **AC-1:** Following only the README, a developer can start the app and open the portal page.
- **AC-2:** With an AI account connected, asking for the status of `CLM-1001` gives "In review".
- **AC-3:** Looking up another user's claim gives the same response as looking up a missing one.
- **AC-4:** `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` all exit 0.
- **AC-5:** The public HTTPS address opens the portal page, and AC-2 and AC-3 hold there.
