# People (Member Profiles)

* **Edit:** `src/data/people.ts`
* **Images:** `public/people/<person-slug>.webp` (or set `imageUrl` explicitly)

```typescript
"jane-doe": person("jane-doe", "Jane Doe", 100000000, {
  imageUrl: "/people/jane-doe.webp", // optional; defaults to /people/<slug>.webp
  linkedin: "https://www.linkedin.com/in/jane-doe", // optional
  github: "https://github.com/jane-doe", // optional
  instagram: "https://www.instagram.com/jane-doe", // optional
}),
```

`person(id, name, membershipId, socialDetails)`:

* Key/first arg: unique ID (roll number or hyphenated name).
* Pass `0` for `membershipId` when the person has no IEEE membership ID.
* `src/data/__tests__/people.test.ts` rejects duplicate IDs, membership IDs,
  and slugs.
