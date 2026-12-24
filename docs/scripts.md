# Scripts & Operations

All scripts are Bun scripts in `scripts/` and are also exposed as
`package.json` commands.

| Command | Script | Purpose |
|---|---|---|
| `bun test` / `bun run test` | — | Run unit + asset tests |
| `bun run dev` | — | Local dev server |
| `bun run build` | — | Test, then static export to `out/` |
| `bun run lint` | — | ESLint |
| `bun run images:convert` | `convert-images.mjs` | Convert `public/` rasters to WebP (see `docs/images.md`) |
| `bun run images:thumbnails` | `generate-thumbnails.mjs` | Placeholder cards for missing event/blog thumbnails |
| `bun run images:og` | `generate-og-image.mjs` | Regenerate `public/og-image.png` |
| `bun run cert:generate` | `generate-certificates.mjs` | Append batch CSV rows to certificate data |
| `bun run cert:export-images` | `export-certificate-images.mjs` | Render certificate PNGs + mail CSV |
| `bun run cert:bbox` | `bbox_tool.py` | Measure template field boxes; auto-sets up `.venv` + requirements if missing |
| `bun run py:setup` | — | Create `.venv` and install `requirements.txt` |
| `bun run indexnow` | `indexnow.mjs` | Submit URLs to IndexNow |

## IndexNow

```bash
bun run indexnow                     # all URLs from production sitemap.xml
bun run indexnow https://ieeecs.pcampus.edu.np/blogs/some-post
```

The key is read from the first `*.txt` file in `public/` (must look like a
32+ char hex/UUID key). The script checks the key file is live on production,
verifies every URL returns HTTP 200, then POSTs to `api.indexnow.org`. Up to
10,000 URLs per run.

## Deployment

`next.config.ts` produces a static export (`out/`), deployed via
`wrangler.toml` assets. `bun run build` fails if tests fail, so WebP/member-data
regressions block deploys.
