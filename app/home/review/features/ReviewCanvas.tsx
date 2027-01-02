"use client";

import clsx from "clsx";
import { ArrowUpIcon } from "lucide-react";
import { useState } from "react";

import { andrewAvatar, ninaAvatar } from "@/app/assets/people/library";
import { Badge } from "@/components/Badge";
import { DotIndicator } from "@/components/DotIndicator";
import { PersonAvatar } from "@/components/PersonAvatar";
import { PRODUCT_SHOT_SIZE, ProductShot } from "@/components/ProductShot";
import { SceneCard, SceneHeader } from "@/components/SceneCard";
import type { ThemeImageProps } from "@/components/ThemeImage";

import { PullRequestTitle } from "./PullRequestTitle";

/** Where the reader pinned a comment, in percents of the screenshot. */
type Spot = { x: number; y: number };

/**
 * A build under review. Clicking the changes pins a comment of the reader's
 * own, at the end of the thread.
 */
export function ReviewCanvas() {
  const [spot, setSpot] = useState<Spot | null>(null);
  return (
    <SceneCard>
      <Toolbar />
      <div className="grid min-h-0 flex-1 sm:grid-cols-[1fr_17rem]">
        <Panes spot={spot} onPin={setSpot} />
        <Activity spot={spot} />
      </div>
    </SceneCard>
  );
}

function Toolbar() {
  return (
    <SceneHeader>
      <PullRequestTitle />
      <div className="flex shrink-0 items-center gap-2">
        <Badge className="gap-1.5 border-(--success-7) text-xxs text-(--success-11) max-sm:hidden">
          <DotIndicator variant="success" />
          Approved
        </Badge>
        <div className="flex -space-x-1.5">
          <PersonAvatar src={andrewAvatar} className="size-6" />
          <PersonAvatar src={ninaAvatar} className="size-6" />
        </div>
      </div>
    </SceneHeader>
  );
}

function Panes(props: { spot: Spot | null; onPin: (spot: Spot) => void }) {
  const { spot, onPin } = props;
  return (
    // Below a tablet's width the baseline steps aside: the changes and the
    // thread tell the story.
    <div className="grid content-center gap-4 border-b-[0.5px] bg-subtle p-4 sm:border-r-[0.5px] sm:border-b-0 sm:p-5 md:grid-cols-2">
      <Pane title="Baseline" className="max-md:hidden">
        <ProductShot state="baseline" className={SHOT} />
      </Pane>
      <Pane title="Changes" isDanger>
        <button
          type="button"
          aria-label="Pin a comment on the changes"
          className="block w-full cursor-crosshair text-left"
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            // From the keyboard there is no point: the middle of the picture.
            const isPointed = event.detail > 0;
            onPin({
              x: isPointed
                ? ((event.clientX - box.left) / box.width) * 100
                : 32,
              y: isPointed
                ? ((event.clientY - box.top) / box.height) * 100
                : 57,
            });
          }}
        >
          <ProductShot state="regression" mask className={SHOT} />
        </button>
        {/* Right of the price the change lost. */}
        <Pin number={1} x={84} y={36} isPinging={!spot} />
        {spot ? <Pin key={`${spot.x}-${spot.y}`} number={2} {...spot} /> : null}
      </Pane>
    </div>
  );
}

const SHOT = "w-full rounded-lg border-[0.5px] shadow-xs";

