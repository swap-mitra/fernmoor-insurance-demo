# Fernmoor

Demo portal of a made-up insurer with an AI Connect chat that looks up a claim's status through one MCP tool.
Next.js, React 19 and strict TypeScript. All data is made up.

## Specs

Built spec-first. Read these before changing behavior:

- `specs/README.md`: status table, one row per feature and one column per gate (spec, design, tasks, build).
  Nothing moves to the next gate without sign-off.
- `specs/00-product/spec.md`: vision, feature map and constraints.
- `specs/NN-name/`: one folder per feature. `tasks.md` holds the checklist and the manual check log.

If the code shows a spec is wrong, update the spec first. A new idea gets a new spec number; don't widen an
approved spec.

## Commands

```bash
npm ci --ignore-scripts
npm run dev
npm run lint
npm run typecheck
npm test                   # node:test, no server needed
npm run build
```

The live chat needs AI Wallet or an OpenRouter sign-in, so it is a manual check. Say when it was not run.

## Layout

- `lib/portal.ts`: mock data and `findClaim`. Server only.
- `lib/claimStatus.ts`: the claim fields the chat may see, date wording, and `claimFound`, which reads a tool result.
- `app/ClaimStatusRow.tsx`: one claim, on the page and in the chat. Its doc is `docs/claim-status.md`.
- `test/loadTsx.js`: lets `npm test` load components.
- `app/api/mcp/route.ts`: the lookup endpoint, a stateless MCP server with the tool `get_claim_status`.
- `lib/rateLimit.ts`: 60 requests a minute per address, counted in memory.
- `lib/chatPolicy.ts`: the chat's instructions, scope and answer checks. Public text, since the browser receives it.
- `app/ClaimChat.tsx`: the chat, which runs in the browser.
- `app/ThemeSwitch.tsx`: the light and dark button. The theme is `data-aic-theme` on `<html>`, set early in `app/layout.tsx`.
- `app/page.tsx`: the portal page, rendered on the server.

## Rules

- The user is set on the server and is never a tool argument. Another user's claim reads the same as a missing one.
- The tool returns only a claim's ID, type, status and last update. `internalNote` never leaves the server.
- Browser code imports only types from `lib/portal.ts`, since the file holds the staff notes.
- Log lines never hold a claim ID, claim data, a network address or visitor text.
- Input checks and access limits live in the endpoint, never only in the prompt.
- Use only AI Connect APIs found in its docs or source. Keep `freeAnswers: false`.
- Colors come from the `--aic-*` tokens where one fits, so the page and the chat match.
- Imports in `lib/` and `app/api/` are relative with extensions, since the tests run them in plain Node.
- ESLint stays on 9 and TypeScript on 6.0 until the lint plugins support newer ones.
- Never commit `.env.local`.

## Commits

Plain imperative subjects. Commit or push only when asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
