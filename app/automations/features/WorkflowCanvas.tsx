import clsx from "clsx";
import {
  BanIcon,
  CheckCircle2Icon,
  CirclePauseIcon,
  type LucideIcon,
} from "lucide-react";

import { Card } from "@/components/Card";

import {
  ReviewOutcomes,
  RuleCardHeader,
  STEP_ICONS,
  WorkflowConnector,
  WorkflowNode,
} from "./WorkflowParts";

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
        <RuleCardHeader title="Follow up on visual changes" status="Active" />
        <div className="flex flex-col items-center bg-subtle bg-[radial-gradient(var(--neutral-6)_1px,transparent_1px)] bg-size-[16px_16px] px-3 py-6 sm:px-8 sm:py-10">
          <WorkflowNode
            visited
            icon={STEP_ICONS.trigger}
            kind="Trigger"
            title="Build Completed"
            detail="Build conclusion is Changes detected"
          />
          <WorkflowConnector visited />
          <WorkflowNode
            visited
            icon={STEP_ICONS.slack}
            kind="Action"
            title="Post in Slack"
            detail="#frontend-reviews"
          />
          <WorkflowConnector visited />
          <WorkflowNode
            visited
            icon={STEP_ICONS.waitForReview}
            kind="Wait"
            title="Wait for review"
            detail="At most 1 day"
          />
          <WorkflowConnector visited />
          <ReviewOutcomes
            rejected={
              <WorkflowNode
                compact
                icon={STEP_ICONS.email}
                kind="Action"
                title="Send an email"
                detail="3 members"
              />
            }
            timedOut={
              <>
                <WorkflowNode
                  compact
                  visited
                  icon={STEP_ICONS.requestReview}
                  kind="Action"
                  title="Request a review"
                  detail="Nina"
                />
                <WorkflowConnector visited />
                <WorkflowNode
                  compact
                  visited
                  icon={STEP_ICONS.slack}
                  kind="Action"
                  title="Post in Slack"
                  detail="#frontend-reviews"
                />
              </>
            }
          />
        </div>
      </Card>
      <RecentRuns />
    </div>
  );
}

type Run = {
  build: string;
  status: string;
  detail: string;
  icon: LucideIcon;
  className: string;
  /** The run the canvas draws. */
  selected?: boolean;
};

const RUNS: Run[] = [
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
];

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
              run.selected && "bg-(--orange-2)",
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
