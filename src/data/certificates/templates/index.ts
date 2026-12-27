import type { Template } from "../types";
import { validateTemplate } from "../validate";

import demo from "./demo.json";
import y2026linux101achievement from "./2026-linux101-achievement.json";
import y2026linux101mentor from "./2026-linux101-mentor.json";
import y2026linux101participation from "./2026-linux101-participation.json";
import y2026miniconfReviewers from "./2026-mini-conference-and-researchers-meetup-reviewers.json";
import y2026XtremeShadowsParticipation from "./2026-xtreme-shadows-participation.json";
import y2026XtremeShadowsHonorableMention from "./2026-xtreme-shadows-honorable-mention.json";
import y2026XtremeShadowsFirst from "./2026-xtreme-shadows-first.json";
import y2026XtremeShadowsSecond from "./2026-xtreme-shadows-second.json";
import y2026XtremeShadowsThird from "./2026-xtreme-shadows-third.json";
import y2026backend101 from "./2026-backend101.json"

const TEMPLATES: Record<string, Template> = {
  demo: demo as Template,
  "2026-linux101-achievement": y2026linux101achievement as Template,
  "2026-linux101-mentor": y2026linux101mentor as Template,
  "2026-linux101-participation": y2026linux101participation as Template,
  "2026-mini-conference-and-researchers-meetup-reviewers": y2026miniconfReviewers as Template,
  "2026-xtreme-shadows-participation": y2026XtremeShadowsParticipation as Template,
  "2026-xtreme-shadows-honorable-mention": y2026XtremeShadowsHonorableMention as Template,
  "2026-xtreme-shadows-first": y2026XtremeShadowsFirst as Template,
  "2026-xtreme-shadows-second": y2026XtremeShadowsSecond as Template,
  "2026-xtreme-shadows-third": y2026XtremeShadowsThird as Template,
  "2026-backend101": y2026backend101 as Template,
};

for (const [templateId, template] of Object.entries(TEMPLATES)) {
  const errors = validateTemplate(template, templateId);
  if (errors.length) throw new Error(errors.join("\n"));
}

export const getTemplate = (templateId: string): Template | undefined =>
  TEMPLATES[templateId];
