# Deploying visionthrive.co

## What works as a static deploy, and what does not

`npm run build` emits a static SPA to `dist/`, and Netlify serves that happily.

**The API does not come with it.** `server.ts` is an Express app that runs only
in local development. It currently does two things that a static host cannot:

1. `POST /api/enquiries` appends to `data/enquiries.json` on disk.
2. `POST /api/attachments` writes uploaded files to `data/uploads/`.

Netlify has no persistent filesystem — a Function's disk is wiped between
invocations. Ported as-is, **the enquiry form would appear to succeed and
silently lose every submission.** That is the one thing to fix before pointing
the domain at it.

### Options for the enquiry endpoint, cheapest first

| Option | Effort | Notes |
|---|---|---|
| **Netlify Forms** | Lowest | Add `netlify` + `data-netlify="true"` to the form; submissions land in the Netlify UI with email notifications. Loses the custom receipt ID. |
| **Netlify Blobs** | Low | Keeps the current JSON-append shape and the `VT-YYYY-XXXXXX` receipt IDs. Needs `@netlify/blobs`. |
| **External store** | Medium | Supabase/Airtable/CRM webhook. The right answer if enquiries must reach a CRM anyway. |

Attachments should go to Blobs or object storage in every case; do not base64
them through a Function with the current 30 MB body limit.

## First deploy

1. Push this repo to GitHub (see below).
2. In Netlify: **Add new site → Import an existing project → GitHub**, pick the
   repo. `netlify.toml` already supplies build command, publish directory and
   Node version, so the defaults it offers should be left alone.
3. Deploy. Confirm the build log ends with `dist/index.html`.

## Domain

`visionthrive.co` is registered. In Netlify: **Domain management → Add a domain
you already own**, then either
- point the registrar's nameservers at Netlify DNS (simplest, gets automatic
  certificates and redirects), or
- keep DNS where it is and add Netlify's `A`/`CNAME` records by hand.

Set the primary domain to one of `visionthrive.co` or `www.visionthrive.co` and
let Netlify redirect the other, so the site has a single canonical host.

## The 36 MB showreel master

`public/media/hero/hero-source.mp4` is **gitignored** and will not deploy. The
band plays `hero-loop.webm` (1.7 MB), which is committed, but "Watch the full
reel" points at the master.

Before launch, either compress the master and commit it, or host it off-site
(Netlify Large Media, Cloudflare Stream, Mux, YouTube) and point the modal at
that URL. A reasonable local compress, once ffmpeg is installed:

    ffmpeg -i hero-source.mp4 -vf scale=1280:-2 -c:v libx264 -crf 24 \
      -preset slow -movflags +faststart -an hero-full.mp4

That should land near 6–9 MB. Shipping the 36 MB original would make the
modal unusable on mobile data.

## Pushing to GitHub

The repo is initialised with commits on `main` and the SSH key on this machine
authenticates as `EnigmaCOO`. It needs an empty **private** repository — private
because the archive contains client names and ad spend.

    git remote add origin git@github.com:EnigmaCOO/<repo-name>.git
    git push -u origin main

Then connect that repo in both Netlify and AI Studio, which ends the
hand-carrying of files between the two.
