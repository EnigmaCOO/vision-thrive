> **Superseded (December 2026):** the site now deploys to Cloudflare Pages. Follow `docs/deployment.md`; the Netlify steps below are kept for history only.

# Going live: visionthrive.co

Written against commit `beac830`, verified by building and serving `dist/`
rather than assuming.

## Where things already stand

| | |
|---|---|
| Code pushed | **Done.** `origin/main` = local = `beac830`, tree clean |
| Repo | github.com/EnigmaCOO/vision-thrive |
| Production build | **Passes.** 465 KB JS / 133 KB gzipped |
| Built site verified | Served `dist/` statically: 11 sections, 10 card diagrams, video, logo, zero console errors |
| `netlify.toml` | Committed: build command, publish dir, SPA fallback, asset caching, security headers |
| Domain | `visionthrive.co` registered, not yet pointed anywhere |

**There is nothing left to push.** Steps below are Netlify and AI Studio only.

---

## Step 0 — Decide what the enquiry form does. Do this first.

This is the only thing that is actually broken in production.

`server.ts` is a local dev server. Netlify never runs it. The form POSTs to
`/api/enquiries` and `/api/attachments`, which on Netlify resolve to functions
that do not exist, so **the quote form will fail for every visitor**.

The failure is at least honest: the modal catches the error and shows it,
rather than faking a success and dropping the enquiry. But it is still a dead
contact form on a site whose main call to action is "Request Proposal".

Pick one before launch:

**A. Netlify Forms — recommended for launch.** No backend, submissions land in
the Netlify UI with email notifications. Needs a hidden static form in
`index.html` for Netlify's build-time scanner, and the modal switched to post
form-encoded data. In-flight file attachments would not come across in the
first pass; the brief field still carries the detail.

**B. Netlify Blobs.** Keeps the current JSON shape and the `VT-YYYY-XXXXXX`
receipt IDs, and can hold attachments. One function, one dependency
(`@netlify/blobs`). More work than A, keeps the product as designed.

**C. Straight to a CRM.** Post to HubSpot/Salesforce/Zapier. Best long-term if
enquiries need to reach a pipeline anyway, and removes the storage question.

**D. Launch with the form disabled.** Replace the modal's submit with a mailto
to the Dubai or Lahore address. Ugly, but not broken.

Until one of these is done, treat the site as a brochure and take enquiries by
email.

---

## Step 1 — Create the Netlify site

1. Netlify → **Add new site → Import an existing project → GitHub**.
2. Authorise Netlify for the `EnigmaCOO` account if prompted.
3. Pick **vision-thrive**, branch `main`.
4. Leave the build settings alone. `netlify.toml` already supplies:
   - build command `npm run build`
   - publish directory `dist`
   - Node 22
5. **Deploy site.**

The first build takes roughly two to four minutes, most of it `npm install`.

## Step 2 — Check the first deploy before touching DNS

On the generated `*.netlify.app` URL:

1. The page loads, the hero shows, the showreel plays.
2. Scroll to Capabilities: ten cards, each with its own moving diagram.
3. Open Paid Media: the archive shows **29** captures and the filter counts
   read 29 / 13 / 13 / 2 / 1.
4. The two dashboard captures still show **REDACTED** blocks.
5. Deep-link test: open `visionthrive.netlify.app/#services` directly, then
   reload. It must not 404 — that proves the SPA fallback works.

If the build fails, the log almost always names a missing dependency; nothing
in this project needs native modules.

## Step 3 — Point the domain (GoDaddy → Netlify DNS)

Checked before switching, so this is a clean move:

    NS   ns23.domaincontrol.com, ns24.domaincontrol.com   (GoDaddy)
    A    15.197.148.33, 3.33.130.190                      (GoDaddy parking)
    www  CNAME -> visionthrive.co
    MX   none
    TXT  none

