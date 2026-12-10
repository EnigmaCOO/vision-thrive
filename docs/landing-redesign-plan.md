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

1. **Hero** — the showreel, full-bleed, muted autoplay loop with the sound
   control in the corner, dark scrim, one line: *"Work you can hold. Work you
   can measure."* That sentence is the business: physical manufacturing on one
   side, verifiable performance on the other. The reel moves up out of its own
   band and becomes the hero, so the page opens on motion instead of reaching
   it one screen later.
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
band below, so `CinematicBand` is absorbed: its video element, sound control
and audio-handover logic carry over, while the sticky clip-path unfold does
not survive the move — a hero cannot both be the first thing on screen and
unfold over 140vh of scrolling. Expect to keep the component's playback
behaviour and drop its scrub.

Two consequences worth planning for. The hero now owns the largest asset on
the page, so the 4.7 MB reel sits in front of the LCP rather than behind a
lazy boundary: it needs a poster frame that is the real first paint, and
`preload="none"` stops being viable. And audible autoplay stays subject to the
browser policy already handled in `CinematicBand` — the fallback to muted
applies in the hero exactly as it does today.

**Phase C — images.** This becomes urgent once the design leads with pictures.
Today three catalogue JPEGs alone are 748 KB, 716 KB and 593 KB, unprocessed.
Converting the library to WebP at two widths with `srcset` and proper lazy
loading should take 3.9 MB down to roughly 1 MB. Needs `sharp` as a dev
dependency and a build step.

**Phase D — per-page metadata.** Seven routes want seven titles, descriptions
and OG images. Today one page carries one title, so nothing can rank for
"architectural visualisation Lahore" or "corporate trophies Pakistan"
separately. This is most of the SEO upside of the split.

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
