# People (Member Profiles)

* **Edit:** `src/data/people.ts`
* **Images:** `public/people/<person-slug>.webp` (or set `imageUrl` explicitly)

```typescript
"PUL081BCT013": person("PUL081BCT013", "Abishek Parajuli", 101478591, {
  imageUrl: "/people/abishek-parajuli.webp", // optional; defaults to /people/<slug>.webp
  linkedin: "https://www.linkedin.com/in/...", // optional
  github: "https://github.com/...", // optional
  instagram: "https://www.instagram.com/...", // optional
}),
```

`person(id, name, membershipId, socialDetails)`:

* Key/first arg: unique ID (roll number or hyphenated name).
* Pass `0` for `membershipId` when the person has no IEEE membership ID.
* `src/data/__tests__/people.test.ts` rejects duplicate IDs, membership IDs,
  and slugs.