function Pane(props: {
  title: string;
  isDanger?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const { title, isDanger = false, className, children } = props;
  return (
    <div className={clsx("flex flex-col gap-2.5", className)}>
      <div
        className={clsx(
          "text-xxs inline-flex items-center justify-center gap-1.5 rounded-lg border-[0.5px] py-0.5 font-semibold md:py-1",
          isDanger ? "border-(--danger-6)" : "border-(--neutral-6)",
        )}
      >
        <DotIndicator variant={isDanger ? "danger" : "neutral"} />
        {title}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

function Pin(props: {
  number: number;
  x: number;
  y: number;
  isPinging?: boolean;
}) {
  const { number, x, y, isPinging = false } = props;
  return (
    <span
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-hidden
    >
      {isPinging ? (
        <span className="absolute inset-0 animate-ping rounded-full bg-(--pink-9) opacity-40 motion-reduce:hidden" />
      ) : null}
      <span className="relative grid size-5 animate-pop place-items-center rounded-full bg-(--pink-9) text-xxs font-semibold text-white shadow-md/20 ring-2 ring-(--neutral-1) motion-reduce:animate-none">
        {number}
      </span>
    </span>
  );
}

/** What the reader says, from where they pinned it. */
function getComment(spot: Spot) {
  const x = (spot.x / 100) * PRODUCT_SHOT_SIZE.width;
  const y = (spot.y / 100) * PRODUCT_SHOT_SIZE.height;
  if (y < 38) {
    return "The header didn’t move, good.";
  }
  if (x < 190) {
    return "Love how big the picture is now.";
  }
  return y < 104
    ? "The price has to stay right here."
    : "Everything fits, even on one line.";
}

/**
 * The verdicts get a coloured chip on the avatar, a comment gets none: the
 * missing chip is what tells the eye a reply is not a decision.
 */
const VERDICT_COLORS = {
  approved: "text-(--success-11)",
  rejected: "text-(--danger-11)",
};

type ActivityEvent = {
  name: string;
  /** Without one, it is the reader. */
  avatar?: ThemeImageProps["src"];
  verdict?: keyof typeof VERDICT_COLORS;
  /** What they did, when it is not a verdict. */
  action?: string;
  time: string;
  comment?: React.ReactNode;
  /** Number of the pin on the screenshot this comment is attached to. */
  pin?: number;
  reactions?: string;
};

/**
 * The review rule, told as a thread: one rejection blocks, and only the
 * rejecting reviewer's next review lifts it.
 *
 * Andrew approves, Nina catches what he missed and rejects with a comment
 * pinned to the spot, Andrew replies and pushes a fix, and Nina approves the
 * new build. Every verdict stays on the rail: a last-click-wins model could
 * not show that Andrew's approval never went away, and the badge in the
 * toolbar reads Approved only because Nina's latest review is one.
 */
const ACTIVITY: ActivityEvent[] = [
  {
    name: "Andrew",
    avatar: andrewAvatar,
    verdict: "approved",
    time: "12m ago",
  },
  {
    name: "Nina",
    avatar: ninaAvatar,
    verdict: "rejected",
    time: "8m ago",
    comment: (
      <>
        <span className="text-(--violet-11)">@Andrew</span> The larger picture
        looks good, but the price is gone
      </>
    ),
    pin: 1,
    reactions: "👍 1",
  },
  {
    name: "Andrew",
    avatar: andrewAvatar,
    action: "replied",
    time: "5m ago",
    comment: "Good catch, fixing now.",
  },
  {
    name: "Nina",
    avatar: ninaAvatar,
    verdict: "approved",
    time: "just now",
    comment: "Fixed in 3f2a1c, looks right.",
  },
];

function Activity(props: { spot: Spot | null }) {
  const { spot } = props;
  const events: ActivityEvent[] = spot
    ? [
        ...ACTIVITY,
        {
          name: "You",
          action: "commented",
          time: "just now",
          comment: getComment(spot),
          pin: 2,
        },
      ]
    : ACTIVITY;
  return (
    <div className="flex min-h-0 flex-col">
      {/* As tall as the card: a comment more pushes the oldest event out at
          the top, like a thread scrolled to its end. */}
      <div className="relative min-h-0 flex-1 overflow-hidden mask-t-from-95% sm:flex sm:flex-col sm:justify-end">
        <ol aria-label="Activity" className="flex flex-col gap-4 p-3">
          {events.map((event, index) => (
            <ActivityRow
              key={`${event.name}-${event.time}`}
              event={event}
              // The thread comes in one event at a time, until the reader
              // writes: then only their comment does.
              delay={spot ? (event.avatar ? null : 0) : 300 + index * 350}
              last={index === events.length - 1}
            />
          ))}
        </ol>
      </div>
      {/* Pinned to the bottom: the rail is short next to two screenshot panes,
          and the composer is what says the thread is still open. */}
      <div className="mt-auto flex items-center gap-2 border-t-[0.5px] px-3 py-2">
        <span className="text-xs text-subtle">Leave a reply…</span>
        <span className="ml-auto grid size-5 shrink-0 place-items-center rounded-full border-[0.5px]">
          <ArrowUpIcon className="size-3 text-low" />
        </span>
      </div>
    </div>
  );
}

function ActivityRow(props: {
  event: ActivityEvent;
  /** When it comes in, in milliseconds; null when it is already there. */
  delay: number | null;
  last: boolean;
}) {
  const { event, delay, last } = props;
  return (
    <li
      style={{ animationDelay: `${delay ?? 0}ms` }}
      className={clsx(
        "relative flex gap-2.5",
        delay === null
          ? null
          : "animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-none",
      )}
    >
      {/* The rail runs from under this avatar into the gap below, so it stops
          at the last event rather than trailing off the end of the list. */}
      {last ? null : (
        <span
          className="absolute top-7 -bottom-4 left-3 w-px -translate-x-1/2 bg-(--neutral-6)"
          aria-hidden
        />
      )}
      <PersonAvatar
        src={event.avatar}
        verdict={event.verdict}
        // The size of the avatar, not of the row: the chip is on its corner.
        className="size-6 self-start"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-xs font-medium">{event.name}</span>
          <span
            className={clsx(
              "text-xs",
              event.verdict ? VERDICT_COLORS[event.verdict] : "text-low",
            )}
          >
            {event.verdict ?? event.action}
          </span>
          <span className="text-xxs text-low"> • {event.time}</span>
        </div>
        {event.comment ? (
          <p className="mt-1 text-xs text-low">
            {event.pin ? <PinRef>{event.pin}</PinRef> : null}
            {event.comment}
          </p>
        ) : null}
        {event.reactions ? (
          <div className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-(--neutral-3) px-2 py-0.5 text-xxs font-medium text-(--neutral-11)">
            {event.reactions}
          </div>
        ) : null}
      </div>
    </li>
  );
}

/** Ties a comment back to its pin on the screenshot, by number. */
function PinRef(props: { children: React.ReactNode }) {
  return (
    <span className="mr-1 inline-grid size-3.5 translate-y-px place-items-center rounded-full bg-(--pink-9) align-middle text-xxxs font-semibold text-white">
      {props.children}
    </span>
  );
}
