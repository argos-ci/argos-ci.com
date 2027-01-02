import clsx from "clsx";
import { CheckIcon, XIcon } from "lucide-react";

import { playwright } from "@/app/assets/brands/library";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import { PriceViewfinder, ProductShot } from "@/components/ProductShot";
import { ThemeImage } from "@/components/ThemeImage";
import { SmallTitle } from "@/components/Typography";

/** The frames of the film strip; the page loses its price on the fourth. */
const FRAMES = [
  "baseline",
  "baseline",
  "baseline",
  "regression",
  "regression",
  "regression",
] as const;

const ACTIONS = [
  { title: 'goto("/sneakers/night-runner")', duration: "412ms" },
  { title: 'getByRole("radio", { name: "42" }).click()', duration: "38ms" },
  { title: 'getByText("$120").toBeVisible()', duration: "5.0s", failed: true },
];

/**
 * A failed attempt open in the trace viewer: the film strip over time, the
 * actions, and the page as it was when the assertion gave up.
 */
export function PlaywrightTrace() {
  return (
    <div className="w-full max-w-2xl sm:px-4">
      <Card
        shadow="high"
        className="animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <div className="flex items-center justify-between gap-3 border-b-[0.5px] px-3 py-2">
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
        </div>
        <div className="relative grid grid-cols-6 gap-1.5 border-b-[0.5px] bg-subtle px-3 py-2.5 max-sm:grid-cols-4">
          {FRAMES.map((state, index) => (
            <ProductShot
              key={index}
              state={state}
              className={clsx(
                "w-full rounded-sm border-[0.5px]",
                index < 2 && "max-sm:hidden",
              )}
            />
          ))}
          {/* Where the reader stands in the recording: on the failure. */}
          <span
            aria-hidden
            className="absolute inset-y-0 left-[72%] w-px animate-playhead bg-(--danger-9) animate-delay-300 motion-reduce:animate-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col border-b-[0.5px] sm:border-r-[0.5px] sm:border-b-0">
            <ol className="flex flex-col gap-0.5 p-1.5">
              {ACTIONS.map((action) => {
                const Icon = action.failed ? XIcon : CheckIcon;
                return (
                  <li
                    key={action.title}
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-2 py-1.5 font-mono text-xxs",
                      action.failed && "bg-(--danger-3) text-(--danger-11)",
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={clsx(
                        "size-3 shrink-0",
                        !action.failed && "text-(--success-11)",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {action.title}
                    </span>
                    <span
                      className={clsx("shrink-0", !action.failed && "text-low")}
                    >
                      {action.duration}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-auto border-t-[0.5px] px-3.5 py-3 font-mono text-xxs leading-relaxed text-(--danger-11) max-sm:hidden">
              Timed out 5000ms waiting for expect(locator).toBeVisible()
              <br />
              <span className="text-low">Received: element(s) not found</span>
            </p>
          </div>
          <div className="bg-subtle p-4">
            <div className="relative">
              <ProductShot
                state="regression"
                className="w-full rounded-md border-[0.5px] shadow-sm"
              />
              {/* Where the price should be. */}
              <PriceViewfinder className="animate-delay-[1900ms]" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
