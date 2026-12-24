# Team / Committee Assignments

**Prerequisite:** the person must already exist in `src/data/people.ts`.

* **Edit:** `src/data/team.ts`

Add a `member` call inside a year in `TEAM_YEARS`:

```typescript
{
  year: "2026",
  sort: 2026,
  committees: [
    committee("officers", "Officers", 10, [
      member("PUL080BCT049", "Chair", 10),
      member("PUL080BCT003", "Web Master", 50),
    ]),
  ],
}
```

`member(personId, roleTitle, sortOrder)`:

* Lower `sortOrder` shows first.
* `personId` must already exist in `src/data/people.ts`.
