# IEEE Computer Society Pulchowk SBC Website

Official website of the IEEE Computer Society Student Branch Chapter Pulchowk at IOE Pulchowk Campus.

Built with **Next.js** (App Router, static export) and **Tailwind CSS**, using **Bun**.

## 🚀 Quick start

```bash
bun install
bun dev          # http://localhost:3000
```

Build for production (runs tests first, exports to `out/`):

```bash
bun run build
```

## 📚 Guides

Detailed how-tos live in [`docs/`](docs/):

- [Content guides](docs/content/) — per-type how-tos: [people](docs/content/people.md), [team](docs/content/team.md), [blogs](docs/content/blogs.md), [events](docs/content/events.md), [gallery](docs/content/gallery.md), [event linking](docs/content/event-linking.md).
- [Images guide](docs/images.md) — WebP conversion/resizing, social preview, placeholder thumbnails.
- [Certificates guide](docs/certificates.md) — issue batches, new templates, custom fonts, PNG/mass-mail export.
- [Scripts & operations](docs/scripts.md) — all commands, IndexNow, deployment.

Working with an AI agent or harness? See [AGENTS.md](AGENTS.md).

## 🛠️ Common commands

| Command | What it does |
|---|---|
| `bun dev` | Start dev server |
| `bun test` | Run tests (content integrity + WebP asset check) |
| `bun run build` | Test then build static export to `out/` |
| `bun run lint` | ESLint |
| `bun run images:convert` | Convert `public/` rasters to WebP |
| `bun run images:thumbnails` | Generate placeholders for missing thumbnails |
| `bun run cert:generate <csv>` | Append certificate data from a CSV |
| `bun run cert:export-images <csv>` | Render certificate PNGs + mail CSV |

## 📂 Project layout

```
src/app/        routes (events, blogs, gallery, cert, verify, team, people)
src/data/       people, team, events, gallery, certificates
src/content/    markdown blog posts
src/components/ UI components
src/lib/        data loaders, filters, markdown mentions
public/         images (WebP), certificate art, fonts
scripts/        CLI tools (images, certificates, IndexNow)
docs/           detailed guides
```

## 🎓 Certificates

Each certificate has a permanent URL (`/cert?templateId=...&email=...`), and `/verify` looks them up by email. See [docs/certificates.md](docs/certificates.md).
