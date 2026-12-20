# Deploying visionthrive.co (Cloudflare Pages)

The site moved off Netlify in December 2026. Netlify's credit-based plan paused
production deploys once the team ran out of credits, so pushes to `main` were
built and then skipped. Cloudflare Pages hosts the same build for free, with
commercial use allowed, unlimited bandwidth and 500 builds a month
([limits](https://developers.cloudflare.com/pages/platform/limits/)).

## What ships

| Path | What it is |
|---|---|
| `dist/` | `npm run build`: the Vite app plus a prerendered page per route, `sitemap.xml` and `robots.txt` |
| `functions/api/lead.ts` | `POST /api/lead`: chat and proposal leads. Emails the team through Resend and keeps a copy in KV |
| `public/_headers` | Long caching for `/media` and `/assets`, security headers everywhere |
| `wrangler.toml` | Project name, output folder, optional KV binding |

There is no `404.html` in `dist`, so Cloudflare runs it as a single-page app:
any path without a file is answered with `index.html`.

`server.ts` is the local dev server only. It mirrors `/api/lead` by writing to
`data/enquiries.json`, so the chat can be tested without deploying.

## One-time setup

### 1. Cloudflare project

Either:

- **Connect GitHub (recommended).** Cloudflare dashboard → Workers & Pages →
  Create → Pages → Connect to Git → `EnigmaCOO/vision-thrive`, branch `main`.
  Build command `npm run build`, output directory `dist`. Every push to `main`
  then deploys, and other branches get preview links.
- **Or deploy from this machine.** `npx wrangler login`, then
  `npm run build && npx wrangler pages deploy`.

Set the environment variable `NODE_VERSION` = `22` for builds.

### 2. Lead email (free)

1. Create a Resend account with the inbox that should receive leads.
2. Resend → API keys → create one.
3. Cloudflare → the Pages project → Settings → Variables and secrets:
   - `RESEND_API_KEY` (secret): the key
   - `LEAD_TO`: the inbox that receives leads (comma-separate several)
4. Redeploy so the settings apply.

Until `visionthrive.co` is verified in Resend, mail comes from Resend's test
sender and reaches **only the address the Resend account was created with**.
After verifying the domain (Resend → Domains, add the DNS records it lists),
set `LEAD_FROM` to e.g. `Vision Thrive <leads@visionthrive.co>` and any
`LEAD_TO` works. Free tier: 100 emails a day, 3,000 a month.

### 3. Lead backup (optional, free)

`npx wrangler kv namespace create LEADS`, paste the id into `wrangler.toml`
(or add the binding under Settings → Bindings, variable name `LEADS`). Each lead
is then also stored, readable under Storage & databases → KV.

If neither email nor KV works, `/api/lead` answers 502 and the site offers a
prefilled email instead, so a visitor's message is never silently lost.

### 4. Domain

Cloudflare → the Pages project → Custom domains → add `visionthrive.co` and
`www.visionthrive.co`. Simplest is moving the domain's nameservers to
Cloudflare (free plan): certificates and the `www` redirect are then automatic,
and Cloudflare Email Routing can forward `sales@` and `careers@visionthrive.co`
to existing inboxes at no cost.

Before switching nameservers, copy every existing DNS record (especially any
`MX` or `TXT`) into Cloudflare, or mail and verifications break.

### 5. Retire Netlify

Once the Cloudflare site answers on the domain, unlink the repo in Netlify
(Project configuration → Build & deploy) so a renewed credit balance does not
start deploying the same code to a host whose lead route no longer exists.

## Known gap

Proposal-form attachments still post to `/api/attachments`, which only the
local server implements. Live, the form submits without them. Fix with
Cloudflare R2 when attachments matter.

## The showreel

`public/media/hero/hero-stream.mp4` ships: the full 93-second reel at
1280x720 / 30fps / ~300 kb/s H.264, **3.6 MB**, with `+faststart` so playback
begins on the first chunk. `hero-source.mp4` is the 36 MB master, gitignored,
kept for re-encodes:

    ffmpeg -i hero-source.mp4 -vf "scale=1280:-2,fps=30" -c:v libx264 \
      -crf 31 -preset slow -profile:v main -pix_fmt yuv420p -g 60 \
      -movflags +faststart -an hero-stream.mp4
