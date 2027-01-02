"use client";

import clsx from "clsx";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import { ProductShot } from "@/components/ProductShot";
import { SmallTitle } from "@/components/Typography";
import { useScript } from "@/components/useScript";

/** What the SDK does before it captures, and the diffs each one avoids. */
const DEFAULTS = [
  { label: "Wait for fonts", diffs: 13 },
  { label: "Wait for images", diffs: 9 },
  { label: "Hide carets and scrollbars", diffs: 6 },
  { label: "Pause GIFs", diffs: 4 },
];
const NOISE = DEFAULTS.reduce((total, { diffs }) => total + diffs, 0);
/** The picture and the price, which did change. */
const REAL_CHANGES = 2;

/** All off, then one more turned on at each step. */
const SCRIPT = [0, 1, 2, 3, 4].map((count) =>
  DEFAULTS.map((_, index) => index < count),
);
const TIMES = [900, 1500, 2100, 2700];

/**
 * The SDK's capture defaults, as switches: each one takes its share of the
 * noise out of the screenshot, and the real change is what's left.
 */
export function Stabilization() {
  const { ref, value: isOn, setValue: setIsOn } = useScript(SCRIPT, TIMES);
  const noise = DEFAULTS.reduce(
    (total, { diffs }, index) => (isOn[index] ? total : total + diffs),
    0,
  );
  const isClean = noise === 0;
  return (
    <Card
      ref={ref}
      shadow="high"
      className="mx-auto grid w-full max-w-120 animate-slide-up-fade grid-cols-[1.15fr_1fr] overflow-hidden text-left animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex h-10 items-center justify-between gap-2 border-b-[0.5px] px-3">
          <SmallTitle className="max-sm:hidden">Screenshot</SmallTitle>
          <Badge
            className={clsx(
              "whitespace-nowrap tabular-nums",
              isClean
                ? "border-(--success-6) text-(--success-11)"
                : "border-(--danger-6) text-(--danger-11)",
            )}
          >
            <DotIndicator variant={isClean ? "success" : "danger"} />
            {noise + REAL_CHANGES} diffs
          </Badge>
        </div>
        <div className="flex flex-1 items-center bg-subtle p-3">
          <ProductShot
            noise={noise / NOISE}
            state="regression"
            mask
            className="w-full rounded-md border-[0.5px]"
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-col border-l-[0.5px]">
        <div className="flex h-10 items-center border-b-[0.5px] px-3">
          <SmallTitle>Argos SDK</SmallTitle>
        </div>
        <ul className="flex flex-1 flex-col divide-y-[0.5px]">
          {DEFAULTS.map(({ label }, index) => (
            <li key={label} className="flex flex-1">
              <button
                type="button"
                role="switch"
                aria-checked={isOn[index]}
                onClick={() =>
                  setIsOn(
                    isOn.map((value, other) =>
                      other === index ? !value : value,
                    ),
                  )
                }
                className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-3 text-left text-xxs font-medium transition-colors hover:bg-(--neutral-3) sm:text-xs"
              >
                {label}
                <span
                  aria-hidden
                  className={clsx(
                    "flex h-4 w-7 shrink-0 rounded-full p-0.5 transition-colors duration-300",
                    isOn[index] ? "bg-(--primary-9)" : "bg-(--neutral-7)",
                  )}
                >
                  <span
                    className={clsx(
                      "size-3 rounded-full bg-white shadow-xs transition-transform duration-300 ease-outer",
                      isOn[index] && "translate-x-3",
                    )}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
