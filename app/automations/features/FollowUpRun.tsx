import clsx from "clsx";
import {
  HourglassIcon,
  ThumbsUpIcon,
  TimerOffIcon,
  UserPlusIcon,
  ZapIcon,
} from "lucide-react";

import { slack } from "@/app/assets/brands/library";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { ThemeImage } from "@/components/ThemeImage";
import { SmallTitle } from "@/components/Typography";

type Entry = {
  time: string;
  icon: React.ReactNode;
  text: React.ReactNode;
  /** The review that came of it, after the run: drawn apart. */
  outcome?: boolean;
};

const slackIcon = <ThemeImage src={slack.logo} alt="" />;

/**
 * One run of the "remind reviewers" rule, told in order: the build, the
 * first post, a day of waiting that timed out, the follow-up, and the review
 * the follow-up got.
 */
const ENTRIES: Entry[] = [
  {
    time: "Mon 10:02",
    icon: <ZapIcon className="text-(--primary-11)" />,
    text: (
      <>
        <strong>Build #482</strong> completed with 6 changes
      </>
    ),
  },
  {
    time: "Mon 10:02",
    icon: slackIcon,
    text: (
      <>
        Posted in <strong>#frontend-reviews</strong>
      </>
    ),
  },
  {
    time: "Mon 10:02",
    icon: <HourglassIcon />,
    text: <>Waiting for review, 1 day at most</>,
  },
  {
    time: "Tue 10:02",
    icon: <TimerOffIcon className="text-(--orange-11)" />,
    text: <>Timed out</>,
  },
  {
    time: "Tue 10:02",
    icon: <UserPlusIcon />,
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
    outcome: true,
  },
];

export function FollowUpRun() {
  return (
    <div className="relative mx-auto w-full max-w-sm px-3">
      <div
        aria-hidden
        className="absolute top-16 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--orange-3),transparent_60%)] blur-3xl"
      />
      <Card
        shadow="high"
        className="animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
          <SmallTitle className="min-w-0">
            <span className="truncate">Remind reviewers after a day</span>
          </SmallTitle>
          <Chip variant="success" className="shrink-0 text-xxs">
            Succeeded
          </Chip>
        </div>
        <ol className="relative px-3 py-2.5 text-xs">
          <div
            aria-hidden
            className="absolute top-5 bottom-5 left-[1.4rem] w-px bg-(--neutral-6)"
          />
          {ENTRIES.map((entry, index) => (
            <li
              key={index}
              className={clsx(
                "relative flex items-center gap-2.5 py-1",
                entry.outcome && "mt-1.5 border-t-[0.5px] border-dashed pt-2.5",
              )}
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
