# Certificates Guide

Each certificate has a permanent URL
`/cert?templateId=<templateId>&email=<email>`. `/verify` looks certificates up
by email. Certificate data is static and git-committed.

Identity is `(templateId + normalized lowercase email)`. Re-running keeps the
same URL; the same person can hold multiple templates (participation,
achievement, etc.).

**Order of operations:** custom font (TTF + `@font-face`) → background art →
template JSON registered in `templates/index.ts` → CSV rows with that
`templateId` → `cert:generate` → `cert:export-images`. A CSV row fails if its
`templateId` isn't registered, and PNG export fails if the certificate wasn't
generated first.

## Issue a batch

1. Fill a CSV with these required columns (any order, extra columns are kept):

   ```csv
   name,email,eventSlug,templateId
   Jane Doe,jane@example.com,my-event,my-event-2026-participation
   ```

   | Column | Notes |
   |---|---|
   | `name` | Exactly as it should appear on the certificate |
   | `email` | Identity key, normalized lowercase in storage/URLs |
   | `eventSlug` | Event slug for metadata/linking |
   | `templateId` | Must match a registered template in `src/data/certificates/templates/` |

   CSV parsing is a deliberately naive comma split (`scripts/certificate-csv.mjs`)
   — avoid commas/quotes inside values.

2. Append to the typed data file:

   ```bash
   bun run cert:generate path/to/list.csv
   # or: bun run scripts/generate-certificates.mjs a.csv b.csv
   ```

   Updates `src/data/certificates/index.ts` (auto-generated header — commit it,
   don't hand-edit). Existing `(templateId, email)` pairs are kept; only new
   pairs are appended. Unknown template IDs fail immediately.

3. Render PNGs and get a mass-mail CSV (no browser/server needed):

   ```bash
   bun run cert:export-images path/to/list.csv [--out-dir=cert-exports] > mass-mail-with-images.csv
   ```

   Writes one PNG per row into `cert-exports/` (git-ignored, not deployed) and
   emits the input columns plus `certurl` (production certificate link) and
   `imagepath` (local PNG path) to stdout. Rows whose certificate isn't in the
   data file are skipped with a warning on stderr.

## Add a new template

A template is a fixed-`viewBox` SVG background plus per-field bounding boxes
and styling metadata.

1. Export the background art to
   `public/certificates/templates/<year>-<event>-<cert-type>.(svg|png)`.
2. Copy an existing template JSON (e.g.
   `src/data/certificates/templates/2026-linux101-achievement.json`) to
   `src/data/certificates/templates/<templateId>.json`. Set `templateId`,
   `displayName`, `viewBox`, `background`, and `fields` (see
   `src/data/certificates/types.ts` for `TextField` options: `x`, `y`, `width`,
   `height`, `fontSize`, `fontFamily`, `fill`, `textAnchor`, `overflow`
   [`shrink`, `wrap`, `fill`], `minFontSize`, `baselineY`).
3. Register it: add one line to `src/data/certificates/templates/index.ts`.

Templates are **locked once issued** — a new design gets a new `templateId` so
old certificates never change.

Bounding boxes can be measured with the Python helper (Tkinter GUI, opens on an
SVG background and prints `x,y,width,height`):

```bash
bun run cert:bbox
```

If `.venv` or its packages are missing, `cert:bbox` automatically runs
`bun run py:setup` (creates `.venv` and `pip install -r requirements.txt`).
It needs system `python` with venv support and Tk (`python3-tk` on Debian/Ubuntu).

## Add a custom font

**TTF only.** A template's `fontFamily` is rendered by two independent
renderers that don't share font loading, so both must know about a new font:

1. **Browser** — `src/components/CertificateSvg.tsx` (on-page view) and
   `DownloadButton.tsx` (client-side raster download).
2. **Batch export** — `scripts/export-certificate-images.mjs` uses
   `@napi-rs/canvas`, which only sees fonts registered via
   `GlobalFonts.registerFromPath()`.

Steps:

1. Drop the `.ttf` in `public/fonts/`, e.g. `public/fonts/GreatVibes.ttf`.
   The filename without extension is the family name everywhere.
2. Add a matching `@font-face` block in `src/app/globals.css` (there's a
   template comment showing the exact shape):

   ```css
   @font-face {
     font-family: "GreatVibes";
     src: url("/fonts/GreatVibes.ttf") format("truetype");
     font-display: swap;
   }
   ```

3. Nothing to change in the batch script — it auto-registers every `.ttf` in
   `public/fonts/` under its filename.
4. In the template JSON, use the bare family name:

   ```json
   "fontFamily": "GreatVibes"
   ```

   Don't use CSS fallback lists here; the canvas font parser doesn't honor
   them the same way a browser does.

Non-TTF sources (OTF/WOFF2, Google Fonts downloads) aren't supported yet —
download a `.ttf` and follow the steps above.
