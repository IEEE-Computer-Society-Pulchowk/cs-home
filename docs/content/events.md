# Events

**No content prerequisites.** An event exists before blogs/gallery items can
reference its slug via `event`. Register it in `src/data/events/index.ts` so
other content and event pages can resolve it.

* **Directory:** `src/data/events/<slug>/index.ts`
* **Images:** `public/events/<slug>/<slug>-<year>.webp`
  (default thumbnail is the latest year; override with `thumbnail`).

```typescript
import type { EventRecord } from "../types";

export const MyNewEvent: EventRecord = {
  slug: "my-new-event",
  title: "Artificial Intelligence Workshop",
  category: "Workshop", // Workshop, Seminar, Competition, Social
  description: "Short preview text for event cards.",
  thumbnail: "/events/my-new-event/my-new-event-2026.webp", // optional
  registrationUrl: "https://example.com/register", // optional
  recurrence: "one-time", // one-time, annual
  years: {
    "2026": {
      title: "AI Workshop 2026",
      slogan: "Getting started with deep learning.",
      phases: [
        {
          phase: 1,
          title: "Introduction to Neural Networks",
          startDate: "June 15, 2026",
          endDate: undefined, // undefined when single-day
          startTime: "3:00 PM",
          endTime: "5:00 PM",
          location: "Seminar Hall, Pulchowk Campus",
          bodyFile: "./body.md", // optional; longer content lives in markdown
        },
      ],
    },
  },
};
```

Register it in `src/data/events/index.ts`:

```typescript
import { MyNewEvent } from "./my-new-event";

export const EVENTS = [IEEEXtreme, Stemfluence, MyNewEvent];
```

Long event descriptions can use `descriptionFile` (in the event folder)
instead of inline `description`.
