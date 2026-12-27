# 03 Metering and rate limiting

## Problem

Anyone can call `/api/mcp` directly, as often as they like, without the page. Before the portal goes public (06), one caller must not be able to flood it, and the owner needs to see how much the lookup is used.

## Two separate things

|                     | Rate limit                                 | Meter                         |
| ------------------- | ------------------------------------------ | ----------------------------- |
| Question it answers | Is this caller sending too much right now? | How much was the lookup used? |
| Counts              | Every POST to the endpoint                 | Every claim lookup that ran   |
| Counts by           | Visitor's network address                  | Customer the lookup was for   |
| Result              | Refuses the call                           | One log line                  |

## Measured today

One chat question costs 5 POST requests the first time, since AI Connect connects first, and 2 after that. 60 requests a minute therefore allows about 28 questions a minute from one address, far more than a person types.

## User stories

- As a customer, I never notice the limit in normal use.
- As the portal's owner, I can count lookups per customer from the logs.
- As the portal's owner, one noisy caller does not slow the portal for everyone.

## Requirements

- **R1:** When an address has sent 60 POST requests within a one minute window, the system shall refuse its further POST requests until the window ends.
- **R2:** When it refuses a request, the system shall answer 429, with a `Retry-After` header in whole seconds and a JSON-RPC error body, and shall not run a lookup.
- **R3:** One address reaching its limit shall not affect another address.
- **R4:** The system shall read the address only from a header that the host's own proxy sets and overwrites. Requests without that header shall share one limit.
- **R5:** The memory used for counting shall have a fixed upper bound, however many addresses call.
- **R6:** When a lookup runs, the system shall write one JSON log line with the event name, the time, the customer's ID and the outcome, `found` or `not_found`.
- **R7:** When it refuses a request for the limit, the system shall write one JSON log line with the event name and the time.
- **R8:** Log lines shall not hold a claim ID, claim data, a network address or any text a visitor typed.
- **R9:** A call refused for a malformed claim ID shall count toward the rate limit, but not on the meter.

## Out of scope

- A shared store such as Redis. Counts live in one server process. On a host that runs several copies, each copy counts alone, so the real limit is higher. The deployment spec (06) decides whether that is acceptable.
- Billing, quotas per month, API keys, and a usage page.
- A limit on page views, or on the visitor's own AI account.
- New dependencies.

## Acceptance criteria

- **AC-1:** From one address, 60 POST requests in a minute are answered normally and the 61st gets 429.
- **AC-2:** The 429 has a `Retry-After` of 1 to 60 and a JSON-RPC error body.
- **AC-3:** While one address is limited, another address still gets 200.
- **AC-4:** Once the window ends, the limited address gets 200 again.
- **AC-5:** Requests with no address header share one limit.
- **AC-6:** With the maximum number of addresses counted, a new address is refused and the count does not grow. Once a window ends, a new address is accepted.
- **AC-7:** Looking up `CLM-1001` writes one line with outcome `found`. `CLM-1003` and `CLM-9999` each write one with `not_found`. A malformed ID writes none.
- **AC-8:** No log line contains `CLM-`, the address or any claim data.
- **AC-9:** Removing the limit, the window reset, the address bound or the meter makes at least one test fail.
- **AC-10:** In a browser, a limited visitor who asks a question sees an error in the chat, and asking again after the window works. This is a manual check.
- **AC-11:** Lint, typecheck, test and build exit 0, and `package.json` has no new dependency.
