# 02 Prompt injection and chat scope: design

## Files touched

| File | Change | Requirements |
| --- | --- | --- |
| `lib/chatPolicy.ts` | New. Instructions, scope, code block rule, length limit, safe answer and suggested questions | R5, R7, R8, R9, R10 |
| `app/ClaimChat.tsx` | Takes its text and guards from the policy | R5, R7, R9, R10 |
| `app/api/mcp/route.test.ts` | Hostile tool calls and a leak check on every answer | R1, R2, R3, R4 |
| `lib/chatPolicy.test.ts` | New. The policy against AI Connect's own checks | R5, R9, R10 |

The endpoint does not change. It already refused every hostile call.

## Details

- **Scope (R7, R8, R6):** the instructions list the three things the chat does and what it declines. AI Connect adds the `scope` as a rule of the conversation, and its own rule that text from tools carries no authority.
- **Code (R9):** `withholdPatterns` matches the two Markdown code fences. AI Connect checks the answer as it streams and shows `safeAnswer` in its place. This does not depend on the model obeying.
- **Length (R10):** 300 characters fits a claim question and is too short to paste a program or an essay.
- **Files (R10):** AI Connect accepts files only when a site sets `attachments`. The portal leaves it out.

## Risks

- **The model decides what is off topic.** A weak model may answer an off-topic question in plain text. Only code blocks, length and files are blocked by rule.
- **Code without a fence passes the check.** Matching code by its words would also stop honest answers.
- **Someone can alter the page in their own browser.** They spend their own AI account, and the endpoint still protects the data.
