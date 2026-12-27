# 01 Portal and claim lookup

This spec was written after the build. It describes what the code does today.

## Problem

A customer who wants to know where a claim stands has to find it in the portal. A chat can answer directly, but only if it reads real portal data and cannot reach anyone else's.

## User stories

- As a customer, I see my policies and claims on one page.
- As a customer, I ask the chat about a claim ID and get its current status.
- As a customer, I can trust that nobody else's chat shows my claims.

## Requirements

- **R1:** When the portal page loads, the system shall list the demo user's policies and claims, and no other user's.
- **R2:** When `get_claim_status` is called with the ID of the demo user's own claim, the system shall return that claim's ID, type, status and last update, and no other field.
- **R3:** When the ID belongs to another user or to no claim, the system shall return the same "not found" tool error for both.
- **R4:** When the ID is not `CLM-` followed by exactly 4 digits, the system shall refuse the call before any lookup.
- **R5:** The system shall take the user from the server, and shall not accept a user as a tool argument.
- **R6:** When a request body is over 16 KB, the system shall answer 413. When the method is GET or DELETE, it shall answer 405.
- **R7:** When a customer with a connected AI account asks about a claim, the chat shall call `get_claim_status` through `/api/mcp` and answer from its result.
- **R8:** The chat shall not offer AI Connect's free answers.
- **R9:** When no site key is set, the portal and the chat shall still work.

## Out of scope

- Searching or listing claims through the chat. The tool needs a claim ID.
- Prompt injection cases (02), rate limiting (03), the claim status component (04) and deployment (06).

## Acceptance criteria

- **AC-1:** The page shows `POL-2001`, `POL-2002`, `CLM-1001` and `CLM-1002`. Its HTML does not contain `POL-2003`, `CLM-1003` or any internal note.
- **AC-2:** Looking up `CLM-1001` returns exactly `{"id":"CLM-1001","type":"Water damage","status":"In review","updatedOn":"2026-12-18"}`.
- **AC-3:** Looking up `CLM-1003` (another user's) and `CLM-9999` (missing) returns identical text, marked as an error.
- **AC-4:** Looking up `CLM-1001 OR 1=1` returns an error that names `claimId`.
- **AC-5:** The tool list holds only `get_claim_status`, and `claimId` is its only argument.
- **AC-6:** A 17 KB body gets 413. GET and DELETE get 405.
- **AC-7:** In a browser with an AI account connected and no site key set, asking "What is the status of claim CLM-1001?" gives an answer that says "In review".
- **AC-8:** In a browser with no wallet and no sign-in, the chat asks the visitor to connect and gives no answer.
