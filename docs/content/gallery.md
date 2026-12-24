# Gallery

**Prerequisite (only if used):** `event` must match an existing event slug in
`src/data/events/` (registered in `src/data/events/index.ts`).

* **Edit:** `src/data/gallery.ts`
* **Images:** `public/gallery/`

```typescript
{
  id: "g8",
  title: "AI Workshop Group Photo",
  date: "2026",
  category: GalleryCategory.WORKSHOP,
  event: "my-new-event", // optional
  imageUrl: "/gallery/ai-workshop-group.jpg",
}
```

Use the `GalleryCategory` enum from `src/types.ts` (`MEETUP`, `EVENT`,
`WORKSHOP`, `COMPETITION`, `TALK`) — never raw strings.

See [event-linking.md](event-linking.md) for the optional `event` field.
