// Build-output tests for danroy.uk.
//
// The site is a static Astro build with no runtime JS to unit-test, so instead
// we assert invariants over the generated `dist/` tree. CI runs `npm run build`
// before `npm test`, so `dist/` is present. Run locally the same way:
//
//   npm run build && npm test
//
// Each `describe` block is a "feature" — the CI report (scripts/junit-to-summary.js)
// groups one row per feature, so keep them coherent and well-named.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const read = (rel) => readFileSync(join(DIST, rel), 'utf8');

// Fail fast with an actionable message if the build hasn't run yet, rather than
// letting every assertion throw an opaque ENOENT.
beforeAll(() => {
  if (!existsSync(join(DIST, 'index.html'))) {
    throw new Error('dist/index.html not found — run `npm run build` before `npm test`.');
  }
});

describe('Homepage', () => {
  let html;
  beforeAll(() => { html = read('index.html'); });

  test('has the page title', () => {
    expect(html).toMatch(/<title>Dan Roy<\/title>/);
  });

  test('has a meta description', () => {
    expect(html).toMatch(/<meta name="description" content="[^"]+"/);
  });

  test('has a canonical URL on the production domain', () => {
    expect(html).toContain('<link rel="canonical" href="https://danroy.uk/"');
  });

  test('introduces Dan and links to Fivium', () => {
    expect(html).toContain('Dan Roy');
    expect(html).toContain('https://www.fivium.co.uk/');
  });

  test('exposes the contact email', () => {
    expect(html).toContain('hello@danroy.uk');
  });

  test('mentions coaching/mentoring and the Mental Health First Aider qualification', () => {
    expect(html).toMatch(/coach|mentor/i);
    expect(html).toContain('Mental Health First Aider');
  });
});

describe('SEO & sharing', () => {
  let html;
  beforeAll(() => { html = read('index.html'); });

  test('has Open Graph title, image and url', () => {
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('content="https://danroy.uk/og.png"');
  });

  test('has a Twitter summary_large_image card', () => {
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
  });

  test('generates a sitemap referencing the site', () => {
    expect(existsSync(join(DIST, 'sitemap-index.xml'))).toBe(true);
    expect(read('sitemap-index.xml')).toContain('https://danroy.uk/');
  });

  test('robots.txt points at the sitemap', () => {
    expect(read('robots.txt')).toContain('Sitemap: https://danroy.uk/sitemap-index.xml');
  });
});

describe('Chillies page', () => {
  test('is built and renders its heading', () => {
    expect(existsSync(join(DIST, 'chillies/index.html'))).toBe(true);
    expect(read('chillies/index.html')).toContain('Big Chillies');
  });
});

describe('Static assets', () => {
  test.each(['favicon.svg', 'og.png', 'chillies.jpg', 'robots.txt'])(
    '%s ships in dist',
    (asset) => {
      expect(existsSync(join(DIST, asset))).toBe(true);
    },
  );

  test('the profile photo is emitted as an optimised image', () => {
    const html = read('index.html');
    // astro:assets rewrites the <img> to a hashed, optimised asset under /_astro.
    expect(html).toMatch(/\/_astro\/me\.[\w-]+\.(webp|avif|png|jpg)/);
  });
});

describe('Cross-links', () => {
  test('the footer links to the sister site xdownload.info', () => {
    const html = read('index.html');
    expect(html).toContain('https://xdownload.info');
    expect(html).toContain('xDownload');
  });
});
