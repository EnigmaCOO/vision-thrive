# Vision Thrive — image & video brief for the designer

**For:** the partner producing assets (Claude + Higgsfield).
**Reference:** https://www.buzzinteractive.co/ — measured in the browser on 2026-12-21.
**Goal:** every piece of work on the site gets its own short, cinematic, AI-generated clip, the way Buzz shows its Selected Work.

---

## 1. What Buzz actually does (measured, not guessed)

| Element | What it is | Real numbers off their site |
|---|---|---|
| Hero | A showreel that "unfolds" from a skewed shape into full screen as you scroll. **No text, buttons or dark tint on top of the film.** Headline sits *above* the video. | 3840×2160 (4K) MP4, 81 s, muted, looping |
| Selected Work | Rounded tiles (~24 px corners), each one a **looping video** of the client's brand placed as a physical object in a styled scene: a TV on a rock, a boxing glove in a shop window at night, a laptop on a sofa, a 3D object on a sky background | Each clip is **700 px tall** at different widths: 1192, 586, 1280, 886, 892 px. Durations 4–26 s |
| Hover on a tile | The clip swaps to a second shot; tag chips appear top-right ("Website · UI/UX · Motion Graphics"), project name bottom-left | — |
| Layout rhythm | Row 1: wide (≈65%) + narrow (≈35%). Row 2: one full-width. Row 3: half + half. Repeat. | — |
| Statement section | Small 3D objects (transparent PNGs) floating beside the copy | ~170–190 px on screen, AI-generated |
| Rest | Animated counters, 9 named testimonials, 3-step qualifying form, 3 offices with phone + email each | — |

**The single biggest difference between us and them is section 2: every project is a bespoke film, not a screenshot.** That is what this brief is for.

---

## 2. House style (keep every asset consistent)

- **Palette:** black `#0A0C0C`, gold `#CEA25A`, white `#FFFFFF`. Gold as the one accent — light, reflections, a single object. Never a gold wash over everything.
- **Mood:** dark, premium, cinematic. Studio lighting, hard rim light, shallow depth of field, slow camera moves (push-in, orbit, dolly). Think luxury watch ad, not tech explainer.
- **Logo:** the star alone. It appears on the site in plain black or plain white. In films it can be gold or embossed.
- **No text burned into clips** except the client's own logo/wordmark. The site adds labels on hover, so text in the video doubles up and can't be translated or edited.
- **Seamless loops:** last frame should return to the first frame (or cut cleanly) — the clips loop forever on the page.

---

## 3. Delivery format (applies to every video below)

| Spec | Value |
|---|---|
| Container / codec | MP4, H.264 (High profile), `yuv420p`. Optional extra: WebM VP9 |
| Audio | **None** (strip the track) — except the hero reel |
| Frame rate | 24 or 30 fps |
| Length | 6–12 s loop for work tiles |
| Master size | **2× the on-screen size** (listed per item) so it is sharp on Retina/phones |
| Web file size | Under **4 MB** per tile clip, under **10 MB** for the hero. I'll re-encode, so send the highest quality master you have and I'll compress |
| Poster frame | One still from the clip, same size, JPG — shown before the video loads |
| Vertical cut | For every tile, also export **1080×1920 (9:16)** — same scene, reframed. These double as Meta / TikTok / Reels ad creatives |
| File naming | `vt-<project>-<shot>-<width>x<height>.mp4` e.g. `vt-pcb-trophy-a-2400x1400.mp4` |

---

## 4. The list — priority 0 (makes the site feel like Buzz)

### 4.1 Hero showreel (re-cut)

| | |
|---|---|
| Size | **3840×2160** master (16:9). I'll make 1920×1080 and 1280×720 web versions |
| Also | **1080×1350 (4:5)** mobile crop — phones show a cropped hero, so frame key moments centre-safe |
| Length | 45–75 s |
| Audio | Yes, a music bed (licensed) — it plays with sound after the visitor taps |
| Content | A fast montage of the tile films below, the star logo forming, trophies, stadiums, screens. **Nothing important in the bottom-right 20%** (the site puts two buttons there) **or the top 120 px** (menu bar) |

### 4.2 Selected Work tiles — one film per project

Two clips per project: **A** (plays by default) and **B** (plays on hover). Sizes are the master (2×); on-screen size is half.

