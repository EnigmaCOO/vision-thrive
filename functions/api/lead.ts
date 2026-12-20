/**
 * POST /api/lead — receives chat and proposal leads on Cloudflare Pages.
 *
 * Cloudflare runs any file under /functions as a server route next to the
 * static site, on the free Workers allowance (100,000 requests a day).
 *
 * Each lead is:
 *  1. emailed to LEAD_TO through Resend (free: 100 a day, 3,000 a month), with
 *     Reply-To set to the lead's own email so the team can answer in one click;
 *  2. copied into the LEADS key-value store, if it is bound, so nothing is
 *     lost if an email bounces. Read them in Cloudflare: Storage & databases ->
 *     KV -> LEADS.
 *
 * Settings (Cloudflare -> the Pages project -> Settings -> Variables and secrets):
 *   RESEND_API_KEY  secret, from resend.com -> API keys
 *   LEAD_TO         where leads go, e.g. a partner's Gmail
 *   LEAD_FROM       optional. Until the domain is verified in Resend, leave it
 *                   unset: Resend's test sender then delivers only to the
 *                   address the Resend account was created with.
 * Binding (Settings -> Bindings): KV namespace, variable name LEADS. Optional.
 *
 * If neither delivery works the route answers 502, and the site falls back to
 * a prefilled email, so a visitor is never left with a lost message.
 */

interface KV {
  put(key: string, value: string, options?: { metadata?: unknown }): Promise<void>;
}

interface Env {
  RESEND_API_KEY?: string;
  LEAD_TO?: string;
  LEAD_FROM?: string;
  LEADS?: KV;
}

interface Context {
  request: Request;
  env: Env;
}

const FORMS = new Set(['chat-lead', 'proposal']);
const MAX_FIELD = 4000;
const MAX_FIELDS = 30;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Human labels for the fields the two forms send, in the order they read best. */
const LABELS: [string, string][] = [
  ['intent', 'Type'],
  ['name', 'Name'],
  ['fullName', 'Name'],
  ['contact', 'Contact'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['organization', 'Company'],
  ['service', 'Service'],
  ['serviceName', 'Service'],
  ['serviceFamily', 'Service group'],
  ['budget', 'Budget'],
  ['budgetRange', 'Budget'],
  ['timeline', 'Timeline'],
  ['office', 'Office'],
  ['role', 'Role applied for'],
  ['portfolio', 'Portfolio'],
  ['message', 'Message'],
  ['projectBrief', 'Brief'],
  ['marketingConsent', 'Marketing consent'],
  ['page', 'Sent from page'],
  ['receipt', 'Reference']
];

function subjectFor(form: string, f: Record<string, string>) {
  const who = f.name || f.fullName || 'Someone';
  if (form === 'proposal') return `New proposal request: ${who}${f.serviceName ? ` — ${f.serviceName}` : ''}`;
  if (f.intent === 'careers') return `Job application: ${who}${f.role ? ` — ${f.role}` : ''}`;
  if (f.intent === 'business') return `New lead: ${who}${f.service ? ` — ${f.service}` : ''}`;
  return `New message: ${who}`;
}

function htmlFor(form: string, f: Record<string, string>) {
  const rows = LABELS.filter(([k]) => f[k])
    .map(
      ([k, label]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${label}</td>` +
        `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(f[k])}</td></tr>`
    )
    .join('');
  const transcript = f.transcript
    ? `<h3 style="margin:24px 0 8px;font-size:14px">Chat transcript</h3><pre style="white-space:pre-wrap;font:13px/1.5 ui-monospace,monospace;background:#f5f4f0;padding:12px;border-radius:8px">${escapeHtml(f.transcript)}</pre>`
    : '';
  return `<div style="font:15px/1.5 -apple-system,Segoe UI,sans-serif;color:#0A0C0C">
<h2 style="margin:0 0 16px;font-size:18px">${escapeHtml(subjectFor(form, f))}</h2>
<table style="border-collapse:collapse">${rows}</table>${transcript}
<p style="margin-top:24px;color:#888;font-size:12px">Sent by the visionthrive.co ${form === 'proposal' ? 'proposal form' : 'chat'}. Reply to this email to answer them directly when they left an email address.</p></div>`;
}

async function sendEmail(env: Env, form: string, f: Record<string, string>) {
  if (!env.RESEND_API_KEY || !env.LEAD_TO) return false;
  const replyTo = [f.email, f.contact].find((v) => v && EMAIL.test(v));
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_FROM || 'Vision Thrive Leads <onboarding@resend.dev>',
      to: env.LEAD_TO.split(',').map((s) => s.trim()).filter(Boolean),
      subject: subjectFor(form, f),
      html: htmlFor(form, f),
      ...(replyTo ? { reply_to: replyTo } : {})
    })
  });
  return res.ok;
}

export const onRequestPost = async ({ request, env }: Context) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Send JSON.' }, 400);
  }

  const form = String(body.form || '');
  if (!FORMS.has(form)) return json({ ok: false, error: 'Unknown form.' }, 400);

  // Honeypot: real visitors never fill it. Answer as if it worked.
  if (body['bot-field']) return json({ ok: true, receipt: String(body.receipt || '') });

  const raw = (body.fields && typeof body.fields === 'object' ? body.fields : {}) as Record<string, unknown>;
  const entries = Object.entries(raw).slice(0, MAX_FIELDS);
  const fields: Record<string, string> = {};
  for (const [k, v] of entries) {
    if (typeof v === 'string' && /^[A-Za-z]{1,32}$/.test(k)) fields[k] = v.slice(0, k === 'transcript' ? 12000 : MAX_FIELD);
  }
  fields.receipt = String(body.receipt || '').slice(0, 32);
  fields.page = String(body.page || '').slice(0, 200);

  const reachable = fields.contact || fields.email || fields.phone;
  if (!reachable) return json({ ok: false, error: 'Leave an email or phone number.' }, 422);

  const record = {
    form,
    submittedAt: new Date().toISOString(),
    ip: request.headers.get('CF-Connecting-IP') || '',
    country: request.headers.get('CF-IPCountry') || '',
    ...fields
  };

  const [stored, emailed] = await Promise.all([
    env.LEADS
      ? env.LEADS.put(`lead:${record.submittedAt}:${fields.receipt}`, JSON.stringify(record), {
          metadata: { form, name: fields.name || fields.fullName || '' }
        }).then(() => true, () => false)
      : Promise.resolve(false),
    sendEmail(env, form, fields).catch(() => false)
  ]);

  if (!stored && !emailed) return json({ ok: false, error: 'Could not deliver. Please email us.' }, 502);
  return json({ ok: true, receipt: fields.receipt, emailed, stored });
};

export const onRequest = () => json({ ok: false, error: 'Use POST.' }, 405);
