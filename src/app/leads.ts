/**
 * Lead delivery.
 *
 * Leads are sent as JSON to /api/lead. On Cloudflare Pages that route is
 * functions/api/lead.ts, which emails the lead to the team and keeps a copy.
 * Locally, server.ts answers the same route and writes to data/enquiries.json,
 * so the flow can be tested end to end without deploying.
 *
 * Callers fall back to a prefilled email when this throws, so a failed send
 * never loses a visitor's message.
 */

export type LeadForm = 'chat-lead' | 'proposal';

export interface LeadResult {
  ok: boolean;
  receipt: string;
}

const makeReceipt = () =>
  `VT-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

export async function sendLead(
  form: LeadForm,
  fields: Record<string, string>
): Promise<LeadResult> {
  const receipt = makeReceipt();
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      form,
      'bot-field': '',
      receipt,
      page: typeof window !== 'undefined' ? window.location.pathname : '',
      fields
    })
  });

  if (!res.ok) {
    throw new Error(`Lead delivery failed (${res.status})`);
  }
  return { ok: true, receipt };
}
