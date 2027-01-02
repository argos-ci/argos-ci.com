"use client";

import clsx from "clsx";
import { ThumbsUpIcon, TimerOffIcon } from "lucide-react";

import { ninaAvatar } from "@/app/assets/people/library";
import {
  RuleTitle,
  STEP_ICONS,
} from "@/app/automations/features/WorkflowParts";
import { ArgosEmblem } from "@/components/ArgosEmblem";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { PersonAvatar } from "@/components/PersonAvatar";
import { ProductShot } from "@/components/ProductShot";
import { SceneCard, SceneHeader, ScenePane } from "@/components/SceneCard";
import { ScreenshotCard } from "@/components/ScreenshotCard";
import { useScript } from "@/components/useScript";

/**
 * One run of the rule, in order: the build, the first post, a day of waiting
 * that timed out, the follow-up, and the review it got. Each entry with what
 * the team saw of it.
 */
const ENTRIES: {
  time: string;
  icon: React.ReactNode;
  text: React.ReactNode;
  view: React.ReactNode;
}[] = [
  {
    time: "Mon 10:02",
    icon: STEP_ICONS.trigger,
    text: (
      <>
        <strong>Build 12</strong> completed with 1 change
      </>
    ),
    view: (
      <ScreenshotCard title="Build 12, 1 change" variant="primary">
        <ProductShot state="fixed" />
      </ScreenshotCard>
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
    view: (
      <Message title="Argos" meta="10:02 AM" avatar={<ArgosAvatar />}>
        <p>
          <strong>Build 12</strong> has 1 change to review.
        </p>
        <p className="text-low">enlarge the product image · #4</p>
        <FakeButton>View build</FakeButton>
      </Message>
    ),
  },
  {
    time: "Mon 10:02",
    icon: STEP_ICONS.waitForReview,
    text: <>Waiting for review, 1 day at most</>,
    view: (
      <Wait
        title="Waiting for a review"
        text="A newer build of the pull request cancels the wait."
      />
    ),
  },
  {
    time: "Tue 10:02",
    icon: <TimerOffIcon className="text-(--orange-11)" />,
    text: <>Timed out</>,
    view: (
      <Wait
        isOver
        title="Nobody reviewed in a day"
        text="The run goes on with the Timed out path."
      />
    ),
  },
  {
    time: "Tue 10:02",
    icon: STEP_ICONS.requestReview,
    text: (
      <>
        Review requested from <strong>Nina</strong>
      </>
    ),
    view: (
      <Message title="Argos" meta="to Nina" avatar={<ArgosAvatar />}>
        <p>
          <strong>Your review is requested</strong> on build 12.
        </p>
        <p className="text-low">1 change, waiting since yesterday.</p>
        <FakeButton>Review the build</FakeButton>
      </Message>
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
    view: (
      <Message
        title="Nina"
        meta="11:40 AM"
        avatar={
          <PersonAvatar
            src={ninaAvatar}
            verdict="approved"
            className="size-9"
          />
        }
      >
        <p>
          <strong className="text-(--success-11)">Approved build 12.</strong>{" "}
          The pull request can merge.
        </p>
      </Message>
    ),
  },
];

/** One entry after the other. */
const SCRIPT = ENTRIES.map((_, index) => index);
const TIMES = [700, 1400, 2300, 3000, 3900];

/** A run to go through: the reader picks an entry to see what it did. */
export function FollowUp() {
  const {
    ref,
    value: current,
    setValue: setCurrent,
    isChosen,
  } = useScript(SCRIPT, TIMES);
  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <RuleTitle>Remind reviewers after a day</RuleTitle>
        <Chip variant="success" className="shrink-0 text-xxs">
          Succeeded
        </Chip>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 sm:grid-cols-2">
        <ol className="relative flex flex-col p-2 text-xs sm:p-3">
          <div
            aria-hidden
            className="absolute top-10 bottom-10 left-[1.9rem] w-px bg-(--neutral-6) sm:left-[2.15rem]"
          />
          {ENTRIES.map((entry, index) => {
            const isReached = isChosen || index <= current;
            return (
              <li key={index} className="flex flex-1">
                <button
                  type="button"
                  aria-pressed={index === current}
                  onClick={() => setCurrent(index)}
                  className={clsx(
                    "relative flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-2 text-left transition duration-300",
                    index === current
                      ? "bg-(--orange-3)"
                      : "hover:bg-(--neutral-3)",
                    !isReached && "opacity-40",
                  )}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-md border-[0.5px] bg-app [&_img]:size-4 [&_svg]:size-4">
                    {entry.icon}
                  </span>
                  <span className="min-w-0 flex-1 truncate [&_strong]:font-semibold">
                    {entry.text}
                  </span>
                  <span className="shrink-0 text-xxs text-low tabular-nums">
                    {entry.time}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        {/* All of them share a cell, so a phone keeps the height of the
            tallest. */}
        <ScenePane className="p-5">
          <div className="grid w-full max-w-76 items-center">
            {ENTRIES.map((entry, index) => (
              <div
                key={index}
                className={clsx(
                  "col-start-1 row-start-1 min-w-0",
                  index === current
                    ? "animate-slide-up-fade animate-duration-300 fill-mode-both motion-reduce:animate-none"
                    : // No animation while hidden: they start when it shows.
                      "invisible **:animate-none",
                )}
              >
                {entry.view}
              </div>
            ))}
          </div>
        </ScenePane>
      </div>
    </SceneCard>
  );
}

function Message(props: {
  title: string;
  meta: string;
  avatar: React.ReactNode;
  children: React.ReactNode;
}) {
  const { title, meta, avatar, children } = props;
  return (
    <Card shadow="high" className="flex gap-3 p-4 text-sm">
      <span className="shrink-0">{avatar}</span>
      <div className="min-w-0 space-y-1 [&_strong]:font-semibold">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold">{title}</span>
          <span className="text-xxs text-low">{meta}</span>
        </div>
        {children}
      </div>
    </Card>
  );
}

function ArgosAvatar() {
  return (
    <span className="grid size-9 place-items-center rounded-lg border border-(--primary-6) bg-(--primary-2)">
      <ArgosEmblem className="size-5" aria-hidden />
    </span>
  );
}

function FakeButton(props: { children: React.ReactNode }) {
  return (
    <span className="mt-2 inline-block rounded-md bg-(--neutral-12) px-2.5 py-1 text-xs font-medium text-(--neutral-1)">
      {props.children}
    </span>
  );
}

/** The day a run waits, a cell an hour. */
function Wait(props: { title: string; text: string; isOver?: boolean }) {
  const { title, text, isOver = false } = props;
  return (
    <Card shadow="high" className="p-4">
      <div className="text-sm font-semibold">{title}</div>
      <p className="mt-1 text-xs text-low">{text}</p>
      <div className="mt-4 grid grid-cols-12 gap-1">
        {Array.from({ length: 24 }, (_, hour) => (
          <span
            key={hour}
            style={{ animationDelay: `${hour * 25}ms` }}
            className={clsx(
              "h-5 animate-fade-in rounded-xs animate-duration-200 fill-mode-both motion-reduce:animate-none",
              isOver
                ? "bg-(--orange-9)"
                : hour < 7
                  ? "bg-(--orange-7)"
                  : "bg-(--neutral-4)",
            )}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xxs text-low">
        <span>Mon 10:02</span>
        <span>Tue 10:02</span>
      </div>
    </Card>
  );
}
