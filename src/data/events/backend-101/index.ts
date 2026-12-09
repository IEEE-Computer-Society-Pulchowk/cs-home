import { EventCategory } from "@/types";
import type { EventRecord } from "../types";

export const backend101: EventRecord = {
  slug: "backend-101",
  title: "Backend 101",
  category: EventCategory.WORKSHOP,
  description: `
A hands-on workshop introducing backend development with Node.js, Express.js, REST APIs, and SQLite. Learn to build functional backend APIs, manage data, and integrate your backend with a frontend.  `,
  recurrence: "annual",
  years: {
    "2026": {
      title: "Backend 101",
      phases: [
        {
          phase: 1,
          title: "5-days Workshop",
          startDate: "December 14, 2026",
          endDate: "December 18, 2026",
          startTime: "3:45 PM",
          endTime: "5:00 PM",
          location: "DoECE, Pulchowk Campus",
          registrationUrl: "https://forms.gle/sCyHo3EcNU8uQH6M8",
          duration: "5 days",
          body: "",
          bodyFile: "./2026/body.md",
        },
      ],
    },
  },
};