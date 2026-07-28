# danroy.uk

Personal website for [danroy.uk](https://danroy.uk), built with [Astro](https://astro.build/) and deployed to Cloudflare Pages. Sister repo to [xdownload](https://github.com/danielroy96/xdownload).

## Develop

```sh
npm install
npm run dev        # start local dev server at http://localhost:4321
```

## Build

```sh
npm run build      # output to ./dist
npm run preview    # preview the production build locally
npm run check      # type-check .astro files
```

## Test

The site is static, so the Jest suite asserts invariants over the **built
output** (`dist/`) — page metadata, Open Graph/Twitter cards, sitemap,
`robots.txt`, the chillies page, static assets, and the sister-site cross-link.

```sh
npm run build && npm test   # build first — the tests read dist/
npm run report              # render the per-feature report locally
```

CI (`.github/workflows/ci.yml`) runs type-check + build + tests on every push
and PR to `main`. **`main` is branch-protected**, requiring the **Build & Test**
check to pass before a PR can merge.

## Deploy

The site is a static build deployed to **Cloudflare Pages** (project `danroy-uk`).
Project name and output dir live in [`wrangler.jsonc`](./wrangler.jsonc).

- **Auto-deploy (opt-in):** merging to `main` runs the CI `deploy` job
  (Cloudflare Wrangler Action). Enable it by adding two repo secrets —
  `CLOUDFLARE_API_TOKEN` (with *Cloudflare Pages: Edit*) and
  `CLOUDFLARE_ACCOUNT_ID` — and setting the repo variable `DEPLOY_ENABLED=true`.
  Until then it's skipped.
- **Manual deploy** (uses your local `wrangler login`):

  ```sh
  npm run build
  npx wrangler pages deploy dist --project-name=danroy-uk --branch=main
  ```

## Structure

```
src/
  assets/        # images processed by Astro (optimised at build)
  components/    # reusable .astro components
  layouts/       # base HTML layout (head, meta, OG tags)
  pages/         # routes — index.astro, chillies.astro
  styles/        # global.css design tokens + base styles
public/          # served as-is — favicon, og image, robots.txt, static images
tests/           # Jest build-output checks (the merge gate)
scripts/         # junit-to-summary.cjs — renders the CI test report
```
