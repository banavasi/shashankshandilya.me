# shashankshandilya.me

Personal website of Shashank Shandilya, software engineer based in the
Phoenix area, Arizona, USA. Live at https://shashankshandilya.me

## Stack

- Astro, static output only (no SSR adapter, no server runtime)
- TypeScript and plain CSS (all of it in src/styles/global.css). No
  Tailwind, no UI framework, no npm UI dependencies.
- Tiny hand-written plain JavaScript in public/js/ (see the JS list
  under Design notes). No framework, no analytics, no tracking.
- Content: Astro content collection for the About page, and typed
  TypeScript data modules under src/data/ for structured lists.
- Hosting: Cloudflare Pages, serving the static output in dist/.

## Design notes

v3 "Night Sky": a full-page night sky (sparse twinkling stars, faint
fading constellation lines and an occasional meteor) sits behind
every page, and circuit-trace branches grow slowly in the side
margins. Warm paper in light mode and warm charcoal in dark mode,
with madder as the accent colour. Projects are a numbered ledger
with a circuit-node category bus; Apps are device frames (phone,
browser and terminal) standing on trace ledges.

- Fonts: JetBrains Mono (variable) for display, headings, UI and
  labels, and Geist for body text, both self-hosted from
  public/fonts/ and preloaded. CMU Serif is used on the resume sheet
  only. Nothing else is loaded.
- Theme: dark by default. The stored choice (localStorage key
  "theme", class .dark on the html element) is respected, and
  ?theme=light|dark overrides it; the OS colour scheme is not
  consulted. Pressing t toggles the theme, and g then h, p, a or r
  goes to home, projects, apps or resume. public/js/theme.js is a
  small blocking script in the head, so there is no flash of the
  wrong theme, and it keeps the theme-color meta in step.
- JavaScript files in public/js/, all loaded with a ?v= cache-bust:
  theme.js (theme boot, toggle and the t and g shortcuts), sky.js
  (the night-sky canvas), traces-grow.js (the margin circuit
  traces), mark.js (logo draw-in and replay), filter.js (the
  Projects category bus) and resume.js (the resume timeline and
  print buttons). Total stays under 40 KB as written.
- Motion respects prefers-reduced-motion: the sky draws one still
  frame, the traces draw one finished frame, and the caret, pulse,
  stamp, connector and theme swap become static or instant.
- Routes: /, /projects/ plus one product page per project at
  /projects/<slug>/ (generated from src/data/projects.json),
  /about/, /resume/, /apps/, /apps/intermission/ with its privacy and
  support subpages, and /404. The sitemap integration lists every
  route, including all product pages, with trailing slashes.

## Commands

Run these from the repository root:

```sh
npm ci          # install dependencies exactly from package-lock.json
npm run dev     # local dev server
npm run build   # static build into dist/
npm run check   # astro check (type and template check)
```

npm run build must pass and npm run check must report no errors. The
build produces dist/sitemap-index.xml (from the sitemap integration in
astro.config.mjs) and dist/404.html (from src/pages/404.astro).

## Where content lives

- src/data/projects.json: the staged project data (23 projects, in
  display order). src/data/projects.ts imports it and exports the
  typed Project list, CATEGORIES, PROJECTS (stable-sorted by category
  order), projectBySlug, projectsByCategory, neighbours, SELECTED,
  typeLabel, stackShort and iconFor. Content gaps in that data (empty
  problem, how, outcome, year, images and stack fields, and the
  company-work projects) are listed in docs/content-todo.md. To add a project, add one entry
  to the JSON; add any new icon key to src/data/icons.ts first. Only
  link to public URLs; see the rule below.
- src/data/experience.ts: work history for the Resume page.
- src/data/skills.ts: skill groups and spoken languages.
- src/data/education.ts: education and certifications.
- src/content/pages/about.md: the About page copy, rendered through
  the pages content collection defined in src/content.config.ts.
- src/data/site.ts: site-wide values such as the name, URL, tagline,
  GitHub and LinkedIn URLs, contact email, navigation and
  RESUME_PDF_URL. RESUME_PDF_URL stays empty until a current resume
  PDF exists; while it is empty the Resume page says a PDF version is
  coming soon and shows no download button.
- src/pages/: route templates (.astro files).
- src/layouts/ and src/components/: shared layout and components.
- src/styles/global.css: global design tokens and base styles.
- public/: static files copied verbatim to dist/, including
  favicon.svg, og.png, images/avatar.png, _headers, _redirects and
  robots.txt.

To edit ordinary copy, change the data module or Markdown file above
and rebuild. Unknown facts are marked in source with a TODO comment
and render nothing on the page, except the visible TODO notes on the
Intermission privacy and support pages, which are shown as a quiet
bordered note until the owner fills them in. Search for TODO in src/
to find every gap.

Rule: never link private repos. Only link to repositories and URLs
that are public and listed in src/data/projects.json.

## Deploy on Cloudflare Pages

Cloudflare Pages auto-deploys on push to main. There is no deploy
workflow and no wrangler config in this repo. docs/ci.yml.example is
only an example build check; it is not a .github workflow and does not
deploy anything.

Use these settings in Cloudflare Pages:

- Framework preset: Astro
- Build command: npm run build
- Build output directory: dist
- Root directory: leave empty
- Production branch: main
- Environment variable: NODE_VERSION set to the version in .nvmrc

## CSP note

public/_headers sets a strict Content-Security-Policy:
default-src 'self'; script-src 'self'; style-src 'self';
img-src 'self' data:; font-src 'self'; connect-src 'self';
object-src 'none'; base-uri 'self'; form-action 'self';
frame-ancestors 'none'. That is why the site has no inline script
bodies, no inline style blocks in the built HTML, no style
attributes and no external fonts, images, scripts or stylesheets:
Astro is configured with inlineStylesheets 'never', and the only
JavaScript is the small plain files in public/js/, loaded with
<script is:inline src="/js/NAME.js"></script>, which the policy
allows. Setting styles from JavaScript through CSSOM properties is
allowed; setAttribute('style', ...) is not. Keep those files small
and framework-free. public/_headers also sets cache rules for
/_astro/*, /fonts/*, /js/*, /images/* and /diagrams/*.

Security and cache headers come from public/_headers, which
Cloudflare Pages applies automatically from the output directory.
Redirects come from public/_redirects in the same way, and
public/robots.txt points crawlers to
https://shashankshandilya.me/sitemap-index.xml.
