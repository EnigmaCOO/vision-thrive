# Landing page redesign — analysis and plan

Canvas (the visual): https://claude.ai/artifact/ALn5fVo1mEwpaqPLYH7qmW

## 1. What the measurements say

Taken on the live build at 1440 × 900:

| | |
|---|---|
| Page height | **27,109 px — 30.1 screens of scrolling** |
| Sections on `/` | 11 |
| Words | 3,971 |
| Headings | 72 |
| Links and buttons | 147 |
| Transfer | 4.1 MB, of which **3.9 MB is images** |
| DOM nodes | 2,637 |

Per section, in screens:

    paid-media   10.7   ███████████████████████████
    services      4.3   ███████████
    catalog       2.9   ███████
    work          2.4   ██████
    tenders       2.1   █████
    flagship      1.8   ████
    offices       1.8   ████
    showreel      1.4   ███
    hero          0.9   ██
    thesis        0.7   █
    marquee       0.2   ▌

Three conclusions follow from that, and they are the whole brief:

**The evidence archive is a third of the homepage.** 10.7 of 30.1 screens.
It is a research document — 29 captures, column labels, caveats, provenance —
sitting inside a brochure. It is good work in the wrong room.

**The hero carries no photograph.** The first screen is pure typography, while
the studio owns 25 real trophy photographs and 26 client screenshots. The
strongest asset in the business is 12 screens below the fold. This is exactly
the instinct behind "users like images".

**Nothing is prioritised, so nothing reads as important.** 147 interactive
elements and 72 headings on one page means every claim competes with every
other. A visitor looking for architectural CGI scrolls past trophies, paid
media evidence and government tenders to find it.

## 2. The structure

Seven routes. Nothing is deleted; each section becomes a destination that can
rank in search, be linked, and be sent to a client on its own.

    /            Landing — image hero, credentials, 4 service families,
                 3 work tiles, one proof stat, contact. ~6 screens.
    /services    The ten divisions and their card diagrams
    /work        Web systems, portals and products
    /proof       The 29-capture evidence archive — where length is a feature
    /trophies    PCB flagship plus the awards catalogue
    /tenders     Public-sector record and the blueprint drawer
    /studio      Operating model and the three hubs
    /contact     The proposal engine, as a page rather than a modal

## 3. The landing page

Six blocks, image-led, in the order a stranger needs them:

1. **Hero** — the showreel, unfolding out of Buzz's skewed clip-path to full
   bleed, with the sound control in the corner and one line over it: *"Work
   you can hold. Work you can measure."* That sentence is the business:
   physical manufacturing on one side, verifiable performance on the other.
   The reel moves up out of its own band and becomes the hero, so the page
   opens on motion instead of reaching it one screen later — and it keeps the
   unfold, which is the single most recognisable thing about the reference.
2. **Credential strip** — PCB, 28 venues, named clients, three hubs. One line.
3. **Four service families** — each a photograph, a name, a line, a count.
   Not ten divisions; four doors.
4. **Three pieces of work** — large images, minimal copy.
5. **One proof figure** — 151,202 / 2.6M / 5.81% on ink, linking to `/proof`.
   One number earns more trust than an archive nobody scrolls to.
6. **Contact.**

## 4. Execution

The good news: **every section already exists as a working component.** This is
a routing and hero job, not a rewrite. No section has to be rebuilt to move.

**Phase A — routing shell.** Add routes, move each existing section into a page
component unchanged, build a shared header and footer. No visual change to any
section. The site becomes navigable and the homepage drops from 30 screens to
whatever the landing page becomes. Lowest risk, largest single gain.

*Decision needed:* `react-router-dom` (standard, ~10 KB gzipped, one
dependency) or a small in-house router (no dependency, roughly 40 lines, no
nested routes or data loading). I would take react-router-dom now that the repo
is GitHub-synced and both Netlify and AI Studio install from `package.json`
normally. The SPA fallback Netlify needs is already in `netlify.toml`.

**Phase B — the landing page.** Build the six blocks above against the existing
token system. The showreel moves into the hero rather than sitting in its own
band below, so `CinematicBand` is absorbed: its video element, sound control,
audio handover **and its clip-path unfold** all carry over.

An earlier draft of this plan said the unfold could not survive the move, on
the grounds that a hero is the first thing on screen and so has no scroll
above it to drive a scrub. That was wrong about where the travel has to come
from. The trigger point moves, not the effect: the hero section carries its
own travel (170vh with a sticky stage) and the unfold is scrubbed across the
first part of it, resolving to full bleed well before the track releases. The
polygon, the easing and the scale-up are unchanged from the measured
original.

