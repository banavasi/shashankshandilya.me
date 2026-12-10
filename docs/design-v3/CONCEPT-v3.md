# shashankshandilya.me — v3 concept: "Threshold"

Status: **approved by Shashank (rev 4, 9 Dec 2026: type A locked, dark default, new hero line, circle portrait)**. Earlier status: concept for approval. Nothing in the repo or on the live site has changed. v2 (live, main at 24cbcb0) stays the reference. The Full-Stack Developer builds this after approval.

**Brief (Shashank, 9 Dec 2026):** "is there any way we can design this 60% different than the antfu site? i dont want someone to make a video and say i copied the work."

**Rev 5 (9 Dec 2026):** the symmetric sikku kolam lattice behind the portrait is **removed**. The whole page background is now a **night sky** (twinkling stars, faint gradient constellation lines, occasional meteor), see §3. The hero copy is reworked ("senior ai babysitter", new H1, keyword tags) and every page gets the new meta title, description, OG and JSON-LD Person, see §9.

**Rev 4 (9 Dec 2026, final):** Shashank approved rev 3 ("all good") and asked for the portrait to be a circle, "not like a window". From his card answer the type is locked to **A "Engineer"** (JetBrains Mono headings and UI + Geist body), not B. Direction B (Departure Mono, IBM Plex Mono) and the `?type` switch are removed. **Dark is the default theme** (an explicit stored choice is respected; `t` still toggles). The hero line is **"Platform engineering with AI agents on a short leash and a QA gate."** The arch-shaped portrait is now a **perfect circle** with a circuit-style ring, and `traces-grow.js` treats that circle as an obstacle.

**Rev 3 (9 Dec 2026):** typography and voice reworked after "font looks too much curly, we may need a coder vibe… hacker vibe and AI baby sitter vibe". Fraunces and the italic madder serif words are dropped. Two type directions, A "Engineer" and B "Hacker", switch with `?type=a|b`. Added a prompt-style hero, `//` and `#` labels, `[tags]`, `<kbd>` shortcuts, a now.log, an illustrative supervisor status strip and an approved-by-human stamp. Dark is the intended default look. Structure, kolam, branches, arch, logo, madder and AA contrast are unchanged. The Home Now line is now "Senior Tech Lead at Anton Intelligence, leading technical delivery and platform engineering for a healthcare claims and rebate platform." Résumé body copy is not part of this revision.

**Rev 2 (9 Dec 2026):** adds the circuit-trace branch growth in the side margins (§3b), and removes every claim that he leads or manages 5 engineers or a team. Interim Anton wording: "Senior Tech Lead at Anton Intelligence, working on an AI model in the pharma sector." A fuller description comes later.

**Idea in one line:** the site is a doorway. Behind it is a night sky of sparse twinkling stars joined by faint, fading constellation lines (a rangoli-like, asymmetric nod to the kolam), and the circuit traces from his avatar's hoodie wire the pages together. Warm paper, madder red and monospaced JetBrains Mono type replace the grey minimal list look.

## Files

