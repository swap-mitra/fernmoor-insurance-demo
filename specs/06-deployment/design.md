# 06 Deployment: design

## Files touched

| File | Change | Requirements |
| --- | --- | --- |
| `vercel.json` | New. Install command `npm ci --ignore-scripts` | R3 |
| `README.md` | Live link, once the address is known | R8 |

No application code changes. Vercel detects Next.js by itself, and its GitHub connection publishes each push to `main` (R2).

## Settings in Vercel

- **Project:** import `swap-mitra/fernmoor-insurance-demo`, with the detected settings and no environment variables (R6).
- **Firewall rule (R5):**

  | Setting | Value |
  | --- | --- |
  | Name | Limit claim lookup |
  | If | Request path equals `/api/mcp` |
  | Then | Rate limit, fixed window, 60 seconds, 60 requests, by IP address |
  | When over | 429 |

  The rule has to be published after it is saved.

## Failure handling

- **A build fails:** Vercel keeps serving the last good version.
- **The firewall refuses a call:** its 429 comes from Vercel, without our JSON-RPC body. The chat shows an error either way.
- **A bad version goes live:** promote the previous deployment in the Vercel dashboard, then fix `main`.

## Risks

- **Usage over the free allowance** pauses the feature until 30 days have passed, by Vercel's docs. The firewall rule makes that unlikely.
- **Pushes go live without tests running first.** The build includes a type check, but not `npm test`. Run the commands in `AGENTS.md` before pushing.
