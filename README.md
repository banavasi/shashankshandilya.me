# shashankshandilya.me

Personal website of Shashank Shandilya, software engineer based in the
Phoenix area, Arizona, USA. Live at https://shashankshandilya.me

## Stack

- Astro (static output, no SSR adapter, no server runtime)
- TypeScript, plain CSS only (global.css plus component-scoped styles)
- No JavaScript frameworks, no client scripts, no analytics, no tracking
- Content collections with Markdown, rendered with Astro's `render()` helper
- Hosting: Cloudflare Pages (static files from `dist/`)
- Node pinned to 22.23.4 in `.nvmrc`

## Local development

Run these commands from the repository root:

```sh
npm ci          # install dependencies exactly from package-lock.json
npm run dev     # local dev server
npm run build   # type-check safe static build into dist/
npm run check   # npx astro check (type and template check)
npm run preview # preview the production build in dist/
```

`npm run build` must pass, and `npm run check` must report no errors.
The build produces `dist/sitemap-index.xml` (from the sitemap integration
configured in `astro.config.mjs`) and `dist/404.html` (from
`src/pages/404.astro`).

## Where content lives

| Location | What it holds |
| --- | --- |
| `src/content/apps/` | One Markdown file per app or project, with frontmatter for title, tagline, description, status, repo URL, page path, order, color and tags. Schema is in `src/content.config.ts` (`apps` collection). |
| `src/content/experience/` | Job history entries for the resume page (`experience` collection). |
| `src/content/pages/` | Long-form page copy, for example about, skills and education (`pages` collection). |
| `src/data/site.ts` | Site-wide values: name, URL, tagline, GitHub URL, location and navigation. Edit names, links and navigation here. |
| `src/pages/` | Route templates (`.astro` files). These read the collections above; you rarely need to edit them for copy changes. |
| `src/layouts/`, `src/components/` | Shared layout and reusable components. |
| `src/styles/global.css` | Global plain-CSS design tokens and base styles. |
| `public/` | Static files copied verbatim to `dist/`, including `favicon.svg`, `og.png`, `_headers`, `_redirects` and `robots.txt`. |

To edit ordinary copy, change the Markdown file under `src/content/` and
rebuild. To change site-wide facts such as the GitHub URL or navigation,
edit `src/data/site.ts`.

## How to add an app

1. Add a Markdown file in `src/content/apps/`, for example
   `src/content/apps/my-app.md`, with frontmatter that matches the `apps`
   schema in `src/content.config.ts`: `title`, `tagline`, `description`,
   `status` (`live`, `in-progress`, `coming-soon` or `private`),
   `repoUrl` (optional), `pagePath` (optional), `order`, `color`
   (`yellow`, `pink`, `blue`, `green` or `orange`), and `tags`.
   The app then appears automatically on the apps index page.
2. If the app needs its own detail page, create it under `src/pages/apps/`,
   for example `src/pages/apps/my-app/index.astro`, and set `pagePath`
   in the frontmatter to the matching URL, for example `/apps/my-app/`.
   Intermission is the worked example: `src/content/apps/intermission.md`
   plus `src/pages/apps/intermission/index.astro`, with privacy and
   support pages beside it.
3. Do not invent facts. For unknown details write a placeholder that
   starts with `TODO:` in the Markdown, as below.

## Finding placeholders

Unfinished content is marked with `TODO:` so no gap ships as fake copy.
List every placeholder before publishing:

```sh
grep -rn TODO src public
```

Placeholders also render with a dashed-border style on the site so they
are visible in the browser, not just in the source.

## Deploy on Cloudflare Pages

The owner connects this GitHub repository in the Cloudflare dashboard.
There is no deploy workflow, no GitHub Pages, and no wrangler config in
this repo. Cloudflare Pages runs the build itself. There is no GitHub
Actions workflow in this repo; an optional build-only CI example
(`npm ci`, `astro check`, `npm run build`, no deploy, no secrets) is kept
at `docs/ci.yml.example` and can be copied to `.github/workflows/ci.yml`
later by someone whose GitHub token has the workflow scope.

Use these exact settings in Cloudflare Pages:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | (leave empty) |
| Production branch | `main` |
| Environment variable | `NODE_VERSION` = `22.23.4` (same as `.nvmrc`) |

Then add the custom domains `shashankshandilya.me` and `www` under
Cloudflare Pages, Custom domains, for this project.

Security and cache headers come from `public/_headers`, which Cloudflare
Pages applies automatically from the output directory. Convenience
redirects come from `public/_redirects` in the same way. Crawler rules
live in `public/robots.txt` and point to
`https://shashankshandilya.me/sitemap-index.xml`.
