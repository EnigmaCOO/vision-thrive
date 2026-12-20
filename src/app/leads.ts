/**
 * Lead delivery.
 *
 * The site is static on Netlify, so there is no server of ours to receive a
 * form. Netlify Forms is: it accepts a url-encoded POST to "/" carrying
 * `form-name`, stores the submission and emails it to whoever is set under
 * Forms -> Form notifications. Free tier: 100 submissions a month.
 *
 * Netlify only accepts a form it found at deploy time, so every form name and
 * field posted here must also exist as a hidden <form> in index.html. Add a
 * field here without adding it there and Netlify silently drops it.
 *
 * Locally, server.ts answers the same POST and writes to data/enquiries.json,
 * so the flow can be tested end to end without deploying.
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
  const body = new URLSearchParams({
    'form-name': form,
    'bot-field': '',
    receipt,
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    ...fields
  });

  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString()
  });

  if (!res.ok) {
    throw new Error(`Lead delivery failed (${res.status})`);
  }
  return { ok: true, receipt };
}
