# Images Guide

All raster images served from `public/` must be **WebP** (except `favicon/`,
`og-image.png`, and certificate assets). `scripts/images.test.ts` enforces this;
`bun run build` runs the tests first.

## Convert / resize

```bash
bun run images:convert
```

Walks `public/`, converts `png`/`jpg`/`jpeg` to a `.webp` sibling, then deletes
the original. Sizing/quality by path prefix:

| Path prefix | Max dimension | WebP quality |
|---|---|---|
| `people/` | 600px | 85 |
| `events/`, `gallery/` | 1600px | 75 |
| `blogs/` | 1200px | 80 |
| anything else | 1920px | 75 |

Never touched: `favicon/`, `*.svg`, `og-image.png`, and anything with `cert` in
its path (certificates stay high-res PNG for print/download).

To re-tune after changing rules: delete the generated `.webp`s, restore the
originals from git, re-run.

## Social preview

`public/og-image.png` is a committed 1200×630 PNG used as the default
`og:image`/`twitter:image`. Regenerate from `logo-orange.svg` with:

```bash
bun run images:og
```

Event and blog detail pages override it with their thumbnail.

## Placeholder thumbnails

```bash
bun run images:thumbnails
```

Scans every event and blog post for its `thumbnail` path; if the file is
missing from `public/`, generates a branded title-card WebP there (title text
rendered in JetBrains Mono from the committed `public/fonts/JetBrainsMono.ttf`).
Safe to re-run any time: it only fills gaps, and stops generating for an item
once its real image exists.
