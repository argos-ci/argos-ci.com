"use client";

import clsx from "clsx";
import { CheckIcon, WavesIcon } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Chip } from "@/components/Chip";
import { DotIndicator } from "@/components/DotIndicator";
import { ProductShot } from "@/components/ProductShot";
import { SceneCard, SceneHeader, ScenePane } from "@/components/SceneCard";
import { SmallTitle } from "@/components/Typography";
import { useScript } from "@/components/useScript";

const TOTAL_BUILDS = 28;

type Change = {
  file: string;
  title: string;
  device: string;
  width: string;
  occurrences: number;
  noise: number;
  seed?: number;
};

/**
 * The changed tests of a build under review. Each one carries the badge Argos
 * computes from the auto-approved builds of the last 7 days: how many of them
 * showed exactly this change. Two flakes, two real changes, so the badge reads
 * as a verdict per test rather than a decoration on the list.
 */
const CHANGES: Change[] = [
  {
    file: "cart.spec.ts",
    title: "empty cart",
    device: "Desktop",
    width: "1280px",
    occurrences: 12,
    noise: 0.2,
    seed: 3,
  },
  {
    file: "sneakers.spec.ts",
    title: "product list",
    device: "Desktop",
    width: "1440px",
    occurrences: 4,
    noise: 0.35,
    seed: 7,
  },
  {
    file: "sneakers.spec.ts",
    title: "product page",
    device: "Mobile",
    width: "480px",
    occurrences: 0,
    noise: 0,
  },
  {
    file: "sneakers.spec.ts",
    title: "size picker",
    device: "Tablet",
    width: "1024px",
    occurrences: 0,
    noise: 0,
  },
];

const SCRIPT = [0, 2, 1];
const TIMES = [1600, 3200];

/** The list, and what Argos knows about the change the reader selects. */
export function FlakyIndicator() {
  const {
    ref,
    value: current,
    setValue: setCurrent,
    isChosen,
  } = useScript(SCRIPT, TIMES);
  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <SmallTitle className="min-w-0">
          <DotIndicator variant="danger" />
          <span className="truncate">{CHANGES.length} changed tests</span>
        </SmallTitle>
        <Badge className="shrink-0">Build 12</Badge>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 sm:grid-cols-[1.15fr_1fr]">
        <ol className="flex flex-col gap-1 p-2">
          {CHANGES.map((change, index) => (
            <li key={change.title} className="flex flex-1">
              <ChangeRow
                {...change}
                isSelected={index === current}
                onClick={() => setCurrent(index)}
              />
            </li>
          ))}
        </ol>
        <ScenePane className="p-5 sm:px-8">
          <div aria-live={isChosen ? "polite" : "off"} className="w-full">
            <Occurrences
              key={current}
              occurrences={CHANGES[current]!.occurrences}
            />
          </div>
        </ScenePane>
      </div>
    </SceneCard>
  );
}

function ChangeRow(
  props: Change & {
    isSelected: boolean;
    onClick: () => void;
  },
) {
  const {
    file,
    title,
    device,
    width,
    occurrences,
    noise,
    seed,
    isSelected,
    onClick,
  } = props;
  const isFlaky = occurrences > 1;
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onClick}
      className={clsx(
        "flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-200",
        isSelected ? "bg-(--neutral-4)" : "hover:bg-(--neutral-3)",
      )}
    >
      <ProductShot
        state="regression"
        mask
        noise={noise}
        noiseSeed={seed}
        className="h-12 w-auto shrink-0 rounded border-[0.5px]"
      />
      <span className="min-w-0 flex-1">
        {/* On phones the file and the viewport width would push both lines
            into an ellipsis; the title and the device still name the test. */}
        <span className="block truncate text-xs font-medium">
          <span className="max-md:hidden">{file} › </span>
          {title}
        </span>
        <span className="mt-0.5 block truncate text-xxs text-low">
          {device}
          <span className="max-sm:hidden"> · {width}</span>
        </span>
      </span>
      <Chip
        icon={isFlaky ? WavesIcon : CheckIcon}
        variant={isFlaky ? "danger" : "success"}
        className="shrink-0 text-xs"
      >
        {isFlaky ? `${occurrences} / ${TOTAL_BUILDS}` : "Stable"}
      </Chip>
    </button>
  );
}

/** The builds of the week, the ones that showed this very change in red. */
function Occurrences(props: { occurrences: number }) {
  const { occurrences } = props;
  const isFlaky = occurrences > 1;
  return (
    <div>
      <div className="text-xxs font-semibold text-low">
        Same change, last 7 days
      </div>
      <div className="mt-1 font-accent text-5xl font-medium tabular-nums">
        {occurrences}
        <span className="text-2xl text-subtle"> / {TOTAL_BUILDS}</span>
      </div>
      <div aria-hidden className="mt-5 flex h-12 items-end gap-[3px]">
        {Array.from({ length: TOTAL_BUILDS }, (_, build) => {
          // Spread over the week: 5 and 28 have no common factor, so each
          // build gets a rank of its own.
          const isOccurrence = (build * 5) % TOTAL_BUILDS < occurrences;
          return (
            <span
              key={build}
              style={{ animationDelay: `${build * 18}ms` }}
              className={clsx(
                "flex-1 origin-bottom animate-grow-up rounded-xs motion-reduce:animate-none",
                isOccurrence
                  ? "h-full bg-(--danger-9)"
                  : "h-1/3 bg-(--neutral-6)",
              )}
            />
          );
        })}
      </div>
      <div className="mt-5 flex items-center gap-1.5 text-sm font-medium">
        {isFlaky ? (
          <WavesIcon className="size-4 text-(--danger-10)" />
        ) : (
          <CheckIcon className="size-4 text-(--success-10)" />
        )}
        {isFlaky ? "This change is flaky" : "This change is new"}
      </div>
      {/* As tall with one line as with two. */}
      <p className="mt-1 min-h-8 text-xs text-balance text-low">
        {isFlaky
          ? `${occurrences} of ${TOTAL_BUILDS} auto-approved builds showed the same one.`
          : "No auto-approved build showed it. It needs a review."}
      </p>
    </div>
  );
}
