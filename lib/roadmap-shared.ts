/**
 * What the roadmap's server code (`lib/roadmap.ts`, its markdown twin) and
 * its client components share. Keep this module dependency-free: client
 * components import it.
 */

/** The states of a roadmap item, in the order the page lists them. */
export const ROADMAP_STATUSES = ["in-progress", "planned", "shipped"] as const;

export type RoadmapStatus = (typeof ROADMAP_STATUSES)[number];

/** The statuses of the projects read from Linear, before they ship. */
export const UPCOMING_STATUSES = ROADMAP_STATUSES.filter(
  (status) => status !== "shipped",
);

export const ROADMAP_STATUS_LABELS: Record<RoadmapStatus, string> = {
  "in-progress": "In progress",
  planned: "Planned",
  shipped: "Shipped",
};

/** Anchors of the page's sections; the markdown twin links the form too. */
export const UPDATES_SECTION_ID = "updates";
export const FEEDBACK_SECTION_ID = "feedback";

/** The id of a feedback form control, by its field name. */
export function getFeedbackFieldId(name: string): string {
  return `feedback-${name}`;
}
