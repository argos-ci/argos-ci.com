import clsx from "clsx";
import {
  ClockIcon,
  HourglassIcon,
  MailIcon,
  SplitIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TimerOffIcon,
  UserPlusIcon,
  WebhookIcon,
  WorkflowIcon,
  ZapIcon,
} from "lucide-react";

import { microsoftTeams, slack } from "@/app/assets/brands/library";
import { Chip } from "@/components/Chip";
import { DiscordIcon } from "@/components/icons/DiscordIcon";
import { ThemeImage } from "@/components/ThemeImage";
import { SmallTitle } from "@/components/Typography";

/**
 * Each step's icon, as the app draws it. Unsized: the tile or row holding one
 * sets its size.
 */
export const STEP_ICONS = {
  trigger: <ZapIcon className="text-(--primary-11)" />,
  slack: <ThemeImage src={slack.logo} alt="" />,
  teams: <ThemeImage src={microsoftTeams.logo} alt="" />,
  discord: <DiscordIcon className="text-[#5865F2]" />,
  webhook: <WebhookIcon />,
  requestReview: <UserPlusIcon />,
  email: <MailIcon />,
  paths: <SplitIcon />,
  delay: <ClockIcon />,
  waitForReview: <HourglassIcon />,
};

/** The steps of the editor's menu, in its order. */
export const STEPS = {
  slack: { label: "Post in Slack", kind: "Action" },
  teams: { label: "Post in Microsoft Teams", kind: "Action" },
  discord: { label: "Post in Discord", kind: "Action" },
  webhook: { label: "Call a webhook", kind: "Action" },
  requestReview: { label: "Request a review", kind: "Action" },
  email: { label: "Send an email", kind: "Action" },
  paths: { label: "Split into paths", kind: "Paths" },
  delay: { label: "Delay", kind: "Delay" },
  waitForReview: { label: "Wait for review", kind: "Wait" },
};
export type StepKey = keyof typeof STEPS;
export const STEP_KEYS = Object.keys(STEPS) as StepKey[];
/** The first one that shapes the flow, after the actions. */
export const FIRST_FLOW_STEP: StepKey = "paths";

/** What an activity summary counts, in the order and the words Argos sends. */
export const SUMMARY_COUNTS = [
  "Builds",
  "Approved",
  "Rejected",
  "Snapshots regressed",
];

/**
 * A step as the automation canvas draws it: an icon tile, what kind of step
 * it is, its name and its setting. `visited` marks the steps a run went
 * through, as the canvas does when a run is selected.
 */
export function WorkflowNode(props: {
  icon: React.ReactNode;
  kind: string;
  title: string;
  detail?: string;
  visited?: boolean;
  /** Too narrow for words on a phone: the icon alone, as on a zoomed-out canvas. */
  compact?: boolean;
}) {
  const { icon, kind, title, detail, visited, compact } = props;
  return (
    <div
      className={clsx(
        "flex w-full max-w-64 min-w-0 items-center gap-2.5 rounded-lg border-[0.5px] bg-app px-2.5 py-2 text-xs shadow-xs",
        visited && "ring-1 ring-(--orange-8)",
        compact && "max-sm:w-auto max-sm:px-2",
      )}
    >
      <div className="grid size-6 shrink-0 place-items-center rounded border-[0.5px] bg-app [&_img]:size-3.5 [&_svg]:size-3.5">
        {icon}
      </div>
      <div
        className={clsx(
          "min-w-0 flex-1 leading-tight",
          compact && "max-sm:hidden",
        )}
      >
        <div className="truncate text-xxs text-low">{kind}</div>
        <div className="truncate font-medium">{title}</div>
        {detail ? (
          <div className="truncate text-xxs text-low">{detail}</div>
        ) : null}
      </div>
    </div>
  );
}

/** The line between two steps, orange where a run went through. */
export function WorkflowConnector(props: { visited?: boolean }) {
  const { visited } = props;
  return (
    <div
      aria-hidden
      className={clsx(
        "h-4 w-px shrink-0",
        visited ? "bg-(--orange-9)" : "bg-(--neutral-7)",
      )}
    />
  );
}

/**
 * Wait for review's three paths, the run shown having timed out: Approved,
 * then Rejected and Timed out with the steps each holds.
 */
export function ReviewOutcomes(props: {
  rejected?: React.ReactNode;
  timedOut: React.ReactNode;
}) {
  const { rejected, timedOut } = props;
  return (
    <div className="relative grid w-full max-w-2xl grid-cols-3">
      <div
        aria-hidden
        className="absolute top-0 left-1/6 h-px w-1/3 bg-(--neutral-7)"
      />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 h-px w-1/3 bg-(--orange-9)"
      />
      <Outcome icon={ThumbsUpIcon} label="Approved" />
      <Outcome icon={ThumbsDownIcon} label="Rejected">
        {rejected}
      </Outcome>
      <Outcome icon={TimerOffIcon} label="Timed out" visited>
        {timedOut}
      </Outcome>
    </div>
  );
}

/** One of the three paths: its line, its name, then what it holds. */
export function Outcome(props: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  visited?: boolean;
  children?: React.ReactNode;
}) {
  const { icon: Icon, label, visited, children } = props;
  return (
    <div className="flex min-w-0 flex-col items-center px-1 sm:px-2">
      <WorkflowConnector visited={visited} />
      <Chip
        className={clsx(
          "text-xxs whitespace-nowrap",
          visited
            ? "border-(--orange-8)! bg-(--orange-2)! text-(--orange-11)!"
            : "bg-app text-low",
        )}
      >
        <Icon className="size-3 shrink-0" />
        {label}
      </Chip>
      {children ? (
        <>
          <WorkflowConnector visited={visited} />
          {children}
        </>
      ) : null}
    </div>
  );
}

/** A rule's name. */
export function RuleTitle(props: { children: React.ReactNode }) {
  return (
    <SmallTitle className="min-w-0">
      <WorkflowIcon className="size-3.5 shrink-0" />
      <span className="truncate">{props.children}</span>
    </SmallTitle>
  );
}

/** A rule's name above its canvas or one of its runs, with its status. */
export function RuleCardHeader(props: { title: string; status: string }) {
  const { title, status } = props;
  return (
    <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
      <RuleTitle>{title}</RuleTitle>
      <Chip variant="success" className="shrink-0 text-xxs">
        {status}
      </Chip>
    </div>
  );
}

/** The page's orange glow behind an illustration. */
export function Glow() {
  return (
    <div
      aria-hidden
      className="absolute top-16 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--orange-3),transparent_60%)] blur-3xl"
    />
  );
}
