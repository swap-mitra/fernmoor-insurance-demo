# 06 Deployment

## Problem

The portal runs only on a developer's machine. Someone who wants to see it must clone and install it first.

## What Vercel gives us

Read in Vercel's docs on 2026-12-27.

| Fact                                                                                                                   | What it means here                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Vercel sets `X-Real-IP` to the same value as `X-Forwarded-For`, which it overwrites to prevent spoofing                | The limit from 03 counts real visitors. The docs state this for `X-Forwarded-For` only, so AC-4 tests `X-Real-IP` itself |
| Requests can share one instance, and Vercel adds instances as traffic grows                                            | The limit from 03 holds per instance, not in total                                                                       |
| The free Hobby plan includes one firewall rate limit rule, counted by IP address, for up to 1,000,000 allowed requests | One rule gives a limit that does not depend on how our code is scaled                                                    |
| Hobby keeps runtime logs for 1 hour                                                                                    | The meter from 03 can be read live, but there is no history                                                              |

## User stories

- As a visitor, I open a link and see the portal, with nothing to install.
- As a visitor with an AI account, I ask the chat about a claim there.
- As the portal's owner, a push to `main` updates the site.

## Requirements

- **R1:** The portal shall be served from a public HTTPS address on Vercel, with no Vercel login needed to view it.
- **R2:** When a commit reaches `main` on GitHub, Vercel shall build and publish it. When the build fails, the last good version shall stay online.
- **R3:** The build shall install dependencies from the lockfile with install scripts turned off, as the README does.
- **R4:** The endpoint shall count each visitor by the address Vercel reports, and a caller shall not be able to choose their own address.
- **R5:** A Vercel firewall rule shall limit `/api/mcp` to 60 requests a minute per IP address, in front of the limit from 03. The limit from 03 stays, so the portal is also protected on any other host.
- **R6:** The site shall run with no secret and no required environment variable.
- **R7:** The chat shall work on the public address with AI Wallet and with an OpenRouter sign-in.
- **R8:** The README and the GitHub repo page shall link to the live site.

## Out of scope

- A custom domain. The free `vercel.app` address is enough.
- A TensorPass site key and an Explore listing. The chat works without them.
- Keeping logs for more than an hour, alerts and uptime checks.
- A test pipeline on GitHub Actions. That would be a new feature.
- A Content-Security-Policy. It would need to allow the theme script (08) and AI Connect's addresses, which is a feature of its own.
- Paid Vercel features.

## What the owner does

These need the owner's own accounts, so they cannot be automated here:

1. Sign in to Vercel and import the GitHub repo.
2. Add the firewall rule in the Vercel dashboard.
3. Test the chat with a connected AI account.

## Acceptance criteria

- **AC-1:** In a browser with no Vercel login, the public address shows the portal over HTTPS. Plain HTTP redirects to HTTPS.
- **AC-2:** After a push to `main`, the live site serves that commit with no manual step.
- **AC-3:** The Vercel build log shows `npm ci --ignore-scripts`.
- **AC-4:** 70 requests sent within a minute from one machine, each with a different made-up `X-Real-IP` and `X-Forwarded-For`, still end in 429.
- **AC-5:** On the live address, 01's AC-1 to AC-6 pass: page content, lookup result, "not found", malformed ID, tool list, 413 and 405.
- **AC-6:** The Vercel project has no environment variable set by us.
- **AC-7:** The firewall rule is active, and its 429s appear in Vercel's firewall view.
- **AC-8:** On the live address, with a connected AI account, "What is the status of claim CLM-1001?" gives "In review". Checked with AI Wallet and with OpenRouter.
- **AC-9:** A lookup on the live site shows a `claim_lookup` line in Vercel's logs, with no claim ID or address in the line itself.
- **AC-10:** The README and the repo page link to the live address, and the link opens the portal.
