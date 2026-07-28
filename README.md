# danroy.uk

Personal website for [danroy.uk](https://danroy.uk), built with [Astro](https://astro.build/) and deployed to Cloudflare Pages.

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

## Deploy

The site is a static build deployed to **Cloudflare Pages**.

```sh
npm run build
npx wrangler pages deploy dist --project-name=danroy-uk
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
```
