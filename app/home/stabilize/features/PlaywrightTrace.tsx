"use client";

import clsx from "clsx";
import { CheckIcon, XIcon } from "lucide-react";

import { playwright } from "@/app/assets/brands/library";
import { Badge } from "@/components/Badge";
import { DotIndicator } from "@/components/DotIndicator";
import { PriceViewfinder, ProductShot } from "@/components/ProductShot";
import { SceneCard, SceneHeader, ScenePane } from "@/components/SceneCard";
import { ThemeImage } from "@/components/ThemeImage";
import { SmallTitle } from "@/components/Typography";
import { useScript } from "@/components/useScript";

/** The frames of the film strip; the page loses its price on the fourth. */
const FRAMES = [
  "baseline",
  "baseline",
  "baseline",
  "regression",
  "regression",
  "regression",
] as const;
const LAST_FRAME = FRAMES.length - 1;

/** The actions of the test, and the frame each one starts on. */
const ACTIONS = [
  { title: 'goto("/sneakers/night-runner")', duration: "412ms", frame: 0 },
  {
    title: 'getByRole("radio", { name: "42" }).click()',
    duration: "38ms",
    frame: 2,
  },
  {
    title: 'getByText("$120").toBeVisible()',
    duration: "5.0s",
    frame: 3,
    isFailed: true,
  },
];

/** One frame after the other, up to the failure. */
const SCRIPT = FRAMES.map((_, index) => index);
const TIMES = [700, 1000, 1300, 1600, 1900];

/**
 * A failed attempt open in the trace viewer: the film strip over time, the
 * actions, and the page as it was then. The reader goes through the strip with
 * the mouse, or picks an action.
 */
export function PlaywrightTrace() {
  const { ref, value: frame, setValue: setFrame } = useScript(SCRIPT, TIMES);
  const action = ACTIONS.findLast((candidate) => candidate.frame <= frame);
  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <SmallTitle className="min-w-0">
          <ThemeImage
            src={playwright.logo}
            alt=""
            className="size-4 shrink-0"
          />
          <span className="truncate">
            Trace<span className="max-sm:hidden"> of product.spec.ts</span>
          </span>
          <span className="shrink-0 text-low">attempt 1</span>
        </SmallTitle>
        <Badge className="shrink-0 border-(--danger-6) text-(--danger-11)">
          <DotIndicator variant="danger" />
          Failed
        </Badge>
      </SceneHeader>
      <div className="relative shrink-0 border-b-[0.5px] bg-subtle px-3 py-2">
        <div className="relative grid grid-cols-6">
          {FRAMES.map((state, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Frame ${index + 1} of ${FRAMES.length}`}
              aria-pressed={index === frame}
              onClick={() => setFrame(index)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setFrame(index);
                }
              }}
              className="cursor-ew-resize px-0.5 sm:px-1"
            >
              <ProductShot
                state={state}
                className={clsx(
                  "mx-auto w-full max-w-28 rounded-sm border-[0.5px] transition-opacity",
                  index > frame && "opacity-50",
                )}
              />
            </button>
          ))}
          {/* Where the reader stands in the recording. */}
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-y-2 left-0 w-1/6 transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${frame * 100}%)` }}
          >
            <span className="absolute inset-y-0 left-1/2 w-px bg-(--danger-9)">
              <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 rounded-b-full bg-(--danger-9)" />
            </span>
          </span>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-[1fr_auto]">
        <div className="flex min-w-0 flex-col">
          <ol className="flex flex-col gap-0.5 p-2">
            {ACTIONS.map((candidate) => {
              const Icon = candidate.isFailed ? XIcon : CheckIcon;
              const isCurrent = candidate === action;
              return (
                <li key={candidate.title}>
                  <button
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() =>
                      setFrame(
                        candidate.isFailed ? LAST_FRAME : candidate.frame,
                      )
                    }
                    className={clsx(
                      "flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left font-mono text-xxs transition-colors",
                      candidate.isFailed && "text-(--danger-11)",
                      isCurrent
                        ? candidate.isFailed
                          ? "bg-(--danger-3)"
                          : "bg-(--neutral-4)"
                        : "hover:bg-(--neutral-3)",
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={clsx(
                        "size-3 shrink-0",
                        !candidate.isFailed && "text-(--success-11)",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {candidate.title}
                    </span>
                    <span
                      className={clsx(
                        "shrink-0",
                        !candidate.isFailed && "text-low",
                      )}
                    >
                      {candidate.duration}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p
            className={clsx(
              "mt-auto border-t-[0.5px] px-4 py-3 font-mono text-xxs leading-relaxed text-(--danger-11) transition-opacity duration-300 max-sm:hidden",
              action?.isFailed ? null : "opacity-0",
            )}
          >
            Timed out 5000ms waiting for expect(locator).toBeVisible()
            <br />
            <span className="text-low">Received: element(s) not found</span>
          </p>
        </div>
        <ScenePane className="p-3">
          <div className="relative w-full max-w-64 sm:w-64">
            <ProductShot
              state={FRAMES[frame]!}
              className="w-full rounded-md border-[0.5px] shadow-sm"
            />
            {/* Where the price should be. */}
            {FRAMES[frame] === "regression" ? <PriceViewfinder /> : null}
          </div>
        </ScenePane>
      </div>
    </SceneCard>
  );
}
