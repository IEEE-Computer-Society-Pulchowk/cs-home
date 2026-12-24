# Content Guides

All user-facing content is statically structured or written in Markdown under
`src/data/` and `src/content/`, git-committed, and exported at build time.

## Dependency order (what to create first)

Some content references other content. Create in this order so references
resolve:

1. **People** (`src/data/people.ts`) — no dependencies. Required by:
   - **Team** (`member(personId, ...)` must point to an existing person)
   - **Blogs** (`author` is a person ID; `@{personId}` mentions link to profiles)
2. **Events** (`src/data/events/<slug>/`, registered in `src/data/events/index.ts`)
   — no content dependencies (thumbnail optional). Required by:
   - **Blogs** (`event` slug, optional)
   - **Gallery** (`event` slug, optional)
3. **Blogs** and **Gallery** — depend on People and/or Events only if they use
   `author`, `@{personId}`, or `event`. Standalone entries need neither.

Images travel with their content: run `bun run images:convert` after dropping
files in `public/`. Blog and event thumbnails referenced in metadata must exist
(WebP) or `bun test` fails — run `bun run images:thumbnails` to stub missing
ones; gallery images are not covered by that test.

Certificates have their own chain (see [../certificates.md](../certificates.md)):
font in `public/fonts/` + `globals.css` → template JSON registered in
`templates/index.ts` (with background art in `public/certificates/templates/`)
→ CSV rows referencing `templateId` → `cert:generate` → `cert:export-images`.

## Guides

- [People](people.md) — member profiles (`src/data/people.ts`)
- [Team](team.md) — committee assignments by year (`src/data/team.ts`)
- [Blogs](blogs.md) — markdown posts (`src/content/blogs/`)
- [Events](events.md) — event records and phases (`src/data/events/`)
- [Gallery](gallery.md) — gallery items (`src/data/gallery.ts`)
- [Linking to events](event-linking.md) — how the optional `event` field works
