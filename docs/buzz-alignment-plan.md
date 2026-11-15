# Making Vision Thrive feel like Buzz Interactive

**Reference:** https://www.buzzinteractive.co/ — walked through in the browser on 2026-11-15
(hero, film band, Selected Work, statement sections, stats, testimonials, contact form, footer).
**Subject:** this repo, as it stands today.

---

## 1. The gap, in one paragraph

Buzz is a *performance*. Its page is a sequence of staged scenes: a statement that rewrites its
own last word, a draggable sticker you can throw around, a full-bleed film of kinetic type, then
work shown as physical objects in rooms — a TV on a concrete floor, a laptop on a sofa, a
storefront window at night — laid out in an asymmetric mosaic. Vision Thrive is currently a
*document*. It is well organised and honest, but it reads top-to-bottom at one pace, in one
rhythm, with flat rectangles on a flat background. The distance between the two is not a colour
palette or a font. It is **staging, pacing and physicality**.

## 2. What to take, and what to leave

Buzz sells persuasion; we sell proof. Copying it wholesale would work against the thing that
makes this site unusual — that every number on it is traceable to a capture. So:

| Take | Leave |
|---|---|
| Staged, in-situ presentation of work | The white canvas and pink accent — our teal/gold is the brand |
| Asymmetric bento mosaics over uniform grids | Hiding figures behind theatrics or long reveals |
| Full-bleed cinematic bands between sections | Stock enthusiasm copy ("Big ideas. Loud design.") |
| Inertia scroll and scroll-scrubbed reveals | Scroll-jacking that outruns the user |
| A rotating noun in the hero statement | A chat bubble that follows you down the page |
| Counters that animate from zero | Rounded, abbreviated stats with no source |
| A multi-step qualification form | Testimonials we cannot attribute |

The one-line rule for every item below: **nothing animates a number away from its source.**

## 3. What we already have that is not switched on

- `motion` (Framer Motion v12) is in `package.json` and **imported nowhere**. This is the single
  biggest lever in the repo — layout animations, shared-element transitions, gesture/drag and
  scroll progress, all without a new dependency.
- `gsap` is already used in `EditorialHeroStage`, `PolygonHeroShowreel` and `ServicesSection`, so
  ScrollTrigger-style pinning is an established pattern here, not a new one.
- `canvas-confetti` is wired into `QuoteEngineModal` only.
- `@google/genai` is a dependency and `metadata.json` declares the server-side Gemini capability,
  but nothing in `src/` calls it.

## 4. The plan

### Phase 0 — Motion foundation and two existing bugs *(small, do first)*

Everything after this depends on it.

1. Add a smooth-scroll layer (Lenis, ~3 KB) mounted once in `App.tsx`, with `ScrollTrigger`
   wired to it so the GSAP sections already in the repo keep working.
2. Create `src/motion/` holding: the easing tokens we already use inline
   (`cubic-bezier(0.16, 1, 0.3, 1)`), a shared `useReveal` hook (one exists privately inside
   `PaidMediaArchive.tsx` — lift it out), and a single `prefers-reduced-motion` gate so every
   effect has one place to check.
3. Fix the two pre-existing layout faults a redesign will otherwise bake in:
   - `Header.tsx` — the desktop nav needs ~911 px inside a 692 px budget, so it clips
     "Capabilities" and "Awards Collection" at every desktop width. Either shorten the labels or
     move to a full-screen overlay menu (which is also what Buzz does at small widths).
   - `EditorialHeroStage.tsx` — at 375 px the hero headline, the trophy caption and the CTAs
     overlap each other.

### Phase 1 — The hero becomes a scene *(medium)*

Target: `EditorialHeroStage.tsx`.

1. **Rotating noun.** "WE ENGINEER / BESPOKE PCB TROPHIES / FOR MARKET LEADERS." already cycles
   its middle line, but it cross-fades two lines on top of each other. Replace with a masked
   vertical roll of a single line — the `TextRollLink` mechanic we already have, scaled up to
   display size.
2. **A throwable object.** Buzz's draggable sticker is what makes their hero feel physical.
   We have `CreativePhysicsPlayground.tsx` sitting much further down the page. Move one element
   of it into the hero: a single draggable trophy sticker with inertia, using `motion`'s
   `drag` + `dragMomentum`.
3. **Custom cursor puck.** A small follower that grows and changes label over interactive
   regions ("DRAG", "OPEN", "ENLARGE"). Desktop and fine-pointer only.

### Phase 2 — A cinematic band between acts *(medium, needs an asset)*

Buzz cuts from the hero straight into a full-bleed film of distorted kinetic type. We have no
equivalent moment of pure brand.