**No MX and no TXT records.** Nothing is sending mail on this domain and there
are no SPF, DKIM or site-verification records to preserve, so moving the
nameservers cannot break email. The only thing lost is the GoDaddy parking
page, which is the point.

(The studio's published address is `contact@visionthrive.com` — a different
domain, untouched by any of this.)

### Before you start: the domain is locked

`whois` reports the registrar lock GoDaddy applies by default:

    Registrar:     GoDaddy.com, LLC
    Creation Date: 2026-12-06            (registered the day before this)
    Status:        clientUpdateProhibited, clientTransferProhibited,
                   clientDeleteProhibited, clientRenewProhibited, addPeriod

`clientUpdateProhibited` is the one to know about. Nameserver changes made
through GoDaddy's own dashboard normally still go through — GoDaddy lifts and
reapplies the status itself. But if the **Change** button is greyed out, or the
save is rejected, that lock is why: turn off Domain Protection / registrar lock
for the domain, or complete GoDaddy's identity verification, then change the
nameservers and switch the lock back on.

`addPeriod` simply means the registration is less than five days old.

### At GoDaddy

1. Sign in → **My Products** → find `visionthrive.co` → **DNS**.
2. Scroll to **Nameservers** → **Change** → **I'll use my own nameservers**.
3. Replace the two `domaincontrol.com` entries with all four:

       dns1.p05.nsone.net
       dns2.p05.nsone.net
       dns3.p05.nsone.net
       dns4.p05.nsone.net

4. Save. Accept GoDaddy's warning that its own DNS management will be disabled
   — that is expected, and from this point every DNS record for the domain
   lives in Netlify, not GoDaddy.
5. Back in Netlify, press **Done**.

### Confirm it took

    dig NS visionthrive.co +short

Still `domaincontrol.com` means it has not propagated yet. GoDaddy is usually
under an hour; allow up to 48. When it flips you will see the four
`nsone.net` servers.

Then **Domain management → HTTPS**: Netlify provisions a Let's Encrypt
certificate automatically once the nameservers resolve. **Do not announce the
site until that certificate shows as provisioned** — before then visitors get
a browser security warning.

Finally set the **primary domain** to either `visionthrive.co` or
`www.visionthrive.co` so the other redirects and the site has one canonical
host.

### If the custom domain returns 403 while netlify.app works

Symptom: `visionthrive.co` shows **403 Forbidden — Request forbidden by
administrative rules**, marked "Not Secure", while `vision-thrive.netlify.app`
loads fine.

**First establish whether Netlify is serving the domain at all.** This request
pins the connection to Netlify's edge and bypasses name resolution entirely:

    curl -s -o /dev/null -w "%{http_code}\n" \
      --resolve visionthrive.co:80:98.84.224.111 http://visionthrive.co/

**200** means Netlify has the domain attached and is serving the site. The 403
is then coming from something between the browser and Netlify, and the deploy
is not at fault.

Then check what the machine actually resolves:

    dig visionthrive.co +short

- `98.84.224.111` / `18.208.88.157` — Netlify. Correct.
- `15.197.148.33` / `3.33.130.190` — GoDaddy parking, left over from before
  the nameserver switch. Flush the cache:
  `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`

If DNS is already correct and it still 403s, the remaining candidates are a
cached error response in the browser (hard reload, or a private window) and
network-level filtering between you and Netlify. Testing from a phone on
cellular data settles it in seconds, because that uses a different resolver
*and* a different network path.

Note on the error text: "Request forbidden by administrative rules" is
tinyproxy's, so whatever returns it is a proxy of some kind, not Netlify.
Genuine Netlify responses always carry `server: Netlify` and an
`x-nf-request-id` header — if those are missing, Netlify did not send it.

### If the site returns 401

A fresh Netlify project can be created with visitor access restricted. The
symptom is a **401** on both the `netlify.app` subdomain and the custom
domain, with the body redirecting to `app.netlify.com/edge-access`. The site
is deployed and healthy; it is simply private, and the public would be asked
to sign in to Netlify to see it.

