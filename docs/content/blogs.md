# Blogs

**Prerequisites (only if used):** `author` and `@{personId}` mentions must
match a person in `src/data/people.ts`; `event` must match a registered event
slug in `src/data/events/index.ts`.

* **Folder:** `src/content/blogs/`
* **Thumbnails:** `public/blogs/`
* Filename becomes the slug (`<slug>.md`).

```markdown
---
title: "Launch of the IEEE Computer Society Website"
excerpt: "A brief summary shown on cards."
date: "May 20, 2026"
author: "PUL080BCT003"              # Person ID from people.ts
category: "Technology"
event: "linux-101"                  # Optional — event slug
readTime: "5 min read"
thumbnail: "/blogs/website-launch.jpg"
---

Your markdown article goes here.
Mention a member with `@{personId}` (e.g. `@{PUL080BCT003}`) to render a
link to their profile.
```

See [event-linking.md](event-linking.md) for the optional `event` field.
