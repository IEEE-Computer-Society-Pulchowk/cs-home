# Linking Content to Events

Blogs and gallery items accept an optional `event` slug. Setting it:

* Shows the item on the event detail page
  (`src/app/events/[id]/page.tsx`) in related-content sections.
* Enables the event/year filters on `/blogs` and `/gallery`, kept in the URL
  (`?event=linux-101&year=2026`) so filters survive reload and are shareable.
* Omitting `event` leaves the item under the explicit **No Event** filter.

Year options come from each item's `date` (blog frontmatter date, or gallery
item's `date` year string).
