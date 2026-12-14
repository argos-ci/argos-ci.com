import { ThumbsUpIcon, TimerOffIcon } from "lucide-react";

import { Card } from "@/components/Card";

import { Glow, RuleCardHeader, STEP_ICONS } from "./WorkflowParts";

type Entry = {
  time: string;
  icon: React.ReactNode;
  text: React.ReactNode;
};

/**
 * One run of the "remind reviewers" rule, told in order: the build, the
 * first post, a day of waiting that timed out, the follow-up. Last, drawn
 * apart, the review the follow-up got.
 */
const ENTRIES: Entry[] = [
  {
    time: "Mon 10:02",
    icon: STEP_ICONS.trigger,
    text: (
      <>
        <strong>Build #482</strong> completed with 6 changes
      </>
    ),
  },
  {
    time: "Mon 10:02",
    icon: STEP_ICONS.slack,
    text: (
      <>
        Posted in <strong>#frontend-reviews</strong>
      </>
    ),
  },
  {
    time: "Mon 10:02",
    icon: STEP_ICONS.waitForReview,
    text: <>Waiting for review, 1 day at most</>,
  },
  {
    time: "Tue 10:02",
    icon: <TimerOffIcon className="text-(--orange-11)" />,
    text: <>Timed out</>,
  },
  {
    time: "Tue 10:02",
    icon: STEP_ICONS.requestReview,
    text: (
      <>
        Review requested from <strong>Nina</strong>
      </>
    ),
  },
  {
    time: "Tue 11:40",
    icon: <ThumbsUpIcon className="text-(--success-11)" />,
    text: (
      <>
        <strong>Nina</strong> approved the build
      </>
    ),
  },
];

export function FollowUpRun() {
  return (
    <div className="relative mx-auto w-full max-w-sm px-3">
      <Glow />
      <Card
        shadow="high"
        className="animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <RuleCardHeader
          title="Remind reviewers after a day"
          status="Succeeded"
        />
        <ol className="relative px-3 py-2.5 text-xs">
          <div
            aria-hidden
            className="absolute top-5 bottom-5 left-[1.4rem] w-px bg-(--neutral-6)"
          />
          {ENTRIES.map((entry, index) => (
            <li
              key={index}
              className="relative flex items-center gap-2.5 py-1 last:mt-1.5 last:border-t-[0.5px] last:border-dashed last:pt-2.5"
            >
              <span className="grid size-5 shrink-0 place-items-center rounded border-[0.5px] bg-app [&_img]:size-3 [&_svg]:size-3">
                {entry.icon}
              </span>
              <span className="min-w-0 flex-1 truncate [&_strong]:font-medium">
                {entry.text}
              </span>
              <span className="shrink-0 text-xxs text-low tabular-nums">
                {entry.time}
              </span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
