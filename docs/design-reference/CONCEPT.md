# shashankshandilya.me: design concept "Threshold" v2 (neutral)

Status: revision after Shashank's review of v1 · UI/UX Designer · Dec 8, 2026
v1 (indigo, kolam everywhere, card grids) is archived in \`archive-v1/\`.

**Feedback addressed**
- "How antfu displays cards is not a good look" → there are no card grids anywhere. Lists are dense and typographic.
- "A lot of purple slop" → indigo and purple are gone entirely, from the logo ink, the background art and the Intermission page. There are no gradients and no glows.
- "Better product pages for everything" → a new \`/projects/<slug>\` template, generated for all 22 projects.

**Where things are**
- Prototype: \`prototype/\`
  - \`index.html\`, \`projects.html\`, \`project-<slug>.html\` (×22), \`apps-intermission.html\`
  - Add \`?static&seed=7&theme=dark\` for a fixed frame.
- Mockups: \`mockups/\` and \`mockups/contact-sheet.png\`
- Brand: \`brand/\`

## 1. Direction

**Ink on paper.** Near-black ink on off-white paper, a true black-grey dark mode, and one warm accent: madder red, used sparingly for the italic name, the current-nav underline, link hovers and "PLACEHOLDER" labels. Personality comes from the type (Fraunces display serif against Geist and Geist Mono), the hand-drawn logo that draws itself in, and one quiet kolam halo behind the avatar. Everything else is hairlines, columns and whitespace, like a well-set index in a book. It isn't an antfu clone: there are no plum branches, no card grid and no circular reveal.

## 2. Palette (checked with WCAG relative luminance)

\`\`\`css
:root{ /* light: ink on paper */
  --bg:#F5F4F0; --surface:#FBFAF7; --hover:#EDECE7;
  --text:#161615; --muted:#5B5A55; --faint:#8E8C85; /* faint = non-text only */
  --line:#E3E1DB; --line-strong:#CDCAC2;
  --accent:#B4391C; --accent-hover:#8F2C14;
  --mark:#161615; --chip:#E9E7E1; --chip-text:#3A3935; --focus:#161615;
  --art-line:rgba(22,22,21,.16); --art-dot:rgba(180,57,28,.5); --plate:#FBFAF7;
}
html.dark{ /* true dark, no blue cast */
  --bg:#0E0E0E; --surface:#161616; --hover:#1C1C1B;
  --text:#EDEDEA; --muted:#A3A29C; --faint:#64635E;
  --line:#242423; --line-strong:#363634;
  --accent:#EE7F5B; --accent-hover:#F6A285;
  --mark:#EDEDEA; --chip:#222221; --chip-text:#D6D5CF; --focus:#EDEDEA;
  --art-line:rgba(237,237,234,.13); --art-dot:rgba(238,127,91,.45); --plate:#D9D7D0;
}
\`\`\`

| Pair | Light | Dark |
|---|---|---|
| text / bg | 16.45 | 16.46 |
| text / surface | 17.35 | 15.43 |
| text / hover row | 15.31 | 14.54 |
| muted / bg | 6.28 | 7.54 |
| muted / surface | 6.62 | 7.07 |
| muted / hover row | 5.84 | 6.66 |
| accent / bg | 5.39 | 7.19 |
| accent / surface | 5.68 | 6.74 |
| accent / hover row | 5.01 | 6.35 |
| chip-text / chip | 9.35 | 10.83 |
| white on accent (light) / bg on accent (dark), primary-button hover | 5.93 | 7.19 |
| faint / bg, **non-text only** (arrows, the "—" glyph, dots) | 3.06 | 3.21 |

- **Why madder stays:** on neutral it reads as ink-stamp red rather than "AI brand". It's warm and distinct from the logo, and it passes AA on every surface in both modes. I considered a deeper ochre (#8A5A00), but it looked muddy on paper in dark mode. Madder is the only hue on the site.
- **Rules:**
  - Never set text in \`--faint\`.
  - The accent is never a fill larger than a button.
  - No gradients, glows or coloured shadows. The only shadow is the hover preview's soft neutral drop.
  - App icons appear as images only (the Intermission icon stays indigo because it is the app's real icon). The page chrome stays neutral.

## 3. Type (unchanged from v1)

Fonts are Fraunces (display, with italic for one accent phrase per page), Geist (body and UI) and Geist Mono (meta, columns and labels). All are OFL, self-hosted latin woff2 files in \`prototype/fonts/\`.

| Font | Fallback stack |
|---|---|
| Fraunces | \`ui-serif, Georgia, "Times New Roman", serif\` |
| Geist | \`ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif\` |
| Geist Mono | \`ui-monospace, "SF Mono", Menlo, Consolas, monospace\` |

| Token | px / rem | Line height | Font |
|---|---|---|---|
| \`--fs-display\` | 40 → 64 (2.5 → 4rem, clamp) | 1.04 | Fraunces 400, -0.025em |
| \`--fs-h1\` | 36 → 52 | 1.06 | Fraunces 400, -0.02em |
| \`--fs-h2\` | 22 → 28 | 1.2 | Fraunces 400 |
| \`--fs-h3\` / row name | 16 / 15 | 1.35 | Geist 600 |
| \`--fs-lede\` | 19 (1.1875rem) | 1.55 | Geist 400 |
| \`--fs-body\` | 17 (1.0625rem) | 1.7 | Geist 400 |
| \`--fs-sm\` | 15 | 1.5 | Geist 400 |
| \`--fs-meta\` | 13 | 1.4 | Geist Mono 500, +0.04em |
| column meta | 12.5 | 1.3 | Geist Mono 400 |
| column heads, org tag | 11 / 10.5 | 1 | Geist Mono 500, uppercase, +0.07em |

## 4. Spacing & grid

- **Spacing scale:** 4px base. \`--s1\` 4 · \`--s2\` 8 · \`--s3\` 12 · \`--s4\` 16 · \`--s5\` 24 · \`--s6\` 32 · \`--s7\` 48 · \`--s8\` 64 · \`--s9\` 96.
- **Container:** 1120px, with side padding of \`clamp(20px,4vw,48px)\`. Prose is 680px.
- **Radii:** 6, 10 and 14. These are smaller and quieter than v1.
- **Project list columns (desktop):** \`20px | name minmax(200px,300px) | description 1fr | year 44px | role 84px | stack 150px | arrow 16px\`, with a 16px column gap.
  - At 721–1080px the Role column is hidden.
  - At ≤720px the row stacks (see §6).

## 5. What I kept, cut or changed

| Item | Decision | Why |
|---|---|---|
| Card grids (Projects, Home, Apps) | **Cut** | Shashank rejected the card look. Replaced by the dense list (§6) |
| Indigo / purple (logo ink #2A2A4D, dark bg #12121F, Intermission gradient) | **Cut** | "Purple slop". The logo is now ink #161615 / #EDEDEA and the dark bg is #0E0E0E |
| Intermission gradient hero, dot-lattice overlay, tilted phone | **Cut** | Gradient = AI-startup look. The page is now neutral and the app icon appears as an image only |
| Kolam background on every page (fixed, full-viewport) | **Cut → Home hero only** | Too busy behind dense lists. It is now a hairline (1px, 13–16% alpha) halo behind the avatar arch, masked to an ellipse (380×320 desktop, 240×200 mobile). Density is 22% of the lattice, the pitch is 28px, and 20% of tiles are dot-only. It still grows for about 1.5s and then stops. Script: 1.8 KB min |
| Kolam in the OG image | **Kept, toned down** | Same hairline halo on the right side |
| Logo mark + draw-in + hover | **Kept** | It is his identity and it works in pure ink. Only the colour changed |
| Diamond "lattice" theme reveal | **Kept** | Neutral, quick (560ms) and personal. Reduced motion means an instant swap |
| Avatar arch plate | **Kept, restyled** | 1px \`--line-strong\` border instead of the double ring, plus \`filter: grayscale(1)\` so it is pure ink |
| Fonts | **Kept** | The serif provides the personality the neutral palette needs |

## 6. Projects index: a dense typographic list (\`projects.html\`)

- **Page header:**
  - Meta line "22 projects · 6 categories".
  - h1 "Projects".
  - Lede: "… Work done at OneOrigin is tagged."
  - A jump row of mono category links, each with a count.
- **Sticky column header:** PROJECT · WHAT IT IS · YEAR · ROLE · STACK. It's \`aria-hidden\`, because each row's text reads in order.
- **Category header:**
  - Fraunces 22px title + mono count ("05").
  - The blurb sits right-aligned in muted 13px.
  - A hairline sits above the first row.
- **Row (\`a.prow\`):**
  - Min-height 44px, 9px vertical padding, 1px \`--line\` under each row.
  - Icon: 20px glyph in \`--muted\`, or the real app icon at 20px with a 5px radius.
  - **Name:** Geist 15/600. It wraps rather than truncating, so long ASU names take 2 lines. An optional **org tag** (\`ONEORIGIN\`, 10.5px mono, 1px border, 4px radius) follows the name.
  - **Description:** the first sentence of \`description\`, on one line with ellipsis. The full text is on the product page.
  - **Year, role, stack:** 12.5px mono, muted.
  - Arrow: ↗ in \`--faint\`.
- **Row states:**
  - Hover or focus-visible: \`--hover\` row background, the name gets a 1.5px madder underline, and the arrow turns madder.
  - Focus: 2px inset outline.
- **Meta values:**
  - Year is the first-commit year of the public repo.
  - Role is "Author" for his own repos, and "Architect" for Sia, AIRR and HR Assist (from about.md).
  - For the ASU platforms the role is "Developer", from the category blurb "web platforms I built".
  - Stack is \`lang\` plus the technologies named in the description. The list shows the first 2 and the product page shows them all.
  - Anything not in the data shows a faint "—", explained in a footnote legend.
- **Hover preview (\`preview.js\`, 1.2 KB min):**
  - A 340px, 16:10 panel with a 1px border and a 10px radius.
  - **Mouse:** it follows the cursor (offset 28px to the right, vertically centred, clamped to the viewport) with a 0.22 lerp. The rAF loop runs only while it's catching up.
  - **Keyboard:** on focus it pins beside the focused row, at 55% of the row width.
  - It hides on scroll and on pointerleave or blur.
  - **Content:**
    - A real screenshot when one exists. Today that's the 3 live ASU sites, captured Dec 8, 2026.
    - Otherwise a neutral placeholder on a dot grid: icon, Fraunces name, and a tag reading "Screenshot pending" or, for OneOrigin work, "Internal work · diagram pending".
  - **Touch:** \`(hover: none)\` hides the panel and skips the script, so rows are plain links.
  - **Reduced motion:** no lerp and no scale; the panel jumps into place.
- **Mobile (≤720px):**
  - The column header is hidden.
  - Each row is a grid: icon | name + tag | arrow on line 1, then the description clamped to 2 lines, then meta wrapping inline (\`2026  Author  SwiftUI\`).
- **Home "Selected work":** the same component, with the 5 \`featured\` projects.

## 7. Product page template (\`/projects/<slug>\`, \`project-*.html\`)

1. **Crumbs:** Projects / Category.
2. **Hero:** two columns.
   - **Left:**
     - A 44px icon tile (1px border, surface).
     - Fraunces h1.
     - The one-liner (first sentence).
     - **Link buttons, shown only when the link exists:**
       - "View repo" (GitHub, primary).
       - "Live site", "On npm", or "App page" (Intermission links to /apps/intermission).
       - "Company site" (Sia only).
       - An App Store button appears only once a URL exists.
   - **Right:** a facts list with mono labels: Role · Timeframe · Type (Personal / Company work · OneOrigin) · Status · Category. Missing values show a mono "placeholder".
3. **Hero visual:** a 16:6.5 frame.
   - Shows the real screenshot when one exists.
   - For company work it shows a diagram (diagram-first).
   - Otherwise a dot-grid placeholder slot.
4. **Body:**
   - A sticky 180px TOC on the left (mono links, current item marked with a 2px madder rule). It's hidden on mobile.
   - Content on the right is 680px wide. Sections are numbered in madder mono:
     - **01 Problem**
     - **02 What I built** (real description)
     - **03 How**
     - **04 Outcome**
     - **05 Stack & architecture** (stack list as hairline mono tags, plus a 16:6 diagram slot)
     - **06 Gallery** (one wide 16:7 frame plus two 16:9 frames; 1 column on mobile)
   - Missing content uses the **placeholder block**: a dashed \`--line-strong\` box with a madder "PLACEHOLDER" label and a one-line prompt for what belongs there.
   - **Outcome is never filled without verified data.**
5. **Previous / next:** a two-column strip with hairlines, mono "Previous" / "Next" labels and Fraunces project names. It follows list order and wraps around. On mobile the two links stack.

**Company / internal state** (Sia, AIRR, HR Assist, Student Management System; ASU sites that have a live URL show "Live site" instead):
- An \`.internal\` note replaces the missing buttons: a shield icon, the line "**Internal / company work, no public link**", and "Built at OneOrigin. Code and product screens are private, so this page leads with diagrams instead of screenshots." Styling: 1px \`--line-strong\` border, surface background, 10px radius. It's calm and doesn't read as an error.
- **Diagram-first gallery:** the hero and the gallery use diagram slots ("Diagram 1: system overview", "Diagram 2: data / agent flow", "Diagram 3: evaluation or guardrails").
- **AIRR example:** the hero shows a neutral SVG flow drawn **only from its one-line summary**: Transcript documents → Parse agent → Match credits agent → Validate agent → Validated transfer. Agent boxes have a madder outline and the other boxes an ink outline; the type is mono. It's captioned "Drawn from the one-line summary; owner to confirm or replace."
- **Diagram style:** 1.2px strokes, 8px radius, \`--text\` / \`--accent\` / \`--muted\`, Geist Mono 13 / 10.5, and an inline \`<svg role="img" aria-label>\` that describes the flow.

## 8. Logo

Files (\`brand/\`):
- \`mark.svg\`, \`mark-stroke.svg\`, \`mark-negative.svg\`, \`mark-animated.svg\`
- \`favicon.svg\`: #161615, or #EDEDEA under the dark colour scheme.
- \`favicon-32.png\`, \`apple-touch-icon-180.png\`: ink tile with a paper mark.
- \`og-1200x630.png\`
- \`mark-light.png\`, \`mark-dark.png\`
- \`frames/\` and \`demo.html\`

The geometry is unchanged from v1: his three paths, cleaned up and in currentColor.

- **Draw-in:** a mask of 4 centre-line strokes animated with \`stroke-dashoffset\` from 1 to 0 (\`pathLength=1\`).
  - Timing: shield 0–900ms, flick 550–1000ms, hook 700–1400ms, leaf 1100–1500ms, then the full mark fades in over 1450–1650ms.
  - Easing: \`cubic-bezier(.65,0,.35,1)\`.
- **Hover:** the inner hook rotates -6° and scales to 1.03 (350ms, slight overshoot).
- **Colour:** \`color: var(--mark)\`.
- **Reduced motion:** static.
- **Placement:**
  - Header: 26px. It draws in on every page except Home.
  - Home hero: 44px, and it draws in.
  - Footer: 22px, static.
  - Favicons and OG image.
- Each inline instance needs a unique mask id.

## 9. Theme reveal

A View Transition with a diamond \`clip-path\` that opens from the toggle centre. The radius is the L1 distance to the farthest corner. 560ms \`cubic-bezier(.65,0,.35,1)\`.
- **Fallback:** without View Transitions support, or under reduced motion, the swap is instant.
- **Persistence:** \`localStorage.theme\`, otherwise \`prefers-color-scheme\`. The init script is inlined in \`<head>\`.

## 10. Other pages

- **Home:**
  - Hero: mark, meta "Phoenix area, Arizona", display "Hi, I'm *Shashank.*", lede, copy from about.md.
  - The "Currently" block: a hairline above it, then mono madder tags "Now" and "Building".
  - Buttons: See projects (primary), Resume, GitHub.
  - Avatar arch on the right with the kolam halo.
  - Then the Selected work list.
  - Mobile: the arch is 150px and comes first; the halo moves to the top-left.
- **About:**
  - Prose at 680px.
  - A right rail with the arch at 220px and facts (Based in · Now · Before · Languages).
  - Placeholder for his personal story.
- **Resume:**
  - Two columns: Experience (8/12) and Skills / Education / Certifications (4/12).
  - Each role row has a 120px mono date column.
  - OneOrigin roles are grouped with a 1px vertical thread.
  - The PDF button is a dashed placeholder until \`RESUME_PDF_URL\` exists.
  - Print styles.
- **Apps / Intermission (\`apps-intermission.html\`):**
  - Neutral hero: 96px app icon image, display h1, lede, a facts list (Status · Requires).
  - Buttons: an App Store placeholder (dashed, \`aria-disabled\`), Project page, Support.
  - A phone-shaped placeholder frame.
  - Then Features and Help/Privacy as list rows. The privacy row carries a "Draft" tag.
  - Support and privacy subpages use the product-page body layout (TOC + 680px prose + placeholder blocks).

## 11. Components (sizes and tokens)

- **Header:**
  - 1px bottom hairline.
  - Brand link (44px tall): 26px mark + mono 13 wordmark.
  - Nav links: Geist 15/500 in \`--muted\`, 44px tall. The current page is \`--text\` with a 2px madder underline (offset 8px).
  - Then a GitHub icon button and the theme toggle (44×44).
- **Theme toggle:** 44×44, 18px sun/moon icon, \`aria-pressed\`, plus an \`aria-label\` that switches.
- **Currently line:** grid \`84px | 1fr\`, mono 12 madder tags, 15/1.5 text, hairline above.
- **Project row, category header and preview:** see §6.
- **Buttons:**
  - 44px tall, 6px radius, 1px \`--line-strong\` border, transparent background. Hover: border \`--text\`.
  - Primary: \`--text\` background, \`--bg\` text. Hover: madder.
  - Placeholder: dashed border, muted text, \`aria-disabled\`.
- **Org tag:** mono 10.5, uppercase, 1px border, 3/5px padding, 4px radius.
- **Facts list:** a \`dl\` grid (\`auto | 1fr\`), mono 11 uppercase labels, 15px values, hairline above.
- **Internal note:** see §7.
- **Placeholder block:** dashed 1px \`--line-strong\`, 10px radius, mono 13 muted, madder "PLACEHOLDER".
- **Image/diagram frame:** 1px \`--line-strong\`, 14px radius, surface. The empty-slot background is a 1px dot grid at 18px.
- **App card (/apps):** a list row with a 40px app icon, name, one-liner and status tag. No cards.
- **Resume sections:** see §10.
- **Footer:** hairline, 22px mark, the © line, and GitHub / LinkedIn / Email links at 44px.

## 12. Accessibility

- **Contrast:** every text pair is ≥ 4.5:1 (table §2). \`--faint\` is used only for decoration.
- **Focus:** a visible 2px focus ring everywhere; rows use an inset ring.
- **Targets:** 44px on mobile for the nav, toggle, rows, buttons and footer links.
- **Keyboard preview:** keyboard users get the preview on focus, and it is \`aria-hidden\` because it duplicates the row link.
- **Wrapping:** names wrap instead of truncating. A truncated description is only a preview; the full text is on the product page.
- **Semantics:** a skip link, landmarks, one h1 per page, sections labelled by their headings, and \`aria-hidden\` on the column header and decorative art. Diagrams carry an \`aria-label\` that describes the flow.
- **Reduced motion:** static mark, static kolam frame, instant theme swap, preview without easing, and 0s transitions.

## 13. Content gaps (shown as placeholders; never invented)

1. **All 22 products:** the Problem, How and Outcome sections, galleries and architecture diagrams are pending Platform Engineer's per-project content.
2. **Year missing:** for Sia, AIRR, HR Assist, GraphPulse, Email Tracking, bootcn-vue, and the 4 ASU projects. **Timeframes for company work** are needed too.
3. **Role unknown:** for GraphPulse and Email Tracking System. Their context (personal or OneOrigin) is also unknown.
4. **Stack unknown:** for the ASU + Starbucks and ASU + Uber sites.
5. **Screenshots:** none exist except the live ASU sites. Those were captured Dec 8, 2026 and show the sites as they are today, which may differ from his contribution. Confirm before publishing.
6. **AIRR flow diagram:** it is derived from the one-line summary and needs owner confirmation.
7. **Carried over from v1:**
   - Resume PDF.
   - Intermission: App Store URL, screenshots, pricing, FAQ answers, and the privacy TODOs (keep it Draft).
   - About: personal story.
   - Anton Intelligence: achievement bullets.
   - The unverified OneOrigin metrics and certifications (the Red Hat "Jan 2010" date predates his MCA).

## 14. Builder handoff checklist

- [ ] Tokens from \`prototype/site.css\` (§2, §4) go into \`global.css\`. Delete the v1 indigo tokens and \`bg.js\`.
- [ ] Extend \`Project\` in \`src/data/projects.ts\` with \`slug\`, \`year?\`, \`role?\`, \`stack?: string[]\`, \`org?\`, \`screenshot?\`, \`diagram?\`, \`problem?\`, \`how?\`, \`outcome?\`, \`gallery?\`. Missing fields render the placeholder component.
- [ ] Components:
  - [ ] \`ProjectList.astro\` and \`ProjectRow.astro\`: the preview \`<template>\` goes inside the row, with \`preview.js\` deferred.
  - [ ] \`ProductPage.astro\`, built with \`getStaticPaths\` over PROJECTS.
  - [ ] \`InternalNote.astro\`, \`Placeholder.astro\`, \`Facts.astro\`, \`Diagram\` slot, \`PrevNext.astro\`.
  - [ ] \`Mark.astro\` (unique mask id).
- [ ] Kolam: the canvas goes inside the Home hero only (\`kolam.js\`, 1.8 KB min). Reveal: \`theme.js\` (1.2 KB).
- [ ] Brand: replace the favicons and \`og.png\` with the v2 files in \`brand/\`.
- [ ] Remove the gradient from the Intermission pages. The app icon is used as an image only.
- [ ] Verify:
  - [ ] Keyboard pass, including the preview on focus.
  - [ ] Touch: no preview.
  - [ ] Reduced motion.
  - [ ] axe: 0 violations.
  - [ ] Lighthouse mobile ≥ 98 / 100.
  - [ ] Compare against \`mockups/\` at 390 and 1440 in both themes.
- [ ] JS budget: ≤ 4.5 KB min total, no frameworks.
