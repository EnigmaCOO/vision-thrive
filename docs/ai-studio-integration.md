# Adding the paid-media section to the AI Studio workspace

You have already built Phase 0 and Phase 3 there — the motion module, `SmoothScroll`,
`StageFrame`/`StageFloat`, the live breakpoint fixes and the scroll locks. So the
remaining delta is **much smaller than the 44-file bundle you tried to upload**:

**4 new code files · 29 images · 3 small edits.** Nothing else.

The images are now WebP instead of JPEG: **944 KB total, down from 2.8 MB**. If the
upload failed on size or on binary count, this is a 68% smaller payload.

---

## Step 1 — four new files (paste as text)

```
src/data/paidMediaRegistry.ts     The verified report, its figures and caveats
src/data/paidMediaArchive.ts      All 29 captures, their figures and caveats
src/components/PaidMediaArchive.tsx    Mosaic + immersive viewer
src/components/PaidMediaProofSection.tsx   Headline + report evidence + archive
```

Paste the two `src/data` files first — the two components import from them.

## Step 2 — 29 images

Everything in `public/media/paid-media/` (`*.webp`). They must land at exactly that
path; the registries reference `/media/paid-media/<name>.webp`.

## Step 3 — three edits to files you already have

**`src/App.tsx`** — add the import:

```ts
import { PaidMediaProofSection } from './components/PaidMediaProofSection';
```

and render it immediately after `<DigitalWorkSection …/>`:

```tsx
<PaidMediaProofSection
  onOpenQuoteWithDraft={handleOpenQuoteWithDraft}
/>
```

**`src/components/Footer.tsx`** — after the "Digital Engineering & Portals" list item:

```tsx
<li><a href="#paid-media" className="hover:text-[#F5CA12] transition-colors">Google Ads Performance Evidence</a></li>
```

**`src/components/Header.tsx`** — optional, so the section is reachable from the top bar.
Add beside your other links (your labels differ from mine, so match your own set):

```tsx
<TextRollLink href="#paid-media" className="tracking-wide whitespace-nowrap shrink-0">
  Paid Media
</TextRollLink>
```

Mind the width budget: the nav has roughly 692 px inside `max-w-7xl`, and it silently
clips labels rather than wrapping. Measure after adding.

---

## One compatibility warning worth reading before you paste

`PaidMediaArchive.tsx` imports from your Phase 0/3 modules:

```ts
import { useBodyScrollLock, useReveal } from '../motion';
import { StageFloat } from './StageFrame';
```

Two things have to line up:

1. **`StageFloat` props** — it is called with `src`, `alt`, `width`, `height`,
   `parallax` and `className="absolute inset-0"`.

2. **`StageFloat` must not hardcode `relative` on its root.** I hit exactly this bug:
   the caller passes `absolute inset-0`, Tailwind resolves the conflicting position
   utility, the root collapses to zero height and **every tile renders empty**. If your
   implementation has `className={\`relative overflow-hidden ${className}\`}`, change the
   default so the caller owns positioning:

   ```tsx
   className = 'relative'        // default
   // root: className={`overflow-hidden ${className}`}
   ```

If your `StageFloat` signature differs, the quickest fix is to drop my
`src/components/StageFrame.tsx` in alongside and let the archive use mine, rather than
reshaping yours.

---

## After it renders, check these four

1. Filter counts read **29 / 13 / 13 / 2 / 1** (Everything / Reports / Creative /
   Dashboards / Meta).
2. The two dashboard captures show **REDACTED** blocks over the account identifiers.
   If they do not, the wrong files were copied — the unredacted originals must never ship.
3. The page does **not** scroll behind the archive viewer when it is open.
4. Arrow keys step through the viewer and Escape closes it.

## If the upload fails again

Tell me what it actually says — "would not accept" could be a size cap, a binary-file
restriction, a file-count limit, or the zip itself. The fix differs for each, and
right now I am guessing. The permanent answer is still the GitHub route: connect the
repo and AI Studio pulls, with no upload step at all.
