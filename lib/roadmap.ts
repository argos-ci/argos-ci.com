import { getChangelogSummaries } from "./api/changelog";
import {
  type ContentIconName,
  FALLBACK_CONTENT_ICON,
  isContentIconName,
} from "./content-icon-names";
import { getLinearRoadmapProjects, type LinearProject } from "./linear";
import type { RoadmapStatus } from "./roadmap-shared";

/**
 * The roadmap at /roadmap, and its markdown twin: what is planned and in
 * progress comes from the Linear projects labeled for it (`lib/linear.ts`),
 * what shipped from the changelog.
 */

export type RoadmapItem = {
  id: string;
  title: string;
  description: string;
  status: RoadmapStatus;
  icon: ContentIconName;
  /** The project's color in Linear (hex); null for shipped items. */
  color: string | null;
  /**
   * The target ("Q1 2027") or the ship date ("Dec 8, 2026"), with the date
   * behind it as YYYY-MM-DD; null when the project has no target yet.
   */
  when: { label: string; date: string } | null;
  /** The changelog entry of a shipped item. */
  href: string | null;
  /**
   * Completion of an in-progress project, from 0 to 100. Shown only above 0:
   * a project can be started before any of its issues is.
   */
  progress: number | null;
};

export type Roadmap = {
  /** In progress first, then planned, each by target date. */
  upcoming: RoadmapItem[];
  /** Newest first. */
  shipped: RoadmapItem[];
};

/**
 * Linear projects can take an emoji as their icon: the closest site icon for
 * the ones we use. Linear's own icon names are matched by their lucide name
 * ("Rocket" is `rocket`).
 */
const EMOJI_ICONS: Record<string, ContentIconName> = {
  art: "palette",
  bar_chart: "chart-column",
  bell: "bell",
  brain: "brain",
  bug: "bug",
  bulb: "lightbulb",
  chart_with_upwards_trend: "chart-line",
  cloud: "cloud",
  dart: "target",
  electric_plug: "plug",
  eyes: "eye",
  fire: "flame",
  globe_with_meridians: "globe",
  hammer_and_wrench: "wrench",
  heart: "heart",
  iphone: "smartphone",
  jigsaw: "puzzle",
  key: "key-round",
  lock: "lock-keyhole",
  mag: "search",
  ocean: "waves",
  package: "package",
  robot_face: "bot",
  rocket: "rocket",
  scales: "scale",
  shield: "shield-check",
  sparkles: "sparkles",
  speech_balloon: "message-circle",
  star: "star",
  stopwatch: "timer",
  test_tube: "flask-conical",
  wheelchair: "accessibility",
  wrench: "wrench",
  zap: "zap",
};

function getProjectIcon(project: LinearProject): ContentIconName {
  if (!project.icon) {
    return FALLBACK_CONTENT_ICON;
  }
  const emoji = project.icon.match(/^:([\w+-]+):$/)?.[1];
  const name = emoji
    ? EMOJI_ICONS[emoji]
    : project.icon.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  if (typeof name === "string" && isContentIconName(name)) {
    return name;
  }
  console.warn(
    `Roadmap: no site icon for the Linear icon "${project.icon}" of "${project.name}". Map it in lib/roadmap.ts or components/content-icons.ts.`,
  );
  return FALLBACK_CONTENT_ICON;
}

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

/**
 * A project's target as visitors should read it: never more precise than a
 * quarter unless the team picked a month, since roadmap dates are estimates.
 */
function formatTarget(
  date: string,
  resolution: LinearProject["targetDateResolution"],
): string {
  const [year, month] = date.split("-").map(Number) as [number, number];
  switch (resolution) {
    case "year":
      return String(year);
    case "halfYear":
      return `${month <= 6 ? "H1" : "H2"} ${year}`;
    case "month":
      return monthFormatter.format(Date.UTC(year, month - 1, 1));
    default:
      return `Q${Math.ceil(month / 3)} ${year}`;
  }
}

function toUpcomingItem(project: LinearProject): RoadmapItem {
  const status = project.status.type === "started" ? "in-progress" : "planned";
  return {
    id: project.id,
    title: project.name,
    description: project.description,
    status,
    icon: getProjectIcon(project),
    color: /^#[0-9a-f]{3,8}$/i.test(project.color) ? project.color : null,
    when: project.targetDate
      ? {
          label: formatTarget(project.targetDate, project.targetDateResolution),
          date: project.targetDate,
        }
      : null,
    href: null,
    progress:
      status === "in-progress" ? Math.round(project.progress * 100) : null,
  };
}

function compareUpcoming(a: LinearProject, b: LinearProject): number {
  if (a.status.type !== b.status.type) {
    return a.status.type === "started" ? -1 : 1;
  }
  if (a.targetDate !== b.targetDate) {
    if (!a.targetDate) return 1;
    if (!b.targetDate) return -1;
    return a.targetDate.localeCompare(b.targetDate);
  }
  return a.sortOrder - b.sortOrder;
}

export async function getRoadmap(): Promise<Roadmap> {
  const [projects, entries] = await Promise.all([
    getLinearRoadmapProjects(),
    getChangelogSummaries(),
  ]);
  return {
    upcoming: projects.toSorted(compareUpcoming).map(toUpcomingItem),
    shipped: entries.map((entry) => ({
      id: entry.slug,
      title: entry.title,
      description: entry.description,
      status: "shipped",
      icon: entry.icon ?? FALLBACK_CONTENT_ICON,
      color: null,
      when: {
        label: dayFormatter.format(new Date(entry.date)),
        date: entry.date.split("T")[0],
      },
      href: `/changelog/${entry.slug}`,
      progress: null,
    })),
  };
}
