"use client";

import clsx from "clsx";
import { useState } from "react";

import { Grid } from "@/components/Grid";
import { LocalDollar, LocalString } from "@/components/IntlFormat";
import { useInViewport } from "@/components/useInViewport";

import { getPrices, SCENARIOS } from "./prices";

/**
 * The same month on Argos and on the competitors with published prices, on one
 * scale: a bar twice as long costs twice as much.
 */
export function PriceBars() {
  const [index, setIndex] = useState(1);
  // The bars grow once, when the reader gets to them.
  const { ref, hasEntered } = useInViewport<HTMLDivElement>();

  const scenario = SCENARIOS[index];
  if (!scenario) {
    throw new Error(`Invalid index ${index}`);
  }
  const lines = getPrices(scenario.usage);
  const max = Math.max(...lines.map((line) => line.price));

  return (
    <>
      <div
        role="group"
        aria-label="Screenshots per month"
        className="grid grid-cols-3 divide-x border-t"
      >
        {SCENARIOS.map(({ label, usage }, scenarioIndex) => {
          const isCurrent = scenarioIndex === index;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => setIndex(scenarioIndex)}
              className={clsx(
                "relative flex cursor-pointer flex-col px-3 py-4 text-left transition-colors duration-200 sm:px-6 sm:py-5",
                isCurrent ? "bg-subtle" : "text-low hover:bg-subtle",
              )}
            >
              <span
                aria-hidden
                className={clsx(
                  "absolute inset-x-0 top-0 h-0.5 bg-(--primary-9) transition-opacity duration-200",
                  isCurrent ? "opacity-100" : "opacity-0",
                )}
              />
              <span className="text-[0.8125rem] font-semibold sm:text-base">
                {label}
              </span>
              <span className="text-xs text-low sm:text-sm">
                <LocalString
                  value={usage.screenshots + usage.storybookScreenshots}
                />{" "}
                screenshots a month
              </span>
            </button>
          );
        })}
      </div>
      <div ref={ref} className="relative border-t bg-subtle">
        <Grid
          x={-1}
          y={-1}
          className="absolute inset-0 mask-[linear-gradient(90deg,transparent,black_40%,transparent)] text-(--neutral-4) max-md:hidden"
        />
        <dl className="relative divide-y">
          {lines.map((line, lineIndex) => {
            const isArgos = lineIndex === 0;
            return (
              <div
                key={line.name}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-4 md:h-30 md:grid-cols-[calc(--spacing(45)-1px)_1fr_--spacing(45)] md:gap-0 md:p-0"
              >
                <dt className="md:px-10">
                  <span
                    className={clsx(
                      "block font-accent text-lg font-medium",
                      isArgos && "text-(--primary-11)",
                    )}
                  >
                    {line.name}
                  </span>
                  <span className="block text-xs text-low">{line.note}</span>
                </dt>
                <dd className="text-right md:order-3 md:px-6 md:text-left">
                  <span
                    className={clsx(
                      "block font-accent text-2xl font-medium tabular-nums",
                      isArgos && "text-(--primary-11)",
                    )}
                  >
                    <LocalDollar value={line.price} />
                  </span>
                  <span className="block text-xs text-low">
                    {line.ratio ? `${line.ratio} the price` : "a month"}
                  </span>
                </dd>
                <dd
                  aria-hidden
                  className="h-6 max-md:col-span-2 md:order-2 md:h-15"
                >
                  <div
                    className={clsx(
                      "h-full origin-left transition-[width,scale] duration-700 ease-outer motion-reduce:transition-none",
                      !hasEntered && "scale-x-0 motion-reduce:scale-x-100",
                      isArgos
                        ? "bg-linear-to-r from-(--primary-11) to-(--primary-9)"
                        : "bg-(--neutral-6)",
                    )}
                    style={{ width: `${(line.price / max) * 100}%` }}
                  />
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </>
  );
}