Two consequences worth planning for. The hero now owns the largest asset on
the page, so the 4.7 MB reel sits in front of the LCP rather than behind a
lazy boundary: it needs a poster frame that is the real first paint, and
`preload="none"` stops being viable. And audible autoplay stays subject to the
browser policy already handled in `CinematicBand` — the fallback to muted
applies in the hero exactly as it does today.

**Phase C — images.** *Done.* Landing-page images went from **3.9 MB to
1.04 MB**, measured the same way as the original audit.

The six JPEGs in `public/assets/images` were the problem and were worse than
they looked: 4.3 MB in total, stored at 300 DPI with no compression to speak
of. At WebP q76 the same pictures are 407 KB across their largest variants —
a 90% cut with no visible loss, checked by eye at full size, not inferred from
the numbers. Each now exists at 640 / 1280 / native, and `Photo` attaches the
`srcset` so the browser chooses. Regenerate with:

    node scripts/to-webp.mjs public/assets/images

Also removed **38 orphaned files (14.5 MB)** from `public/assets/aistudio`,
including three zips of ~12 MB that were publicly downloadable from the live
site and referenced by nothing. `public/` went 64 MB to 49 MB; the deployed
build is 15 MB.

**The reel was left alone, deliberately.** It is already 1280x720 at 414 kbps
total — 318 kbps of video — for 93 seconds. That is a lean encode, and taking
it lower would show on a full-bleed hero. It streams rather than blocking
(`preload="metadata"`), so what the visitor actually sees first is the poster;
that is now preloaded at high priority, which is the real first-paint win
here. Note that `ffmpeg` is not installed in this environment, so a re-encode
would need it (or macOS's built-in `avconvert`).

**Phase B2 — the motion vocabulary, site-wide.** The reference's feel is not
only its hero. Read off their live page, it is three things used
consistently:

| Pattern | Trigger | Scrub |
|---|---|---|
| Headings, paragraphs, quotes (17 of their 20 triggers) | `top 85%` | none |
| Reading reveal on a long statement | `top center` → `bottom center` | `1` |
| The video unfold | `top 60%` → `bottom bottom` | yes |

…riding on **Lenis**, which their `<html class="lenis">` confirms. Ours now
matches: `useReveal` fires at the same `top 85%`, `Reveal` and `RevealGroup`
apply it, and Lenis is mounted once in `App`. Note that `.vt-stagger` was
already taken by an older convention in `index.css` that expects `.vt-rise`
children, so the new group class is `.vt-enter`.

**Phase D — per-page metadata.** *Done.* Eight routes, eight titles,
descriptions, canonicals and share images, all from one table in
`src/app/meta.ts`.

It takes two mechanisms, not one, and the second is the one that matters:

- `useDocumentMeta` updates the document on navigation. This serves browsers,
  tabs, bookmarks, history and crawlers that execute JavaScript.
- `scripts/prerender-meta.ts` runs after `vite build` and writes a real HTML
  file per route with the tags already in the `<head>`. **Link-preview
  scrapers — Slack, WhatsApp, iMessage, LinkedIn, X — never run the app**, so
  on a plain SPA every shared URL would have shown the homepage's title no
  matter which page was linked. Netlify serves an existing file before
  applying the SPA rewrite (that rule is not `force`d), so these are picked up
  with no config change, and any route without a file still falls through.

Both read the same table, so they cannot drift.

Share images are built separately by `scripts/og-images.mjs` at the canonical
1200x630, as JPEG rather than the WebP the pages themselves render: preview
scrapers are not browsers, and LinkedIn in particular is unreliable with WebP
and will often show no image at all.

`sitemap.xml` and `robots.txt` are generated from the same route list, so a
new route cannot be left out of them.

**Phase E — contact.** `/contact` replaces the modal, and the form finally gets
a working backend. Still outstanding from launch: it posts into a 404.

Suggested order: **A → B → C → D → E**, with E pulled forward if enquiries
matter more than polish — which they probably do, since the button is live and
broken.

## 5. Risks worth naming

- **Deep links and shares already in the wild** point at `/#services`,
  `/#paid-media` and so on. Phase A must redirect the old hash anchors to the
  new routes, or anything already shared breaks.
- **The archive is the differentiator.** Moving it off the homepage must not
  bury it: the landing page's proof block has to carry a real number and a
  clear route in, or the most distinctive thing about this studio becomes
  invisible.
- **Image weight cuts both ways.** An image-led landing page that ships 4 MB
  is slower than the wall of text it replaced. Phase C is not optional once
  Phase B lands.
- **A video hero raises that stake.** The reel is 4.7 MB and now sits above
  the fold. Poster-first paint, and a hard look at whether a shorter loop
  belongs in the hero with the full 93 seconds behind the full-screen control,
  are both Phase B decisions rather than Phase C ones.