Fix: **Site configuration → Access & security → Visitor access → Public**
(in some UI versions this sits under Web security, or as "Password
protection").

Nothing in this repo causes it and no redeploy is needed — it is a project
setting.

### Certificate pending vs DNS pending

These are separate, and Netlify's "Netlify DNS propagating…" label covers
both, so it can lag reality. Check them independently:

    dig NS visionthrive.co +short      # four nsone.net = DNS done
    dig visionthrive.co +short         # Netlify IPs    = resolving
    curl -sv https://visionthrive.co/ 2>&1 | grep subject

If that last line still reports `CN=*.netlify.app`, the Let's Encrypt
certificate for the custom domain has not been issued yet. It usually follows
within the hour; **Domain management → HTTPS → Verify DNS configuration**
nudges it.

## Step 4 — Pull the repo into AI Studio

### What AI Studio is holding

Its last two commits are `5842f26` and `c0d6089`, and `main` is **22 commits
ahead** of that — 34 files, roughly 2,300 lines added and 2,700 removed, which
is everything from the light theme onwards.

The useful part: `c0d6089` is an **ancestor** of the current `main`. Its work
is already merged into this history, so AI Studio has nothing of its own left
to lose and can take the current state cleanly.

### The one rule

**AI Studio must PULL, not push.** It is 22 commits behind. If it pushes its
own state first, it overwrites the live site's source. Connect it and let it
take `main` as it stands.

### Doing it

1. In the AI Studio app, open its GitHub / source control panel.
2. Connect it to **EnigmaCOO/vision-thrive**, branch `main`.
3. Choose the option that brings the repository *in* — import, pull, or sync
   from GitHub — not "push to GitHub" or "publish".
4. If it only offers to overwrite the remote, stop. Re-import the app from the
   repository instead, so GitHub stays the source of truth.

### Confirm it landed

AI Studio should end up on `71910a5` or later. Easier to check by content —
after a successful pull its workspace will have:

    src/components/ServiceViz.tsx       the ten card diagrams
    src/components/CinematicBand.tsx    the showreel band
    src/components/ServiceHero.tsx      the light hero
    public/brand/logo-on-light.png      the official wordmark
    netlify.toml

and will **not** have `src/components/CreativePhysicsPlayground.tsx` or
`src/components/EditorialHeroStage.tsx`, both deleted.

If `src/index.css` still defines `--brand-teal`, the pull did not take.

### After this

Netlify builds from `main`. So anything AI Studio pushes to `main` deploys to
visionthrive.co automatically, with no further steps.

That makes the discipline matter: **pull before editing, in either place.**
AI Studio and local edits must not both change the same files between pushes.
Editing in parallel is what caused the earlier divergence and the file
hand-carrying.

---

## After launch

- **Watch the first real enquiry end to end** before relying on the form,
  whichever option you chose in Step 0.
- Netlify deploy previews are on by default: every branch and PR gets its own
  URL, which is the safe way to review changes before they hit the domain.
- Rollback is instant: **Deploys → pick an earlier deploy → Publish deploy.**

## Known issues, in priority order

1. **The enquiry form** — Step 0. Blocking.
2. **The repo is public** and carries client names, ad spend and the capture
   archive. Making it private does not retract what has already been cloned,
   but it stops the exposure growing.
3. **`data/enquiries.json` is tracked.** Once the form works, real customer
   names and emails would be committed to a public repo. Untrack it before
   enabling any backend that writes to it.
4. **~16 MB of duplicated assets** came across in the merge: 29 unused `.webp`
   copies of the captures alongside the `.jpg` set, plus `public/assets/aistudio/`
   holding a third copy and an old sync zip. Netlify clones and deploys all of
   it on every build.
5. **`gsap` is in `package.json` and imported nowhere** since the services
   section was rebuilt.
6. **`hero-source.mp4`** (36 MB master) is gitignored, so it never reaches
   Netlify. Keep it locally for re-encodes.
