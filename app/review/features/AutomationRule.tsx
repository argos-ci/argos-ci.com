import clsx from "clsx";
import {
  HourglassIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TimerOffIcon,
  WorkflowIcon,
  ZapIcon,
} from "lucide-react";

import { slack } from "@/app/assets/brands/library";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { ThemeImage } from "@/components/ThemeImage";
import { SmallTitle } from "@/components/Typography";

/**
 * The "Remind reviewers after a day" recipe as the automation canvas draws
 * it, with the real labels: a Build Completed trigger, a Wait for review
 * that splits into Approved, Rejected and Timed out, and a Slack post on
 * Timed out.
 */
export function AutomationRule() {
  return (
    <div className="relative mx-auto w-full max-w-md px-3">
      <div
        aria-hidden
        className="absolute top-12 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--pink-3),transparent_60%)] blur-3xl"
      />
      <Card
        className="animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
        shadow="high"
      >
        <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
          <SmallTitle className="min-w-0">
            <WorkflowIcon className="size-3 shrink-0" />
            <span className="truncate">Remind reviewers after a day</span>
          </SmallTitle>
          <Chip variant="success" className="shrink-0 text-xxs">
            Active
          </Chip>
        </div>

        <div className="flex flex-col items-center bg-subtle p-3 text-xs">
          <Node
            icon={<ZapIcon className="size-3.5 text-(--primary-11)" />}
            kind="Trigger"
            title="Build Completed"
            detail="Build conclusion is Changes detected"
          />
          <Connector />
          <Node
            icon={<HourglassIcon className="size-3.5" />}
            kind="Wait"
            title="Wait for review"
            detail="At most 1 day"
          />
          <Connector />
          <div className="relative grid w-full grid-cols-[1fr_1fr_2fr]">
            <div
              aria-hidden
              className="absolute top-0 right-1/4 left-[12.5%] h-px bg-(--neutral-7)"
            />
            <Outcome icon={ThumbsUpIcon} label="Approved" />
            <Outcome icon={ThumbsDownIcon} label="Rejected" />
            <div className="flex min-w-0 flex-col items-center">
              <Outcome icon={TimerOffIcon} label="Timed out" active />
              <Connector />
              <Node
                icon={
                  <ThemeImage src={slack.logo} className="size-3.5" alt="" />
                }
                kind="Action"
                title="Post in Slack"
                detail="#frontend-reviews"
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Connector() {
  return <div aria-hidden className="h-3 w-px shrink-0 bg-(--neutral-7)" />;
}

function Node(props: {
  icon: React.ReactNode;
  kind: string;
  title: string;
  detail: string;
}) {
  const { icon, kind, title, detail } = props;
  return (
    <div className="flex w-full max-w-64 min-w-0 items-center gap-2.5 rounded-lg border-[0.5px] bg-app px-2.5 py-2 shadow-xs">
      <div className="grid size-6 shrink-0 place-items-center rounded border-[0.5px] bg-app">
        {icon}
      </div>
      <div className="min-w-0 flex-1 leading-tight">
        <div className="text-xxs text-low">{kind}</div>
        <div className="truncate font-medium">{title}</div>
        <div className="truncate text-xxs text-low">{detail}</div>
      </div>
    </div>
  );
}

function Outcome(props: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
}) {
  const { icon: Icon, label, active } = props;
  return (
    <div className="flex min-w-0 flex-col items-center">
      <Connector />
      <Chip
        variant={active ? "primary" : "neutral"}
        className={clsx("text-xxs", !active && "opacity-70")}
      >
        <Icon className="size-3 shrink-0" />
        <span className="max-sm:sr-only">{label}</span>
      </Chip>
    </div>
  );
}
