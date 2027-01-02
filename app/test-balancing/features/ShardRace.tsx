"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";

import { CellTab } from "@/components/CellTab";
import { useInViewport } from "@/components/useInViewport";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";

import {
  formatDuration,
  type PlacedFile,
  SETUP_DURATION,
  SHARD_COUNT,
  type Split,
  splitByCount,
  splitByTime,
  TEST_FILES,
} from "../suite";
import { MINUTE, MINUTE_LINES, toLength } from "./timeline";

type Mode = "count" | "time";

const SPLITS: Record<Mode, Split> = {
  count: splitByCount(SHARD_COUNT),
  time: splitByTime(SHARD_COUNT),
};

const TABS: { mode: Mode; title: string; text: string }[] = [
  {
    mode: "count",
    title: "Split by count",
    text: "What --shard does on its own",
  },
  { mode: "time", title: "Split by time", text: "What Argos does" },
];

/** As many minutes as it takes to show the slowest run, up to a line. */
const MINUTES = Math.ceil(SPLITS.count.duration / 60);

/** How long the problem stays on screen before Argos solves it. */
const HOLD = 1800;

/**
 * The same files on the same machines, split by count then by time. One minute
 * is one cell: on large screens, the lines of the page are the time axis.
 *
 * It starts on the split Playwright makes and goes to Argos's on its own,
 * once. A reader who picks a tab, or asked for less motion, is left alone.
 */
