# CLAUDE.md

Guidance for working in the **danroy.uk** repo. Read this before making changes.

## What this is

The personal website at **https://danroy.uk** — a small, fast, static site. It's
the sister repo to [`xdownload`](https://github.com/danielroy96/xdownload) and
deliberately follows the same CI / config-as-code / branch-protection conventions.

Built with **Astro 5** (static output), self-hosted assets, zero client-side JS.
Deployed to **Cloudflare Pages** (project `danroy-uk`).

## Layout

- `src/pages/` — routes. `index.astro` is the whole homepage (hero, about,
  contact, footer); `chillies.astro` is a standalone easter-egg page.
- `src/layouts/Layout.astro` — the base HTML shell: `<head>`, meta/OG tags,
  favicon, theme-color.
- `src/components/SocialLinks.astro` — the GitHub/LinkedIn/Email pills (inline
  SVG icons, no icon-font/CDN).
- `src/styles/global.css` — design tokens (CSS custom properties), light/dark
  theming, base element styles.
- `src/assets/me.jpg` — profile photo, optimised at build time by `astro:assets`.
- `public/` — served as-is: `favicon.svg`, `og.png`, `chillies.jpg`,
  `robots.txt`.
- `wrangler.jsonc` — Cloudflare Pages config-as-code (project name +
  `pages_build_output_dir`).
- `tests/` — the Jest build-output suite. See Testing.
- `.github/workflows/ci.yml` — CI: type-check + build + tests on every push/PR,
  then deploy to Pages on push to `main`.
- `.claude/launch.json` — local dev server config (`npm run dev`, port 4321).

## Running & verifying locally

```sh
npm install
npm run dev        # http://localhost:4321
```

## Testing

The shipped site has no runtime JS to unit-test, so the suite (`tests/`) asserts
invariants over the **built output** in `dist/` — page title/meta, Open Graph +
Twitter cards, the generated sitemap, `robots.txt`, the chillies page, that
static assets ship, the optimised profile image, and the cross-link to the
sister site. Each `describe` block is a "feature" that becomes one row in the CI
report.

```sh
npm run build && npm test     # build first — the tests read dist/
npm run report                # render the same report locally (reads reports/junit.xml)
```

CI (`.github/workflows/ci.yml`) runs `npm run check` (type-check), `npm run
build`, then `npm test` on every push and PR. **`main` has branch protection
requiring the "Build & Test" check to pass**, so a PR won't merge until it's
green. Add/adjust tests when you change page content or config — match the
existing `describe`/scenario style.

## Deploying — IMPORTANT

- **Auto-deploy:** Cloudflare Pages' native **Git integration** builds and
  deploys on every push to `main` (same model as xdownload's Workers Builds):
  Cloudflare runs `npm run build` and publishes `dist/` (output dir is also
  declared in `wrangler.jsonc`). The GitHub Actions workflow does *not* deploy —
  it's validation-only.
- **Manual deploy** (fallback, uses your local `wrangler login`):
  ```sh
  npm run build
  npx wrangler pages deploy      # project name + output dir come from wrangler.jsonc
  ```
- Editing files changes nothing on the live site until a deploy runs.
- Verify live health: `curl -I https://danroy.uk/` → `HTTP/2 200`.

## Conventions & preferences

- **Match the existing comment style** — components and CSS explain *why*, not
  just *what*. Keep that density.
- **No client-side JS unless it earns its place.** The site is static and should
  stay that way; prefer Astro components and CSS.
- **No external CDNs at runtime** — self-host fonts/icons/images (privacy + speed).
  Icons are inline SVG; images go through `astro:assets`.
- **Theme-aware:** every colour comes from a CSS custom property in
  `global.css`, defined for both light and dark. Don't hardcode hex in
  components.
- Keep `wrangler.jsonc` the source of truth for the Pages project name / output
  dir — don't duplicate them as CLI flags.

## Sister site cross-link

The footer links to **xdownload.info**; xdownload's footer links back here. If
either domain changes, update both sides (and the `Cross-links` test here).
