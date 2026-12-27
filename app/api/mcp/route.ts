// The portal's stateless MCP server. The chat calls it from the browser, and anyone can call it without the page,
// so input checks and access limits live here and not in the prompt.
// Imports are relative with extensions so `npm test` can load this file in plain Node.

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  WebStandardStreamableHTTPServerTransport,
} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { DEMO_USER_ID, findClaim } from '../../../lib/portal.ts';
import { secondsToWait } from '../../../lib/rateLimit.ts';

const MAX_BODY_BYTES = 16_384;

const text = (value: string, isError = false) => ({ content: [{ type: 'text' as const, text: value }], isError });

// The usage meter: one JSON line per event, with no claim ID, address or visitor text.
const record = (event: string, details = {}) => {
  console.log(JSON.stringify({ event, at: new Date().toISOString(), ...details }));
};

function portalServer(): McpServer {
  const server = new McpServer({ name: 'insurance-portal', version: '0.1.0' });
  server.registerTool('get_claim_status', {
    title: 'Look up a claim',
    description: 'Get the type, status and last update of one of the signed-in customer\'s own claims, as JSON.',
    inputSchema: {
      claimId: z.string().regex(/^CLM-\d{4}$/).describe('The claim ID, such as CLM-1001.'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ claimId }) => {
    const claim = findClaim(DEMO_USER_ID, claimId);
    record('claim_lookup', { customerId: DEMO_USER_ID, outcome: claim ? 'found' : 'not_found' });
    return claim ? text(JSON.stringify(claim)) : text('No claim with this ID was found for this customer.', true);
  });
  return server;
}

export async function POST(request: Request): Promise<Response> {
  // Vercel and nginx overwrite X-Real-IP. Behind another proxy, use the header that one sets, since a header the
  // caller controls would let them invent addresses.
  const wait = secondsToWait(request.headers.get('x-real-ip') ?? 'unknown');
  if (wait > 0) {
    record('rate_limited');
    return Response.json(
      { jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Too many requests, retry later.' } },
      { status: 429, headers: { 'Retry-After': String(wait) } },
    );
  }
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });
  await portalServer().connect(transport);
  return transport.handleRequest(request);
}

// A stateless server has no stream to open for GET and no session for DELETE to end.
function methodNotAllowed(): Response {
  return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