| Path | What |
|---|---|
| v3/prototype/index.html, projects.html, project-steno.html, apps.html, resume.html | Working prototype. Serve over http: `cd v3/prototype && python3 -m http.server 8813` |
| v3/prototype/kolam-test.html | Grid of 8 generated kolams, for judging the generator (`?static&seed=N`) |
| v3/src/traces-grow.js | **New branching circuit-trace art** (original, canvas, 3,431 B minified, 1,899 B gzipped) |
| v3/src/sky.js (= v3/prototype/sky.js) | **New night-sky background** (original code, canvas, 9,734 B minified, 4,752 B gzipped). Replaces the kolam on all five pages. |
| v3/src/kolam.js | Old kolam generator, no longer loaded by any page (only kolam-test.html uses it). Kept for reference. |
| v3/src/v3.css, resume-v3.css, theme.js, filter.js | Styles and the small scripts |
| v3/build-v3.mjs | Builds the prototype from the live repo's `src/data` (projects.json, icons, etc.) |
| v3/render-v3.mjs | Renders the mockups with Playwright (run from /workspace/shashank-site-concept) |
| v3/contrast.mjs → contrast-report.txt | Every text pair, both themes |
| v3/mockups/*.png, contact-sheet.png | Renders |

Prototype URL switches: `?theme=dark` or `?theme=light` (overrides the stored choice), `?static` (still sky, like reduced motion), `?seed=N` (fixed sky), `?skyt=S` (frozen sky frame at S seconds), `?meteor=0..1` (with `skyt`, adds a meteor at that progress).

## 1. Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| --paper | #F3EBDD warm paper | #1A1612 warm charcoal | page |
| --surface | #FBF6EC | #231E19 | cards, spec box, resume sheet |
| --sunk | #EADFCC | #2B251F | device screens, code |
| --ink | #1F1A15 | #F0E6D6 | text |
| --muted | #5D5349 | #B6A994 | secondary text |
| --line / --line-strong | #DCCDB6 / #B8A68B | #382F27 / #5B4E41 | rules, idle pads (not text) |
| --accent (madder) | #B4391C | #EE7F5B | links, accent words, traces, primary button |
| --on-accent | #FFF8F0 | #1A1612 | text on madder |
| --kolam | madder at 42 % | rice-flour cream #F0E6D6 at 42 % | kolam line |
| --pulli | ink at 38 % | madder at 55 % | kolam dots |
| --grain | 0.30 | 0.22 | paper noise opacity |

**Paper grain:** a 220 px inline SVG `feTurbulence` tile (about 400 bytes, data URI) on `body::before`, fixed, pointer-events none. It's a multiply-like brown tint in light and screened in dark. It costs no requests and no images.

**Type (locked, rev 4): A "Engineer"**
- **JetBrains Mono** (variable, wght 100–800) for display, headings, labels, nav, status, tags and buttons. Display: 700, -0.04em, 34–54 px (`clamp(34px,3.7vw,54px)`). h2: 22–30 px. Names: 600, 18 px.
- **Geist** for body and long text, 17/1.62.
- **CMU Serif** stays on the résumé sheet only.
- Font files (woff2, Latin subset): jetbrains-mono-vf 18.7 KB + geist-normal 29.4 KB = **48.1 KB**. Both are SIL OFL 1.1. The résumé also loads CMU Serif (about 65 KB, 4 files, OFL). Self-hosted from public/fonts. Licence texts: v3/prototype/fonts/LICENSE-JetBrainsMono.txt and LICENSE-Geist.txt.
- Direction B ("Hacker": Departure Mono pixel display + IBM Plex Mono) was **not chosen**. Its font files and licence texts are deleted from the prototype, and the `?type=a|b` switch and `html[data-type]` CSS are gone.
- Rules: headings use `font-synthesis:none` and `font-variant-ligatures:none` (no `->` ligatures). The accent words in the headline are plain madder, not italic. Type tokens: `--f-head`, `--f-ui`, `--f-body`, `--hw`, `--nw`, `--dsz`, `--h2s`.

**Theme (rev 4): dark by default.** `theme.js` adds `.dark` unless the visitor explicitly chose a theme (stored `theme` = light or dark) or passes `?theme=light|dark`. The system `prefers-color-scheme` is no longer consulted. `t` and the header button still toggle it, and the choice is stored.

**Voice.** Lower-case mono nav (`projects apps resume about`), a shell prompt line on every page header (`shashank@anton:~$ whoami`, `ls -l projects/`, `ls apps/`), `//` labels for sections and `##` for categories, `#` before output lines and spec labels, `[bracket]` tags on chips and rows, and `$` on primary buttons.

**Added tokens:** `--ok` (check marks and "passed qa"): #2B6A3C light, #8CCB9E dark.

Spacing is a 4/8 scale (--s1…--s9). Radii: 6 px for small elements, 14 px for cards, and pill shapes for buttons and chips.

## 2. Components

- **Header.** The mark (existing logo, same draw-in, hover and focus replay via mark.js) sits beside the lower-case mono name. Nav links are Projects · Apps · Resume · About. The **trace underline** is a 1.5 px madder run that ends in a round pad. It draws in left to right on hover or focus and stays on for `aria-current`. The GitHub and theme buttons are 40 px circles.
- **Trace divider (`trace(J)`).** One inline SVG, no script. It runs pad → run → 45° jog at J % → run → pad. Percentage coordinates on a nested `<svg x=J%>` let it stretch to any width without distorting the pads. It's used under the product hero, as the shelf ledges on Apps, and above the footer (ink variant).
- **Prompt line (hero and page headers).** `shashank@anton:~$ whoami` in the UI mono, with a block caret in madder that blinks (1.1 s, steps). It is static under reduced motion. The prompt is decoration; the `h1` below it carries the meaning.
- **Status strip (home).** `● agents: 3 supervised · qa gate: required · humans: 1 [sample]`. It's an illustrative motif, labelled **sample** with a dashed tag and a tooltip, and the numbers are not stats. The dot pulses slowly (static under reduced motion).
- **now.log (home).** The Now area is a log: `[09:41] now …`, `[09:41] build …`, `[09:42] review ✓ passed qa. Approved by a human.` The heading says "(sample timestamps)". The Anton line reads: "Senior Tech Lead at Anton Intelligence, leading technical delivery and platform engineering for a healthcare claims and rebate platform." with `[platform] [ci/cd] [azure]` tags. Nothing states he manages people or agents' output as a metric.
- **Approved-by-human stamp.** A small rotated outlined madder stamp (check + `APPROVED BY HUMAN`) beside the project name. It is always visible on the home Selected work rows, and appears on hover or focus on the Projects ledger (a short stamp-down animation, none under reduced motion; hidden on touch). It's a design motif, decorative and `aria-hidden`, and the Projects legend says so ("not a certification").
- **Tags.** `[swift] [swiftui]` style tags (the first three stack items, from the real data) under each ledger row, and bracketed chips on the product page.
- **Keyboard keys.** `<kbd>` caps in the footer: `t` toggles the theme, `g` then `h/p/a/r` goes to home, projects, apps or resume. These shortcuts really work in the prototype (theme.js, about 0.4 KB), and are ignored in form fields or with modifier keys.
- **Dark-mode scanlines.** A fixed 1 px line every 3 px at 2.8 % cream on the warm charcoal, dark mode only, `pointer-events:none`. It is static, so it needs no reduced-motion rule. It's easy to remove (one rule: `html.dark body::after`).
- **Portrait (home hero, rev 4: circle).** The avatar is a **perfect circle** (`border-radius:50%` on the frame and on the image, `aspect-ratio:1`), 70 % of the hero right column, centred over the kolam (left 15 %, top 12.5 %), so the kolam shows all around it like a drawn ground. Crop: `object-fit:cover; object-position:50% 30%` keeps the cap, face and shoulders. Frame, from the inside out: 1.5 px ink edge, a paper gap of about 6 px, a 1.5 px **madder ring**, then a wider **circuit-style ring**: a dotted madder circle (`stroke-dasharray`) with 4 open ring pads at the top, right, bottom and left and 4 small solid via dots on the diagonals (one inline SVG, `.pring`, `aria-hidden`). The plate stays cream in both themes, so at night it reads as a lit portrait; the image uses multiply blending against that cream (`isolation:isolate` on the frame). On mobile the portrait goes first, at a column of 270 px (circle about 190 px). No other page used the arch frame (checked: only the home hero). The old `.arch` rules are removed.
- **Ledger row (home Selected work, Projects).** Columns: [pad + mono number] [name in the UI mono + one-liner + [tags]] [status with pad] [year] [round arrow pad]. On hover or focus a madder **connector trace** draws from the number pad to the arrow pad, the number pad and arrow fill with madder, and a faint madder wash appears. The keyboard focus ring is a 2 px madder outline. Numbers run 01–23 through the whole index, so a project keeps its number everywhere (the product page crumb shows "№ 10").
- **Category bus (Projects).** The category filter is drawn as a row of circuit nodes on one bus line. Each is a `<button aria-pressed>` in a `role=group`. The active node is filled madder with a halo. A live region reads "N shown". Without JS the bus is hidden and every category shows. Category headings use serif italic roman numerals (I.–VI.).
- **Spec card (product).** A surface card holding a `dl`: Role, Timeframe, Type, Category, Status.
- **Product sections.** Numbered heads ("01 Problem"…"06 Gallery"). Lists use **pad bullets**: a short trace stub ending in a pad. Stack items are chips with a pad. Diagrams swap light and dark. Sketches carry an "Illustrative sketch" tag. A sticky TOC has a madder pad on the current item. Prev/next are cards showing № numbers.
- **Apps shelf.** Three shelves:
  - **On your phone:** phone frames for Intermission and Shruthi Box.
  - **In the browser:** browser frames for this site and smart-downloader.
  - **On your machine:** terminal frames for steno, networkcop, keyflare, process-kill and dev-harness.

  The devices stand on a **trace ledge**, and a caption sits under each: icon, name, first sentence, and status with a pad. Every screen is a hatched placeholder labelled **SCREENSHOT PLACEHOLDER** or **PREVIEW PLACEHOLDER**. There are no fake UIs and no App Store links. The page ends with a card that links to the projects ledger for company work, AI systems and libraries.
- **Résumé.** It's the same sheet and live timeline as v2 (resume.js unchanged). The timeline becomes a **trace**:
  - a dashed idle track, with a madder rail drawing in on scroll;
  - madder pads, filled when active;
  - a horizontal trace stub from the rail to each employer;
  - section rules in madder.

  The side kolam was dropped from the résumé in rev 2, because the margin now belongs to the growing traces and they must stay off the sheet. Print is unchanged and hides the art.
- **Footer.** An ink trace line, then the mark, © line, and GitHub, LinkedIn and Email.

## 3. Night-sky background (v3/src/sky.js, original code) — rev 5

Shashank found the symmetric kolam lattice behind the circle portrait "a bit excessive" and asked for a rangoli "like a constellation line, not in the equal", then for the **whole background** to be a night sky: "dark once you see stars at some points and disappears … like 98% transparent never 100%", with the gradient lines showing stars are joined "but they are not", "not too crowded but it exists", and a meteor effect. The kolam lattice behind the portrait is gone; the portrait sits directly on the sky. (The old kolam generator is kept in `src/kolam.js` but no page loads it.)

- **Layer:** one `<canvas class="sky" aria-hidden="true">` fixed to the viewport, inserted before `<canvas class="tg">`, both `z-index:-1`, so the margin circuit traces paint above the sky. DPR-aware (capped at 2). Hidden in print.
- **Stars:** best-of-8 candidate sampling (even but irregular spacing) over the viewport. Count = viewport area / 9,500 (7,000 on mobile < 760 px). Each star has its own period (3.5–11 s) and phase. Opacity = **0.02 + (peak − 0.02) × twinkle**, so a star never drops below about **2 %** ("never 100 % transparent"). Peak 0.42–0.9 (smaller stars × 0.8). About 12 % are bigger (1.3–2 px) and get a soft glow near their peak. Colours in dark: warm cream #F0E6D6 mostly, some marigold #F2C879, a few madder #EE7F5B.
- **Constellation lines:** 3–6 groups (3 on mobile) of 3–6 stars, grown Prim-like to the nearest free star within reach, no crossings. Sometimes one closing edge makes a small loop (a nod to the kolam). Each line is drawn in ~9 px segments whose alpha follows sin(π·t)^0.8, so it **fades toward both ends** (the "gradient"). Lines breathe slowly (period 6–14 s). Dark line alpha 0.42, light 0.16.
- **Meteors:** a thin streak with a fading tail, 1–1.6 s long, every **8–20 s** (first after 3–9 s). It spawns in the outer thirds and travels down and outward, away from the text column. It is drawn in short segments and each segment that passes over text is dimmed to 15 %, so a streak never crosses the hero text at full strength. Dark alpha 0.8, light 0.12 (very faint).
- **Text contrast:** a document-space mask (24 px cells, 26 px padding around text) and text boxes (14/12 px padding) mark where text is. Stars and line segments under text are capped (dark stars 0.12, lines 0.12; light stars 0.045–0.06, lines 0.04). Measured worst case under text on Home: **dark 4.97:1, light 4.60:1** (accent madder on the sky), both ≥ 4.5:1.
- **Themes:** dark is the hero. Light mode uses ink dots at low alpha (#1F1A15, #5D5349, #B4391C), so the sky is very subtle.
- **Motion:** reduced motion (or `?static`) draws one still frame at mid opacity: no twinkle, no meteors, no breathing. The loop runs at about 30 fps and **pauses when the tab is hidden** (`visibilitychange`). No per-frame allocations; sprites are pre-rendered.
- **Circuit traces:** kept in the side margins, unchanged opacity (`--tg` 11 %). They are orthogonal/45° runs with nodes, while the constellation lines are soft, fading and sparse, so the two read differently. No dimming was needed.

## 3b. Branch growth in the margins (v3/src/traces-grow.js, original code)

Shashank wanted back the branch-like growth the old tree had. This is a new, different idea: **circuit-trace branches**, in canvas, written from scratch. It shares nothing with ArtPlum or any plum code. Plum draws curved twigs by recursive random angles. This draws a routed wiring layout.

**Look**
- Thin traces made of straight runs, 45° jogs (go diagonal for 7–16 steps, then come back to the original axis) and occasional 90° elbows. A slight low-frequency wobble (about ±3 px) keeps them hand-drawn.
- Tips **fork** into child traces (up to 4 levels, about one fork per 120 px at first). Some joints get a small solid via dot.
- Every trace **ends** in an open ring (19 in 20) or a filled madder pad (1 in 20). A tip that runs into another trace stops in a madder pad, like a via.
- Colour: a warm brown-madder tint, `rgba(150,66,40,.11)` in light and `rgba(238,127,91,.11)` in dark (the old tree was ink at .10 and cream at .09, grey). Pads are madder at .34 light and .38 dark. Lines are 1.2 px.

**Growth**
- One step every **110 ms** and 1.7 px per step, so a trace creeps about 15 px per second. Roots get 450–900 steps (about 50–100 s), children 160–420, so a page takes one to two minutes to fill in, and the last twigs finish after that.
- **Random on every visit:** 2–5 roots per side (2–3 on phones). Each root starts either on the outer screen edge (55 %) or at a random point inside the margin, at a random height (12 % on the top or bottom edge), in a random one of 8 directions. Lengths, jog timing and forks are random too.
- `?seed=N` fixes it for mockups. `?step=N&freeze` pre-grows N steps and stops.
- **Out of the text column:** the free area is the viewport minus the `data-clear` element's horizontal extent plus a gap of 12 % of the margin (3–20 px). The default is `main`. The résumé uses `.sheet,.rtools,.draft`. A tip that would cross the edge of the free area turns away along it instead of dying, so traces run up the margins. On 1440 px screens each margin strip is about 100 px wide. Below about 1300 px it shrinks, and on phones the traces hug the 18 px edge at 60 % canvas opacity (dimmed edges, as the old tree did).
- **Coexists with the night sky (rev 5).** The sky is a fixed layer behind everything; the traces canvas is painted after it, so traces stay visible in the margins. The traces keep their 11 % opacity (unchanged). The stagger is also different: the kolam draws over 150 s and the traces keep creeping at a similar pace, so the page always has a little movement and nothing busy.
- **Round obstacle (rev 4):** any element with `data-obstacle="circle"` (the hero portrait) is a circular keep-out with a 12 px margin. Before each step a tip checks its next point; if it is inside the circle the tip turns to the nearest of the 8 directions that is free (and inside its margin strip), otherwise it stops in a pad. The obstacle is stored in document coordinates and compared using `scrollY`, because the canvas is fixed and the portrait scrolls. In the real layout the margin strips never reach the portrait, so this changes nothing visible; it is a guard for other layouts. Test: with `data-clear` forced to `.brand` so traces could enter the hero, 0 trace pixels fell inside the circle with the attribute and 156 without it.
- **Pauses:** requestAnimationFrame stops when the tab is hidden and the time step is capped (330 ms) on return, so there is no burst. The canvas is `position:fixed` and always on screen, so there's no offscreen case. It also stops by itself once every tip has ended.
- **Reduced motion** (or `?static`): the whole growth is simulated at once and one finished frame is drawn. **Resize** re-lays out from the same seed and fast-forwards to the current step. **Theme switch** repaints with the new colours.
- Size: 3,872 B minified (2,022 B gzipped) after the rev 4 circle-obstacle code; it was 3,431 B / 1,899 B. No libraries.

## 4. Motion

| What | Motion | Reduced motion |
|---|---|---|
| Night sky: stars | Twinkle on individual periods 3.5–11 s, opacity from ~2 % to peak | Still frame at mid opacity |
| Night sky: constellation lines | Slow breathing, period 6–14 s | Still frame at mid opacity |
| Night sky: meteors | One every 8–20 s, 1–1.6 s each, outer thirds | None |
| Night sky: hidden tab | rAF loop paused on `visibilitychange` | n/a |
| Margin traces | Canvas, one step per 110 ms (1.7 px), 1–2 min to fill; rAF pauses with the tab | One finished frame |
| Nav trace | 350 ms draw-in, pad fades in after | Instant |
| Ledger connector | 500 ms draw from number to arrow | Instant |
| Résumé rail | Draws as entries scroll in (v2 logic) | Fully drawn |
| Logo | Existing draw-in, and hover/focus replay | Static |
| Theme switch | Plain View Transitions **crossfade** (the v2 diamond reveal is removed) | Instant |

## 5. Accessibility

- **Contrast** (full list in contrast-report.txt). Every text pair passes AA.
  - Lowest real pair: **madder #B4391C on paper #F3EBDD = 5.01:1**.
  - Worst case at a peak grain pixel = **4.58:1**.
  - Madder on the row-hover wash = **4.66:1**.
  - Dark mode's lowest is madder on surface at 6.15:1.
  - On-accent text: 5.63 (light) and 6.70 (dark).
  - Madder on --sunk is 4.50:1, so madder text is **not** used on sunk surfaces.
- **Focus:** a 2 px madder outline with 3 px offset everywhere. Ledger rows also get the connector and filled pads on `:focus-visible`. Nav links get the trace underline on focus. There's a skip link.
- **Semantics:** filter buttons use `aria-pressed` in a labelled group, with a polite live count. Device frames are `aria-hidden` (decorative), and the caption under each holds the real name and link. Kolam and trace SVGs are `aria-hidden` and `focusable=false`. The avatar keeps its alt text.
- **Targets:** buttons and filter nodes are at least 44 px tall. Icon buttons are 40 px (fine for AA; make them 44 if Shashank wants AAA).
- **Text in images:** none. The art is pure vector, generated at runtime.
- **Copy:** nothing new is claimed. All copy comes from the live content data. Placeholders are labelled as placeholders, the résumé DRAFT and "to confirm" tags stay, there are no App Store links, and Sia branding stays removed ("Agentic AI platform"). OneOrigin, ASU, Starbucks and Uber are unchanged.

## 6. How different from antfu.me (honest)

| Area | antfu.me | v2 (live) | v3 | Different? |
|---|---|---|---|---|
| Background art | Plum: random branching twigs from the edges (canvas) | Plum-derived trees (kolam.js adapted from ArtPlum, MIT) | Night sky over the whole page: sparse twinkling stars, faint gradient constellation lines, occasional meteor (canvas, new code); rev 4 had a sikku kolam in content slots, removed in rev 5 | **Yes**: different algorithm, look and placement |
| Palette | Grey/black on white, monochrome | Neutral grey paper + madder | Warm paper with grain, warm charcoal, madder as the main colour, rice-flour kolam in dark | **Yes** |
| Display type | Sans (Inter-like), light | Fraunces headings, small | Monospaced: JetBrains Mono for headings, labels and UI, Geist for body, plain madder accent words, no serif | **Yes** |
| Voice | Friendly personal blog | Neutral | Shell prompt, `//` and `#` labels, `[tags]`, `<kbd>` keys, now.log, status strip, approved-by-human stamp | **Yes** |
| Home layout | Centred single column of prose | Left text + avatar, then a mono list | Asymmetric editorial hero + circular portrait with circuit-style ring on the night sky + now.log + numbered ledger | **Yes** |
| Projects | Big outlined category titles over a 3-column icon grid | PCB chips (Projects) / antfu-style grid (Apps) | Numbered ledger, circuit-node category filter, status column | **Yes** |
| Apps | n/a (projects grid) | Dot grid + outlined headings + icon list | Device shelf: phone, browser and terminal frames on a trace ledge | **Yes** |
| Dot grid background | Animated faint dots | Copied on Apps | None as a grid. Dots exist only as sparse night-sky stars | **Yes** |
| Branch-like growth | Plum: curved twigs, recursive random angles (ArtPlum, MIT) | Same plum code adapted | Circuit-trace branches: orthogonal and 45° runs, forks with vias, ring or pad endings, routed in the side margins (new code, canvas) | **Yes**: different geometry, code and look. Same *idea* of something slowly growing in the margins, which is Shashank's request, not antfu's signature |
| Theme toggle | Circular clip-path reveal | Diamond clip-path reveal (same technique) | Plain crossfade | **Yes** |
| Nav | Top-right text links + icons | Same pattern | Same position (a web convention), but with a trace underline and pad | Partly |
| Minimal reading width, dark mode, view transitions | Yes | Yes | Yes | **No** (generic conventions, not signatures) |

Rough count: of the 12 rows, 10 are clearly different, 1 is partly different and 1 is shared (common conventions only). That is comfortably over 60 % on layout, art, colour and type, and none of antfu's signature pieces remain (plum art, outlined section titles, dot grid, circular theme reveal, icon-grid projects).

## 7. Build notes for the Full-Stack Developer

Data does not change. The prototype is generated from the repo's `src/data` (projects.json, icons.ts, experience.ts…).

**public/js**

| File | Action |
|---|---|
| traces-grow.js | **Add** (new file, v3/src/traces-grow.js). This is the margin branch art. |
| kolam.js | **Remove** (rev 5). No page loads it any more; add `sky.js` instead. The old ArtPlum-derived code must be fully gone; also remove the MIT attribution line that referred to it. |
| traces.js | **Delete** (the PCB chip traces on Projects are replaced by the ledger) |
| bg.js | **Delete** (0 bytes on main) |
| preview.js | **Delete** (no hover previews in v3) |
| theme.js | **Replace** with v3/src/theme.js (crossfade, same storage key `theme` and `.dark` class; plus the `t` / `g` shortcuts. Rev 4: the default theme is dark; the `?type` switch is removed) |
| filter.js | **Add** (category bus, about 0.6 KB) |
| mark.js, resume.js | Keep |

Bump the `?v=` cache-bust on every script.

**src/layouts/Base.astro**
- Remove the old plum `<canvas class="kolam" data-art=…>`, the `art` prop (trees, dots, circuit, grid) and the preview script.
- Add one `<canvas class="tg" aria-hidden="true" data-clear="…">` as the first child of `<body>`. Keep `artClear` but rename it `traceClear` and pass it to `data-clear` (default `main`; résumé `.sheet,.rtools,.draft`). Load `/js/traces-grow.js` on every page, after kolam.js.
- Do not load kolam.js. Add `<canvas class="sky" aria-hidden="true">` directly before `<canvas class="tg">` and load `sky.js` on every page.
- Theme-color: #F3EBDD and #1A1612.
- Preload `geist-normal.woff2` and `jetbrains-mono-vf.woff2`. The theme-color meta tags follow the OS; with dark as the default, set the browser-chrome colour from the `.dark` class in `theme.js` if you want them to match.

**src/styles/global.css**
- Replace the tokens and components with v3/src/v3.css (or merge it section by section).
- Add `canvas.tg` (fixed, inset 0, z-index -1, pointer-events none, `color: var(--tg)`, 60 % opacity under 760 px, hidden in print) and the `--tg` and `--tp` tokens from v3.css.
- Remove the rules for the plum canvas (`.kolam` canvas), `.agrid*`, `.agrid-big`, the dot grid, the PCB chip trace and `.pvc` preview.

**src/styles/resume.css** — append v3/src/resume-v3.css.

**Fonts (rev 4: type A only)**
- Ship **jetbrains-mono-vf.woff2** (18.7 KB) and **geist-normal.woff2** (29.4 KB), **48.1 KB** total. Files are in v3/prototype/fonts. Keep the CMU Serif files for the résumé (about 65 KB, 4 files).
- Add the licence texts LICENSE-JetBrainsMono.txt and LICENSE-Geist.txt next to the fonts. Both fonts are SIL OFL 1.1.
- Do **not** ship Departure Mono or IBM Plex Mono (direction B, not chosen). They are already deleted from v3/prototype/fonts.
- Delete: fraunces-normal.woff2, fraunces-italic.woff2, geist-mono-normal.woff2, and the unused Instrument Serif, Inter and old JetBrains Mono files (grep first to confirm nothing references them).
- Remove the `@font-face` rules for Fraunces and Geist Mono from global.css, and the `.serif` italic helper class. The accent word is `<em class="a">` with `font-style:normal`.
- Subset recipe used: `pyftsubset <font>.woff2 --unicodes=U+0020-007E,U+00A0-00FF,U+2013-2014,U+2018-201D,U+2022,U+2026,U+2190-2193,U+2248,U+2713 --flavor=woff2`. JetBrains Mono is the variable file (wght 100–800).

**Components**

| Component | Action |
|---|---|
| **Trace.astro** (new) | Props `jog` (%) and `tone` (accent or ink). Outputs the SVG from `trace()` in build-v3.mjs. |
| **Sky.astro** (new, replaces Kolam.astro) | `<canvas class="sky" aria-hidden="true">` + `sky.js`, on every page, before the traces canvas. |
| **LedgerRow.astro** (new) | Replaces **ProjectRow.astro**. Props: project and number. Number = position in `CATEGORIES` order (01–23), computed once in projects.ts (e.g. `ledgerNo(slug)`). |
| **CategoryBus.astro** (new) | Filter buttons, with `hidden` removed by filter.js. |
| **DeviceFrame.astro** (new) | `kind="phone" \| "browser" \| "terminal"`, `icon`, `label`, `url?`. Always shows the placeholder until a screenshot prop exists. |
| **SiteHeader.astro** | Lower-case mono name, trace underline CSS, nav order Projects · Apps · Resume · About, GitHub as an icon button. |
| **SiteFooter.astro** | Trace + mark row. |
| **ProductPage.astro, Facts.astro** | Restyle to the spec card, numbered heads, pad bullets, chips and № in crumbs and prev/next. Content and structure stay. |
| **ProjectCard.astro, ProjectChip.astro, Card.astro** | Delete if nothing imports them after the change (ProjectChip is used only by the PCB Projects page). |

**Pages**

| Page | Change |
|---|---|
| index.astro | Hero on the night sky + **circular portrait** (`.portrait[data-obstacle="circle"]` with the `.pring` ring SVG) and the rev 5 hero copy (see §9), prompt line, status strip, now.log (Now text from the content data, with the new Anton line), ledger of `SELECTED` with the always-on stamp |
| projects/index.astro | Page header (no kolam; night sky behind), CategoryBus, ledger by category. Check why `src/pages/projects.astro` also exists and re-exports it; keep only one route. |
| apps/index.astro | Rewrite as the shelf. Phone: intermission, shruthi-box. Browser: shashankshandilya-me, smart-downloader. Machine: steno, networkcop, keyflare, process-kill, dev-harness. A link card to Projects for the rest. |
| apps/intermission/* | Restyle only |
| resume.astro | Set `traceClear=".sheet,.rtools,.draft"`. No side kolam. Résumé copy is being rewritten separately and is not part of this concept. |
| about.astro | Not prototyped. Apply tokens, header and footer, and a Trace divider between sections. |

**OG image:** regenerate in v3 colours after approval (needs a separate render).

**Wording:** the Anton line on Home (Now strip), Résumé summary, Résumé Anton entry, About and the `experience.ts` summary must not claim he leads or manages engineers or a team. Interim text: "Senior Tech Lead at Anton Intelligence, working on an AI model in the pharma sector." Live-repo lines to change are listed in the report (about.md:10, experience.ts:17, index.astro:22, resume.astro:44, plus docs/design-reference/prototype/index.html).

**Checks before merge:** axe or Lighthouse a11y on the 5 pages × 2 themes, keyboard pass through the nav, bus, ledger and theme toggle, `prefers-reduced-motion` emulation (the sky must show a still frame, no meteors), and a print preview of /resume, and a long-run check that the margin traces keep creeping and never enter the text column at 1280, 1440, 1920 and 390 px widths.

## 8. Open questions for Shashank

0. **Margin width.** On 1440 px screens the margin strips are only about 100 px wide, so the branches are modest. On 1920 px they get about 330 px each. Should they also be allowed to creep a little way under the page's empty gutter between rows?

0a. **Type direction and default theme. DECIDED (rev 4):** type **A "Engineer"** (JetBrains Mono + Geist), locked from Shashank's card answer. **Dark** is the default theme; an explicit stored choice is respected and `t` toggles.
0b. **Status strip.** The strip ("agents: 3 supervised · qa gate: required · humans: 1") is an illustrative sample, labelled as such. Keep it, or make it a real, true line he writes himself?
1. **Apps scope.** Today /apps lists all 23 projects. v3 shelves only things people can open or install: 2 phone apps, 2 browser items and 5 terminal tools. Company and AI work move to the Projects ledger. OK?
2. **Hero line. SUPERSEDED (rev 5):** see §9. (Rev 4 had "Platform engineering with AI agents on a short leash and a QA gate.")

2b. **Portrait shape. DECIDED (rev 4):** circle, not the arch/window frame (Shashank: "I need the image to be circle not like a window").
3. **Kolam colour. SUPERSEDED (rev 5):** the kolam is gone; the night sky uses cream, marigold and madder stars in dark, and faint ink dots in light.
4. **Real screenshots.** The Intermission and Shruthi Box phone screens are placeholders. Can he share one screenshot of each (no copy claims)?
5. **Projects title.** Now plain "~/projects" (the design label "The ledger" is gone).


## 9. Rev 5: hero copy and page metadata

Shashank: "platform engineering doesn't make sense if I read it, it's not describing who I am … add the best keywords and latest trending words on the website."

**Hero (index.html), in order:**
1. Prompt (unchanged): `shashank@anton:~$ whoami`
2. Output, mono, 22–30 px semibold: `senior ai babysitter` ("ai babysitter" in madder)
3. Comment, mono 14 px muted: `# officially: senior platform engineer · ai-native full-stack`
4. H1: "I let AI agents write the code, and I build the **gates** that decide what ships." (madder on "gates")
5. Intro paragraph (unchanged)
6. Keyword tags, muted mono 12.5 px, wrapping (3 lines desktop, more on mobile): `[ci/cd]` `[infrastructure as code · azure bicep]` `[release engineering]` `[supply-chain security]` `[react · typescript]` `[mcp]` `[agent orchestration]` `[llm evals]` `[rag]` `[llmops]`

Not used in the hero: "AI-powered", "vibe coding", "prompt engineer", "tech lead", any people-management wording. **Open:** the now.log entry under the hero still reads "Senior Tech Lead at Anton Intelligence…" (existing copy, left as is; decide whether to align it).

**Metadata, all five pages (index, projects, apps, project-steno, resume):**
- `<title>`: "Shashank Shandilya · Senior Platform Engineer & AI-native Full-Stack Engineer"; subpages are prefixed ("Projects · ", "Apps · ", "steno · Projects · ", "Resume · ").
- `<meta name="description">`, `og:title`, `og:description`: "Senior platform engineer and AI-native full-stack engineer. CI/CD, Azure Bicep, release engineering, supply-chain security, MCP, agent orchestration and LLM evals." (163 characters, a little over the ~155 target.)
- `og:type` website, `og:url` https://shashankshandilya.me/ (same on all pages in the prototype; set per-page URLs in the build).
- JSON-LD `Person`: name "Shashank Shandilya", jobTitle "Senior Platform Engineer", url https://shashankshandilya.me, sameAs [https://github.com/banavasi], knowsAbout: CI/CD, Infrastructure as code · Azure Bicep, Release engineering, Supply-chain security, React · TypeScript, MCP, Agent orchestration, LLM evals, RAG, LLMOps.
