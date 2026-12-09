import clsx from "clsx";

import { CONTENT_ICONS } from "@/components/content-icons";
import type { RoadmapItem } from "@/lib/roadmap";
import {
  ROADMAP_STATUS_LABELS,
  type RoadmapStatus,
} from "@/lib/roadmap-shared";

/**
 * The pieces every roadmap item renders with, on the server (`UpNext`) and in
 * the browser (`RoadmapBoard`).
 */

const STATUS_COLORS: Record<RoadmapStatus, string> = {
  planned: "text-(--neutral-10)",
  "in-progress": "text-(--amber-10)",
  shipped: "text-(--green-10)",
};

/**
 * The status glyph used across the page, in Linear's visual language: a
 * dashed ring for planned, a half-filled ring for in progress, a filled check
 * for shipped.
 */
export function StatusIcon(props: {
  status: RoadmapStatus;
  className?: string;
  /** Announce the status; leave off when a label is already next to it. */
  labelled?: boolean;
}) {
  const { status, className, labelled } = props;
  return (
    <svg
      viewBox="0 0 16 16"
      className={clsx("shrink-0", STATUS_COLORS[status], className)}
      {...(labelled
        ? { role: "img", "aria-label": ROADMAP_STATUS_LABELS[status] }
        : { "aria-hidden": true })}
    >
      {status === "shipped" ? (
        <>
          <circle cx="8" cy="8" r="7" fill="currentColor" />
          <path
            d="m5 8.2 2 2 4-4.2"
            fill="none"
            stroke="var(--neutral-1)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <circle
            cx="8"
            cy="8"
            r="6.25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray={status === "planned" ? "2.2 2.06" : undefined}
          />
          {status === "in-progress" ? (
            <path d="M8 4.25a3.75 3.75 0 0 1 0 7.5Z" fill="currentColor" />
          ) : null}
        </>
      )}
    </svg>
  );
}

/**
 * Mixes a Linear project color with the text color, so it keeps its hue and
 * stays readable on both the light and the dark background.
 */
function getReadableColor(color: string): string {
  return `color-mix(in oklab, ${color} 72%, var(--neutral-12))`;
}

/** The item's own icon: its Linear project color, or neutral once shipped. */
export function ItemIcon(props: {
  item: Pick<RoadmapItem, "icon" | "color">;
  className?: string;
}) {
  const { item, className } = props;
  const Icon = CONTENT_ICONS[item.icon];
  return (
    <Icon
      aria-hidden
      strokeWidth={1.75}
      className={clsx("shrink-0", !item.color && "text-low", className)}
      style={item.color ? { color: getReadableColor(item.color) } : undefined}
    />
  );
}

/** When the item is due or shipped, or the fallback when it has no date. */
export function Timeframe(props: {
  item: Pick<RoadmapItem, "when">;
  fallback: string;
}) {
  const { when } = props.item;
  return when ? <time dateTime={when.date}>{when.label}</time> : props.fallback;
}
