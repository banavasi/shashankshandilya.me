# shashankshandilya.me

Personal website of Shashank Shandilya, software engineer based in the
Phoenix area, Arizona, USA. Live at https://shashankshandilya.me

## Stack

- Astro, static output only (no SSR adapter, no server runtime)
- TypeScript and plain CSS (src/styles/global.css plus component-scoped
  styles). No Tailwind, no UI framework, no npm UI dependencies.
- Tiny hand-written plain JavaScript in public/js/: theme.js for the
  theme toggle and bg.js for the faint animated background. No other
  JavaScript, no framework, no analytics, no tracking.
- Content: Astro content collection for the About page, and typed
  TypeScript data modules under src/data/ for structured lists.
- Hosting: Cloudflare Pages, serving the static output in dist/.

## Design notes

Quiet, typographic and mostly monochrome, with generous whitespace, a
narrow reading column and one restrained teal accent used for links,
focus rings and the active navigation item.

- Light and dark theme. The default follows prefers-color-scheme with
  pure CSS. The nav toggle (sun and moon SVG, aria-label "Toggle color
  theme") stores the choice in localStorage and sets a data-theme
  attribute on the html element. public/js/theme.js is loaded as a
  small blocking external script in the head so there is no flash of
  the wrong theme.
- System font stacks only: a serif stack for headings, system-ui for
  body text and ui-monospace for labels and dates. No web fonts.
- Smooth page transitions use the CSS cross-document View Transitions
  API (@view-transition in global.css), with short fade and slide rules
  that are disabled under prefers-reduced-motion.
- The background is a very low-contrast drifting dot grid drawn by
  public/js/bg.js on one fixed canvas behind the content. It reads its
  color from a CSS custom property, caps devicePixelRatio at 1.5,
  targets about 30 fps, pauses when the tab is hidden, draws one
  static frame when reduced motion is requested, and the page stays
  fully readable if the file fails to load.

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

- src/data/projects.ts: the complete project list shown on Home and
  Projects, grouped by the categories in the same file. To add a
  project, add one entry to PROJECTS with a name, description,
  category, icon key, and only the optional fields that apply (href
  and linkLabel for a public link, lang for the main technology,
  status, featured). Add the icon key to src/data/icons.ts first if it
  is new. Only link to public URLs; see the rule below.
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
that are public and listed in src/data/projects.ts.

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

public/_headers sets a strict Content-Security-Policy, including
script-src 'self' and style-src 'self'. That is why the site has no
inline script bodies, no inline style blocks in the built HTML and no
style attributes: Astro is configured with inlineStylesheets 'never',
and the only JavaScript is the small plain files in public/js/,
loaded with a src attribute, which the policy allows. Keep those
files small and framework-free.

Security and cache headers come from public/_headers, which
Cloudflare Pages applies automatically from the output directory.
Redirects come from public/_redirects in the same way, and
public/robots.txt points crawlers to
https://shashankshandilya.me/sitemap-index.xml.