| # | Project | Tile shape | Master size | Clip A (default) concept | Clip B (hover) concept |
|---|---|---|---|---|---|
| 1 | **PCB Trophies** (Pakistan Cricket Board official supplier) | Wide | **2400×1400** | Gold series trophy on a black marble plinth in a dark stadium tunnel; floodlights flare behind; slow 30° orbit | Macro sweep across engraved detail; light glints off gold |
| 2 | **Rellio** — scripture reader app | Tall / narrow | **1176×1400** | A phone floating above old parchment; pages lift off the paper and become the app's screens | Close-up of a verse highlighting, soft candle-light bokeh |
| 3 | **Eclipse Sun Systems (ESS)** — enterprise procurement | Full width | **2560×1400** | A solar eclipse over a glass government building at dusk; the ESS site plays on a giant façade screen | Laptop on a boardroom table, RFQ dashboard on screen, city lights through glass |
| 4 | **Hirra Pharmaceutical Labs (HPL)** | Half | **1780×1400** | Laptop on a white lab bench among glass vials and pill blisters; the HPL site on screen; clinical cool light with one gold reflection | Vial rotating in macro, the HPL logo refracted through the glass |
| 5 | **Legend Labs** — interactive education platform | Half | **1780×1400** | Tablet on a desk; 3D shapes, a globe and a rocket pop out of the screen and orbit it | Kid-scale hand tapping the screen, objects reacting |
| 6 | **3D Architectural CGI** | Wide | **2400×1400** | Slow drone-style fly-through of a modern villa at golden hour, built from wireframe into full render | Interior push-in, sunlight moving across a living room |
| 7 | **Paid Media (Google / Meta ads)** | Tall / narrow | **1176×1400** | A phone in hand scrolling a feed; our ad stops the scroll; click ripples outward as gold particles | Analytics graph rising in 3D over a dark desk |
| 8 | **Government tenders & stadiums** (28 venues) | Full width | **2560×1400** | Aerial over a cricket stadium at dusk: sight screens, nets, covers being rolled on — the kit we supply | Ground-level: groundsman with the electric mower, wet grass glinting |

Layout on the page will follow Buzz's rhythm: **1 + 2** in a row, **3** full, **4 + 5** half/half, **6 + 7**, **8** full.

### 4.3 The star — as a vector

| | |
|---|---|
| File | **SVG**, single path, one colour, no background |
| Why | The site currently uses a PNG cut I traced from the logo. A clean vector from the original artwork is sharper and lets me animate it |
| Also | 1024×1024 transparent PNG, and a 512×512 PNG for the favicon (black star on white, and white on black) |

---

## 5. Priority 1 (depth and trust)

| Asset | Size | Count | Notes |
|---|---|---|---|
| Service family cards (looping) | **1080×1350 (4:5)**, 6–8 s | 4 | One per family: Creative & Brand, Web & Product, Growth & Paid Media, Production & Procurement. Abstract object-in-scene, same style as tiles |
| 3D "statement" objects | **1000×1000 transparent PNG** | 4–6 | Gold star, trophy, cursor, megaphone, phone, cricket ball. Float beside copy (Buzz does this) |
| Case-study hero per project | **3840×2160** video, 10–15 s | 8 | Longer version of the tile film, for each project's own page |
| Case-study stills per project | **1920×1080** + **1080×1920** | 4–6 each | Device mockups of the real site/app in styled scenes |
| Team portraits | **1200×1500 (4:5)** | per person | Same backdrop, same lighting, black/charcoal ground |
| Testimonial headshots | **400×400** | per quote | Only with real, named people who agreed to be quoted |
| Office / hub images | **1600×1000** | 3 | Lahore, Dubai, New York — skyline or the actual office |

## 6. Priority 2 (polish, search, sharing)

| Asset | Size | Count | Notes |
|---|---|---|---|
| Share cards (what shows when a link is posted on WhatsApp/LinkedIn) | **1200×630 JPG** | 8 | We have 4 (home, studio, trophies, work). Need: services, proof, tenders, contact |
| Client logos | **SVG, single colour** | 15 | For the client marquee. Currently names only |
| Ad cut-downs | **1080×1920**, **1080×1080**, **1080×1350** | from every tile | For Meta / TikTok campaigns — export once, use everywhere |
| Background textures | **2560×1440** | 2–3 | Subtle black grain / gold dust loops for section backgrounds |

---

## 7. Prompt starter (adapt per project)

> Cinematic product shot, [CLIENT OBJECT / DEVICE SHOWING CLIENT SITE] placed in [SCENE], dark premium studio lighting, hard rim light, single warm gold (#CEA25A) accent light, shallow depth of field, slow [orbit / push-in / dolly], photoreal, 8K detail, black background tones (#0A0C0C), no text, seamless loop, [ASPECT RATIO].

For website projects, give the generator a real screenshot of the client's site to put on the device screen (the screenshots live in `public/media/projects/`) — that keeps it honest work, not a made-up design.

---

## 8. Hand-off

Drop files in a shared Drive folder named `VT Site Assets / <project>`. I'll encode, wire them into the site, and send a preview link before anything goes live.
