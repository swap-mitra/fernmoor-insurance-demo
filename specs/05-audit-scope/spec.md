# 05 Audit and AI scope

## Problem

The repo shows what was built, but not why AI is used for this one task and kept out of others. A site owner deciding on an AI feature needs that reasoning in a page they can read in two minutes.

## User stories

- As a site owner, I see what the portal does well, what it lacks, and where AI would help.
- As a developer, I see which AI ideas were rejected and why.

## Requirements

- **R1:** The document shall be `docs/ai-scope.md`, at most 350 words, and linked from the README.
- **R2:** It shall list what was found in the portal, and each finding shall point to something a reader can check in the site, code or specs.
- **R3:** It shall say what the AI does now and why that task suits it.
- **R4:** It shall list what the AI should not do here, with a reason for each.
- **R5:** It shall recommend next steps in order, with the condition that must hold before each one, such as real login before real data.
- **R6:** It shall state the open risks, including the ones the specs already record.
- **R7:** It shall not contain made-up numbers, such as savings, usage or customer opinions.

## Out of scope

- Building any recommendation.
- Prices, timelines and vendor comparisons.

## Acceptance criteria

- **AC-1:** `wc -w docs/ai-scope.md` gives 350 or less.
- **AC-2:** Every finding names a file, spec or page element, and each one is true when checked.
- **AC-3:** It has at least three things the AI should not do, each with a reason.
- **AC-4:** Every number in it can be traced to the code, a spec or a check log.
- **AC-5:** The README links to it, and the link works on GitHub.
