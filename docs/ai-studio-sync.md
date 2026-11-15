# Syncing this work into Google AI Studio

This folder is an **unzipped AI Studio export**, not a git checkout — there is no `.git`
here and no remote to push to. So the changes have to be carried across by hand. This
file is the exact manifest, produced by diffing the working tree against the original
export zip rather than from memory.

## The one thing that makes this safe

**`package.json` is unchanged.** No dependency was added in Phase 0 or Phase 3. The
motion layer (inertia scroll, reveals, parallax) is written from scratch against React
and the DOM, and the staging layer is CSS. AI Studio installs from `package.json`, so
nothing new has to resolve on their build.

`index.html`, `vite.config.ts`, `metadata.json`, `server.ts` and `tsconfig.json` are all
untouched too — including the "do not modify" HMR block in `vite.config.ts`.

## New files (13 code + 29 images)

```
src/motion/index.ts                            Easings, live media queries, reveal,
                                               parallax, body scroll lock
src/motion/SmoothScroll.tsx                    Inertia scrolling, no dependency
src/components/StageFrame.tsx                  StageFrame + StageFloat (Phase 3 staging)
src/components/PaidMediaProofSection.tsx       Verified headline + report evidence
src/components/PaidMediaArchive.tsx            29-capture mosaic + immersive viewer
src/data/paidMediaRegistry.ts                  The verified report and its caveats
src/data/paidMediaArchive.ts                   All 29 captures, figures and caveats
docs/buzz-alignment-plan.md                    The seven-phase plan
docs/ai-studio-sync.md                         This file
public/media/paid-media/*.jpg                  29 shipped derivatives (2.8 MB)
```

## Modified files (5)

```
src/App.tsx                       Mounts <SmoothScroll />, renders <PaidMediaProofSection />
src/components/Header.tsx         Nav labels shortened to fit, Paid Media link added
src/components/EditorialHeroStage.tsx  Live breakpoint instead of one-shot innerWidth
src/components/DigitalWorkSection.tsx  Captures wrapped in <StageFrame>
src/components/Footer.tsx         Added the Google Ads Evidence link
```

## Three ways to carry it over

**1. `ai-studio-sync.zip` in the project root** — contains exactly the files above with
their paths. Easiest if AI Studio lets you import or drag files in. Delete the zip from
this folder afterwards; it is a transfer artefact, not part of the app.

**2. Paste file by file** in the AI Studio editor, using the manifest above. Do the five
modified files last, because they import the new ones — pasting `App.tsx` before
`src/motion/SmoothScroll.tsx` exists will show a broken build in between.

**3. Through GitHub, if the AI Studio app is connected to a repo.** That repo is not
this folder. Clone it, copy these paths in, commit and push, and let AI Studio pull.
This is the only option that keeps future passes cheap, and it is worth setting up.

## After syncing, check these four things

1. The archive renders 29 tiles and the filter counts read 29 / 13 / 13 / 2 / 1.
2. The two dashboard captures show **REDACTED** blocks over the account identifiers.
   If they do not, the wrong files were copied — the originals must never ship.
3. Scrolling has weight on a mouse or trackpad, and the page does **not** scroll behind
   the archive viewer when it is open.
4. At phone width the hero stacks instead of overlapping. Resize the window across
   768px without reloading: the layout must switch on its own.

## Not included on purpose

- `package-lock.json` — produced by `npm install` here. AI Studio uses `bun.lock`.
- `data/uploads/` — created at runtime by `server.ts`.
- `.claude/launch.json` — local dev-server config for this machine only.