export function ShardRace() {
  const [picked, setPicked] = useState<Mode | null>(null);
  const [hasPlayed, setHasPlayed] = useState(false);
  const isReduced = usePrefersReducedMotion();
  const { ref, hasEntered } = useInViewport<HTMLDivElement>();
  const mode = picked ?? (isReduced || hasPlayed ? "time" : "count");
  const { files, ends, duration } = SPLITS[mode];
  const slowest = SPLITS.count.duration;

  useEffect(() => {
    if (!hasEntered || isReduced) {
      return;
    }
    const timeout = window.setTimeout(() => setHasPlayed(true), HOLD);
    return () => window.clearTimeout(timeout);
  }, [hasEntered, isReduced]);

  return (
    <div>
      <div
        role="group"
        aria-label="How the tests are split"
        className="grid grid-cols-2 divide-x"
      >
        {TABS.map((tab) => (
          <CellTab
            key={tab.mode}
            isCurrent={tab.mode === mode}
            onClick={() => setPicked(tab.mode)}
            className="justify-between gap-x-4 gap-y-1 px-4 py-4 sm:flex-row! sm:items-center sm:px-6 md:h-30 md:px-10"
          >
            <span>
              <span className="block font-semibold">{tab.title}</span>
              <span className="block text-xs text-low sm:text-sm">
                {tab.text}
              </span>
            </span>
            <span
              className={clsx(
                "font-accent text-2xl font-medium whitespace-nowrap tabular-nums md:text-3xl lg:text-4xl",
                tab.mode === "time" && "text-(--primary-11)",
              )}
            >
              {formatDuration(SPLITS[tab.mode].duration)}
            </span>
          </CellTab>
        ))}
      </div>
      <div
        ref={ref}
        role="img"
        aria-label={`${SHARD_COUNT} shards. Split by count, they finish after ${SPLITS.count.ends.map(formatDuration).join(", ")}. Split by time, after ${SPLITS.time.ends.map(formatDuration).join(", ")}.`}
        className={clsx(
          MINUTE,
          "relative cursor-default overflow-hidden border-t bg-subtle select-none [--label:2.75rem] sm:[--label:5rem] md:[--label:6.5rem] xl:[--label:calc(--spacing(45)-1px)]",
        )}
      >
        {/* One line a minute. */}
        <div
          className="absolute inset-y-0 right-0 left-(--label)"
          style={MINUTE_LINES}
        />
        <div className="relative h-15 border-b">
          <Finish end={duration}>
            <span className="text-(--primary-11)">CI done</span>{" "}
            {formatDuration(duration)}
          </Finish>
        </div>
        <div className="relative">
          {ends.map((end, shard) => (
            <div key={shard} className="relative h-15 border-b">
              <span className="absolute inset-y-0 left-0 flex w-(--label) items-center pl-4 font-mono text-xxs text-low sm:pl-6 sm:text-xs xl:pl-10">
                <span className="max-sm:hidden">shard&nbsp;</span>
                {shard + 1}/{SHARD_COUNT}
              </span>
              <Block start={0} length={SETUP_DURATION}>
                <span className="block size-full rounded-sm bg-(--neutral-5)" />
              </Block>
              {/* What the other machines do until the slowest is done. */}
              <Block
                key={mode}
                start={end}
                length={duration - end}
                className="animate-fade-in animate-delay-500 animate-duration-500 fill-mode-both motion-reduce:animate-none"
              >
                <span
                  className="flex size-full items-center overflow-hidden rounded-sm pl-2 text-xxxs font-medium whitespace-nowrap text-low sm:pl-3 sm:text-xs"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, var(--neutral-5) 0 1px, transparent 1px 6px)",
                  }}
                >
                  {duration - end >= 60 ? (
                    <span className="rounded bg-subtle px-1.5 py-0.5">
                      Waits {formatDuration(duration - end)}
                    </span>
                  ) : null}
                </span>
              </Block>
            </div>
          ))}
          {/* Every file is the same element in both splits: it moves. */}
          {TEST_FILES.map((file, index) => (
            <File
              key={file.name}
              file={files.find((placed) => placed.name === file.name)!}
              index={index}
            />
          ))}
          <div
            aria-hidden
            className="absolute inset-y-0 left-(--label) w-px bg-(--primary-9) transition-transform duration-700 ease-outer motion-reduce:transition-none"
            style={{ transform: toTranslate(duration) }}
          />
          {/* What is left of the other split's run, once Argos is done. */}
          <Block
            start={duration}
            length={slowest - duration}
            className={clsx(
              "h-full! py-0! transition-opacity duration-500 motion-reduce:transition-none",
              mode === "time" ? "opacity-100 delay-500" : "opacity-0",
            )}
          >
            <span className="flex size-full items-center justify-center bg-linear-to-r from-(--success-4) to-(--success-3)/40">
              <span className="text-center font-accent text-sm leading-tight font-medium text-(--success-11) sm:text-xl">
                {formatDuration(slowest - SPLITS.time.duration)}
                <span className="block font-sans text-xxs sm:text-xs">
                  saved per run
                </span>
              </span>
            </span>
          </Block>
        </div>
        <div className="relative h-10 md:h-15">
          {Array.from({ length: MINUTES }, (_, minute) => (
            <span
              key={minute}
              className={clsx(
                "absolute top-2 left-(--label) pl-1 font-mono text-xxxs text-low sm:pl-1.5 sm:text-xxs",
                minute % 2 === 1 && "max-sm:hidden",
              )}
              style={{ transform: toTranslate(minute * 60) }}
            >
              {minute}m
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function toTranslate(seconds: number) {
  return `translateX(${toLength(seconds)})`;
}

/** A stretch of time in the row of a shard. */
function Block(props: {
  start: number;
  length: number;
  className?: string;
  children: React.ReactNode;
}) {
  const { start, length, className, children } = props;
  return (
    <span
      aria-hidden
      className={clsx("absolute top-0 h-[59px] py-2 pr-0.5 pl-px", className)}
      style={{
        left: `calc(var(--label) + ${toLength(start)})`,
        width: toLength(length),
      }}
    >
      {children}
    </span>
  );
}

/** From this long, a file is one of those that hold a shard back. */
const SLOW = 120;

function File(props: { file: PlacedFile; index: number }) {
  const { file, index } = props;
  const isSlow = file.duration >= SLOW;
  return (
    <span
      aria-hidden
      className="absolute top-0 left-(--label) h-[59px] py-2 pr-0.5 pl-px transition-transform duration-700 ease-outer motion-reduce:transition-none"
      style={{
        width: toLength(file.duration),
        transform: `${toTranslate(file.start)} translateY(${file.shard * 60}px)`,
        transitionDelay: `${index * 25}ms`,
      }}
    >
      <span
        className={clsx(
          "flex size-full items-center overflow-hidden rounded-sm border px-1.5 font-mono text-xxxs sm:px-2 sm:text-xxs",
          isSlow
            ? "border-(--primary-10) bg-(--primary-9) text-white"
            : "border-(--primary-6) bg-(--primary-3) text-(--primary-11)",
        )}
      >
        {/* A name cut in half says nothing: short files go without. */}
        <span
          className={clsx(
            "truncate",
            isSlow ? null : file.duration >= 70 ? "max-md:hidden" : "hidden",
          )}
        >
          {file.name}
        </span>
      </span>
    </span>
  );
}

/** When CI is done, on the line that says so. */
function Finish(props: { end: number; children: React.ReactNode }) {
  const { end, children } = props;
  return (
    <span
      aria-hidden
      className="absolute inset-y-0 left-(--label) flex items-end transition-transform duration-700 ease-outer motion-reduce:transition-none"
      style={{ transform: `${toTranslate(end)} translateX(calc(-100% + 1px))` }}
    >
      <span className="flex h-9 items-center gap-1.5 border-r border-(--primary-9) pr-3 text-xs font-semibold whitespace-nowrap tabular-nums sm:text-sm">
        {children}
      </span>
    </span>
  );
}
