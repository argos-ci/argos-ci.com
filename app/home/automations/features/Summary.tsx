"use client";

import clsx from "clsx";
import { CalendarClockIcon } from "lucide-react";
import { useState } from "react";

import {
  STEP_ICONS,
  SUMMARY_COUNTS,
} from "@/app/automations/features/WorkflowParts";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { SceneCard, SceneHeader, ScenePane } from "@/components/SceneCard";
import { SmallTitle } from "@/components/Typography";
import { useScript } from "@/components/useScript";

/** How often it runs, and the SUMMARY_COUNTS of that Monday. */
const SCHEDULES = [
  {
    label: "Every day",
    when: "Every day at 9:00 AM",
    since: "Sunday, Dec 13",
    counts: [3, 2, 0, 0],
  },
  {
    label: "Every weekday",
    when: "Every weekday at 9:00 AM",
    since: "Friday, Dec 11",
    counts: [12, 9, 1, 1],
  },
  {
    label: "Every week",
    when: "Every Monday at 9:00 AM",
    since: "Monday, Dec 7",
    counts: [48, 37, 5, 2],
  },
];

const CHANNELS = [
  { key: "email", label: "Email", title: "[acme/web] Activity summary" },
  { key: "slack", label: "Slack", title: "#frontend-reviews" },
  { key: "teams", label: "Teams", title: "Frontend reviews" },
  { key: "discord", label: "Discord", title: "#frontend-reviews" },
] as const;

/** Less and less often. */
const SCRIPT = [0, 1, 2];
const TIMES = [1100, 2200];

/** The schedule of a rule, and the summary it sends. The reader sets both. */
export function Summary() {
  const {
    ref,
    value: scheduleIndex,
    setValue: setScheduleIndex,
  } = useScript(SCRIPT, TIMES);
  const [channelIndex, setChannelIndex] = useState(0);
  const schedule = SCHEDULES[scheduleIndex]!;
  const channel = CHANNELS[channelIndex]!;
  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <SmallTitle className="min-w-0">
          <CalendarClockIcon className="size-3.5 shrink-0 text-(--orange-11)" />
          <span className="truncate">Activity summary</span>
        </SmallTitle>
        <Chip className="shrink-0 text-xxs max-sm:hidden">{schedule.when}</Chip>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 sm:grid-cols-[14rem_1fr] md:grid-cols-[17rem_1fr]">
        <div className="flex flex-col justify-center gap-6 p-4 sm:px-5">
          <fieldset>
            <legend className="mb-2 text-xxs font-semibold text-low">
              Repeats
            </legend>
            <div className="flex flex-col gap-1.5">
              {SCHEDULES.map(({ label }, index) => {
                const isChosen = index === scheduleIndex;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={isChosen}
                    onClick={() => setScheduleIndex(index)}
                    className={clsx(
                      "flex h-9 cursor-pointer items-center gap-2.5 rounded-lg border px-3 text-xs font-medium transition duration-200",
                      isChosen
                        ? "border-(--orange-8) bg-(--orange-2)"
                        : "text-low hover:border-(--neutral-8)",
                    )}
                  >
                    <span
                      className={clsx(
                        "grid size-3.5 place-items-center rounded-full border transition-colors",
                        isChosen && "border-(--orange-9)",
                      )}
                    >
                      <span
                        className={clsx(
                          "size-1.5 rounded-full transition-colors",
                          isChosen && "bg-(--orange-9)",
                        )}
                      />
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-xxs font-semibold text-low">
              Sent by
            </legend>
            <div className="grid grid-cols-4 gap-1.5">
              {CHANNELS.map(({ key, label }, index) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={index === channelIndex}
                  aria-label={label}
                  onClick={() => {
                    setChannelIndex(index);
                    // The schedule stops changing by itself too.
                    setScheduleIndex(scheduleIndex);
                  }}
                  className={clsx(
                    "grid h-10 cursor-pointer place-items-center rounded-lg border transition duration-200 [&_img]:size-4.5 [&_svg]:size-4.5",
                    index === channelIndex
                      ? "border-(--orange-8) bg-(--orange-2)"
                      : "hover:border-(--neutral-8)",
                  )}
                >
                  {STEP_ICONS[key]}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <ScenePane className="p-3 sm:p-6">
          <Card shadow="high" className="w-full max-w-108 overflow-hidden">
            <div className="flex h-10 items-center gap-2 border-b-[0.5px] px-3 text-xs font-medium sm:px-4 [&_img]:size-4 [&_svg]:size-4">
              {STEP_ICONS[channel.key]}
              <span className="truncate">{channel.title}</span>
            </div>
            <div className="p-3 sm:p-5">
              <div className="font-accent text-lg font-medium">
                Activity summary
              </div>
              <div className="mb-4 text-xs text-low">
                Since {schedule.since}, 9:00 AM
              </div>
              <dl className="grid grid-cols-2 gap-2">
                {SUMMARY_COUNTS.map((label, index) => (
                  <div
                    key={label}
                    className="flex flex-col-reverse rounded-lg border-[0.5px] bg-subtle px-2.5 py-2 sm:px-3"
                  >
                    <dt className="truncate text-xxxs text-low sm:text-xxs">
                      {label}
                    </dt>
                    <dd
                      key={scheduleIndex}
                      style={{ animationDelay: `${index * 60}ms` }}
                      className="animate-slide-up-fade font-accent text-xl leading-tight font-medium tabular-nums animate-duration-300 fill-mode-both motion-reduce:animate-none"
                    >
                      {schedule.counts[index]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Card>
        </ScenePane>
      </div>
    </SceneCard>
  );
}