- Build `CinematicBand.tsx`: a 100vw section, muted autoplay loop, poster frame, an unmute puck,
  and a scroll-scrubbed headline over it.
- **This needs a real asset.** We have no showreel in the repo. Options, cheapest first: a
  10-second kinetic-type loop built from the existing trophy stills; a scroll-scrubbed image
  sequence (no video encoding needed); or a commissioned cut.

### Phase 3 — Stage the work instead of flattening it *(large — the biggest visual win)*

This is the real difference, and it applies to three sections.

- `DigitalWorkSection.tsx` — four website screenshots shown as flat 16:10 crops. Buzz would put
  each inside a device in a room. Composite each capture into a laptop/monitor mockup on a
  styled ground, then parallax the device against its backdrop on scroll.
- `PaidMediaProofSection.tsx` / `PaidMediaArchive.tsx` — the archive already stages captures on
  light panels inside dark cards. Next step: float each capture with a soft shadow on a graded
  stage and give the featured tiles a slow parallax drift.
- `PcbFlagshipSection.tsx` — trophy photography is already physical; it mostly needs the mosaic
  treatment from Phase 4 and a scroll-scrubbed scale.

Needed: mockup compositing for ~8 screenshots. One afternoon in Figma or Blender — and there is
a Blender MCP server attached to this session, so the device/room renders can be produced here.

### Phase 4 — Asymmetric mosaics and a shape system *(medium)*

- Replace the uniform `grid-cols-1 lg:grid-cols-2` / `md:grid-cols-3` layouts in
  `DigitalWorkSection`, `CatalogSection` and `CaseStudiesSection` with the 12-column dense
  mosaic now proven in `PaidMediaArchive.tsx` (`feature` / `wide` / `tall` / `standard` spans,
  `grid-auto-flow: dense`).
- Decide the corner radius deliberately. The site is currently almost entirely square
  (`rounded-none` appears 5 times, `rounded-full` 17); Buzz is uniformly soft at roughly 16–24 px.
  Square is a legitimate editorial choice — but right now it reads as a default, not a decision.

### Phase 5 — Scroll-scrubbed editorial typography *(small)*

`ReadingReveal.tsx` already reveals text on scroll. Buzz scrubs it **word by word against scroll
position**, so the reader controls the pace. Upgrade `ReadingReveal` to map scroll progress to a
per-word opacity ramp, and use it for the strategic-thesis section and the archive standfirst.

### Phase 6 — Conversion surfaces *(medium)*

- **Qualification form.** Buzz asks three qualifying questions (how did you hear about us / what
  are you interested in / budget band) as separate steps with progress. `QuoteEngineModal.tsx` is
  668 lines and already does most of this work — it needs step-by-step pacing and a progress
  indicator, not a rewrite.
- **Testimonials.** Buzz runs nine, named, with company. We have none on the page. Only build
  this when there are real, attributable quotes; a slider of unattributed praise would undercut
  the evidence posture of the rest of the site.

### Phase 7 — Hold the line on performance and access *(ongoing)*

Every phase above adds weight. Budget before building:

- The archive alone ships 29 images / 2.8 MB. All are lazy-loaded, but they should be converted
  to WebP or AVIF at two widths — roughly a 70% saving. **No WebP encoder is installed on this
  machine** (`cwebp`, ImageMagick and Pillow are all absent), so this needs `sharp` added as a
  dev dependency or a one-off build step.
- Every effect reads the single reduced-motion gate from Phase 0.
- Keyboard paths must survive: the archive viewer already supports arrows and Escape, and the
  custom cursor and drag toys must never become the only way to reach something.

## 5. Suggested sequence

| Order | Phase | Why here |
|---|---|---|
| 1 | Phase 0 | Everything else sits on it, and it clears two live bugs |
| 2 | Phase 3 | Largest perceived change per hour spent |
| 3 | Phase 4 | Compounds Phase 3 across the rest of the page |
| 4 | Phase 1 | The hero is the first impression, but it is also the riskiest to churn |
| 5 | Phase 5 | Cheap polish once the foundation exists |
| 6 | Phase 6 | Conversion work, best done after the page it sits in settles |
| 7 | Phase 2 | Gated on an asset we do not yet have |

Phase 7 runs alongside all of them.

## 6. The risk worth naming

Buzz can afford pure theatre because it is selling taste. This site's distinguishing claim is
that its numbers are checkable — the archive prints its own caveats and names the files it held
back. If the cinematic layer ever makes a figure harder to trace to its capture, the redesign has
cost more than it bought. Staging should make the evidence *more* legible, not less.
