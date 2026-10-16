import { EventCategory } from "@/types";
import type { EventRecord } from "../types";

export const IEEEXtreme: EventRecord = {
  slug: "ieeextreme",
  title: "IEEEXtreme",
  category: EventCategory.COMPETITION,
  description:
    "24 hours of code, caffeine, and chaos. IEEEXtreme 19.0 was an unforgettable marathon of problem-solving and collective breakthroughs.",
  registrationUrl: "#",
  recurrence: "annual",
  years: {
    "2025": {
      title: "IEEEXtreme 19.0",
      slogan: "The 24-hour contest that brought everyone together.",
      phases: [
        {
          phase: 1,
          title: "preXtreme",
          startDate: "Sep 25, 2025",
          endDate: "#",
          startTime: "",
          endTime: "",
          location: "Pulchowk Campus",
          duration: "Open until midnight",
          body: "Team registration opens. Form your squads and submit your entries.",
          registrationUrl: "#",
        },
        {
          phase: 2,
          title: "24-hour Coding Marathon",
          startDate: "Oct 25, 2025",
          endDate: "#",
          startTime: "5:45 AM",
          endTime: "5:45 AM (next day)",
          body: "24 hours of continuous problem solving and collaboration.",
        },
      ],
    },
    "2026": {
      title: "IEEEXtreme 20.0",
      slogan: "XTREME SHADOWS leads the way to 24 hours of Xtreme.",
      phases: [
        {
          phase: 1,
          title: "preXtreme — XTREME SHADOWS",
          startDate: "October 15, 2026",
          location: "Online — HackerRank",
          duration: "6 hours",
          body: "",
          bodyFile: "./2026/1-xtreme-shadows.md",
          registrationUrl:
            "https://docs.google.com/forms/d/e/1FAIpQLSeIASbr3cfiYWDJ9f_D_hh2y7t1_qdg4isnLAg1nRfFHDsgTQ/viewform",
        },
        {
          phase: 2,
          title: "IEEEXtreme 20.0 — 24-hour Coding Marathon",
          startDate: "October 31, 2026",
          duration: "24 hours",
          body: "",
          bodyFile: "./2026/2-ieeextreme-20.0.md",
          registrationUrl: "https://xtreme.vtools.ieee.org/",
        },
      ],
    },
  },
};
