# AI scope for the Fernmoor portal

## What the portal does today

- **Shows claims and policies on one page.** Each claim's status is a text label (`app/page.tsx`).
- **Protects claims on the server.** Another customer's claim reads the same as a missing one (`lib/portal.ts`), and hostile lookups are tested (`app/api/mcp/route.test.ts`).
- **Has no login.** One demo customer is fixed in `lib/portal.ts`.
- **Cannot file or change a claim.** The data is read only and held in memory.
- **Keeps no usage history.** The host deletes logs after 1 hour (`specs/06-deployment`).

## What the AI does

It answers "where is my claim?" by calling one tool that returns four fields. This suits AI: customers ask it in many ways, the answer is one fact, and a wrong lookup changes nothing. It also explains insurance terms.

## What the AI should not do

| Task | Why not |
| --- | --- |
| Decide or predict a claim | It cannot see the evidence |
| Advise on what cover to buy | Bad advice costs the customer money |
| Check who the customer is | A model can be tricked, so the server must decide |
| Read staff notes | What the model never receives, it cannot leak |
| Change or file a claim | There is no login or confirmation step yet |

## Next steps, in order

1. **Real login,** before any real data.
2. **Lasting usage logs,** before anyone relies on the numbers.
3. **Listing the customer's own claims in the chat,** so they need no claim ID. Only after login.
4. **Filing a claim by chat.** Only with a confirmation screen.

## Open risks

- The chat's topic limits run in the visitor's browser and depend partly on the model (`specs/02-prompt-injection`).
- Without the host's firewall rule, parallel requests can pass the rate limit (`specs/06-deployment/tasks.md`).
- Claim data reaches the visitor's chosen AI provider. Review this before using real data.
