<img src="app/icon.svg" width="72" alt="">

# Fernmoor

A demo insurance portal where an AI chat looks up the status of a claim, built with [TensorPass AI Connect](https://github.com/tensorpass/aiconnect). Visitors connect their own AI account, so the portal needs no AI key and pays for no answers. Fernmoor is a made-up insurer, and so are its policies and claims.

**Live demo:** https://fernmoor-insurance-demo.vercel.app

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/portal-dark.png">
  <img src="docs/portal-light.png" alt="The Fernmoor portal, with a list of claims and their statuses, and a button that opens the claims assistant">
</picture>

## Run it

Needs Node.js 24 or later.

```bash
npm ci --ignore-scripts
npm run dev
```

1. Open http://localhost:3000 and click **Claims assistant**.
2. Connect with [AI Wallet](https://tensorpass.app/wallet) or an OpenRouter sign-in.
3. Ask "What is the status of claim CLM-1001?"

A TensorPass site key is optional. To use one, copy `.env.example` to `.env.local` and set it there.

Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## What it uses from TensorPass

| AI Connect feature | Use here |
| --- | --- |
| `AiChatPanel` | The claims assistant, with sign-in through [AI Wallet](https://tensorpass.app/wallet) or OpenRouter |
| `mcp` | Connects the chat to the portal's claim lookup |
| `guards` | Help keep questions and answers to insurance |
| `renderToolResults` | Shows the looked-up claim as a card, so the visitor can check the answer |
| `--aic-*` colors | Give the page and the chat one light and dark theme |

The packages are `@tensorpass/aiconnect` and `@tensorpass/aiconnect-react`. `npm test` also runs the lookup through AI Connect's own `McpToolSource`.

## How it works

- `lib/portal.ts` holds the mock data and `findClaim`, which returns four fields of a user's own claim.
- `app/api/mcp/route.ts` is the lookup endpoint. AI Connect reads tools over MCP, so it is an MCP server with one tool, `get_claim_status`.
- `lib/chatPolicy.ts` keeps the chat an insurance helper: its instructions, scope, question length and a block on code in answers.
- `app/ClaimChat.tsx` is the chat. The browser calls the tool and passes the result to the visitor's model. It also shows the result as a card, so the visitor can check the answer.
- `app/ClaimStatusRow.tsx` shows a claim on the page and in that card. See [how to use it](docs/claim-status.md).

The endpoint checks the claim ID and only looks among the demo user's claims. Another user's claim gets the same answer as a missing one. Each network address gets 60 requests a minute, counted in the server's memory, and each lookup writes one JSON log line. There is no login: the demo user is fixed on the server, so do not put real data behind this.

The endpoint is what protects the data. The chat policy runs in the visitor's browser on their own AI account, so it guides the chat but cannot bind someone who alters the page. `npm test` covers hostile tool calls and the policy's checks.

[What AI should and should not do in this portal](docs/ai-scope.md)

## License

[MIT](LICENSE)
