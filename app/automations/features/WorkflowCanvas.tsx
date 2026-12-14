import clsx from "clsx";
import {
  BanIcon,
  CheckCircle2Icon,
  CirclePauseIcon,
  HourglassIcon,
  MailIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TimerOffIcon,
  UserPlusIcon,
  WorkflowIcon,
  ZapIcon,
} from "lucide-react";

import { slack } from "@/app/assets/brands/library";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { ThemeImage } from "@/components/ThemeImage";
import { SmallTitle } from "@/components/Typography";

import { WorkflowConnector, WorkflowNode } from "./WorkflowNode";

const slackIcon = <ThemeImage src={slack.logo} alt="" />;

/**
 * One rule as the editor's canvas draws it, with a run selected: a build with
 * changes is posted in Slack, then waits a day for a review. Rejected emails
 * the team; Timed out asks Nina for a review and posts again. The labels are
 * the app's own (step names, Wait for review's three paths, run statuses).
 */
export function WorkflowCanvas() {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/4 -z-10 h-1/2 rounded-full bg-[radial-gradient(circle_at_center,var(--orange-4),transparent_65%)] blur-3xl"
      />
      <Card
        shadow="high"
        className="animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
          <SmallTitle className="min-w-0">
            <WorkflowIcon className="size-3 shrink-0" />
            <span className="truncate">Follow up on visual changes</span>
          </SmallTitle>
          <Chip variant="success" className="shrink-0 text-xxs">
            Active
          </Chip>
        </div>
        <div className="flex flex-col items-center bg-subtle bg-[radial-gradient(var(--neutral-6)_1px,transparent_1px)] bg-size-[16px_16px] px-3 py-6 sm:px-8 sm:py-10">
          <WorkflowNode
            visited
            icon={<ZapIcon className="text-(--primary-11)" />}
            kind="Trigger"
            title="Build Completed"
            detail="Build conclusion is Changes detected"
          />
          <WorkflowConnector visited />
          <WorkflowNode
            visited
            icon={slackIcon}
            kind="Action"
            title="Post in Slack"
            detail="#frontend-reviews"
          />
          <WorkflowConnector visited />
          <WorkflowNode
            visited
            icon={<HourglassIcon />}
            kind="Wait"
            title="Wait for review"
            detail="At most 1 day"
          />
          <WorkflowConnector visited />
          <div className="relative grid w-full max-w-2xl grid-cols-3">
            <div
              aria-hidden
              className="absolute top-0 left-1/6 h-px w-1/3 bg-(--neutral-7)"
            />
            <div
              aria-hidden
              className="absolute top-0 left-1/2 h-px w-1/3 bg-(--orange-9)"
            />
            <Path icon={ThumbsUpIcon} label="Approved" />
            <Path icon={ThumbsDownIcon} label="Rejected">
              <WorkflowNode
                icon={<MailIcon />}
                kind="Action"
                title="Send an email"
                detail="3 members"
                className={compactNode}
              />
            </Path>
            <Path icon={TimerOffIcon} label="Timed out" visited>
              <WorkflowNode
                visited
                icon={<UserPlusIcon />}
                kind="Action"
                title="Request a review"
                detail="Nina"
                className={compactNode}
              />
              <WorkflowConnector visited />
              <WorkflowNode
                visited
                icon={slackIcon}
                kind="Action"
                title="Post in Slack"
                detail="#frontend-reviews"
                className={compactNode}
              />
            </Path>
          </div>
        </div>
      </Card>
      <RecentRuns />
    </div>
  );
}

/** Too narrow for words on a phone: the icon alone, as on a zoomed-out canvas. */
const compactNode =
  "max-sm:w-auto max-sm:px-2 max-sm:[&>div:last-child]:hidden";

function Path(props: {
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
            ? "border-(--orange-8) bg-(--orange-2) text-(--orange-11)"
            : "text-low",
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

const RUNS = [
  {
    build: "Build #484",
    status: "Waiting",
    detail: "Until Wed 09:14 at most",
    icon: CirclePauseIcon,
    className: "text-(--amber-11)",
  },
  {
    build: "Build #482",
    status: "Succeeded",
    detail: "Timed out, review requested",
    icon: CheckCircle2Icon,
    className: "text-(--success-11)",
    selected: true,
  },
  {
    build: "Build #481",
    status: "Cancelled",
    detail: "A newer build replaced it",
    icon: BanIcon,
    className: "text-low",
  },
] as const;

/**
 * The editor's recent runs, the selected one drawn on the canvas. On the
 * left, over the Approved path, which has no step to hide.
 */
function RecentRuns() {
  return (
    <Card
      shadow="high"
      className="absolute bottom-8 -left-10 w-56 animate-slide-up-fade overflow-hidden animate-delay-300 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in max-lg:hidden xl:-left-24"
    >
      <div className="border-b-[0.5px] px-3 py-2 text-xs font-medium">
        Recent runs
      </div>
      <ul className="divide-y-[0.5px] text-xs">
        {RUNS.map((run) => (
          <li
            key={run.build}
            className={clsx(
              "flex items-start gap-2 px-3 py-2",
              "selected" in run && "bg-(--orange-2)",
            )}
          >
            <run.icon
              className={clsx("mt-0.5 size-3.5 shrink-0", run.className)}
            />
            <div className="min-w-0 leading-tight">
              <div className="font-medium">
                {run.build} · {run.status}
              </div>
              <div className="truncate text-xxs text-low">{run.detail}</div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
