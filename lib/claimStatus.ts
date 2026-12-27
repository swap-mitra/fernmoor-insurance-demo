// What the page, the endpoint and the chat share about a claim's status. The browser loads this file, so it must never
// import `portal.ts`, which holds the staff notes.

import { z } from 'zod';

const claimStatus = z.object({
  id: z.string(),
  type: z.string(),
  status: z.enum(['Received', 'In review', 'Approved', 'Paid', 'Declined']),
  updatedOn: z.iso.date(),
});

/** The claim fields the chat may see. */
export type ClaimStatus = z.infer<typeof claimStatus>;

// Dates are plain days, so they are read and written in UTC. A local zone west of it would show the day before.
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

/** Writes a `YYYY-MM-DD` date in words, such as 18 December 2026. */
export const formatDate = (isoDate: string) => DATE_FORMAT.format(new Date(isoDate));

/** The claim a chat tool call found. Undefined while the call runs, and for any result that is not a claim. */
export function claimFound(toolName: string, result: string | null): ClaimStatus | undefined {
  if (toolName !== 'get_claim_status' || result === null) return undefined;
  try {
    return claimStatus.safeParse(JSON.parse(result)).data;
  } catch {
    // A failed lookup answers in plain words, which the chat already shows as a failed tool.
    return undefined;
  }
}
