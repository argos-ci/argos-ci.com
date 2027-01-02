"use client";

import clsx from "clsx";
import { useState } from "react";

import { ScreenshotCard } from "@/components/ScreenshotCard";

/** The price of the product is gone from all of them, five lines each. */
const FILES: { name: string; lines: { text: string; removed?: boolean }[] }[] =
  [
    {
      name: "openapi.json",
      lines: [
        { text: '"properties": {' },
        { text: '  "name": { "type": "string" },' },
        { text: '  "price": { "type": "number" },', removed: true },
        { text: '  "sizes": { "type": "array" }' },
        { text: "}" },
      ],
    },
    {
      name: "night-runner.md",
      lines: [
        { text: "## Night Runner" },
        { text: "" },
        { text: "- Price: $120", removed: true },
        { text: "- Sizes: 40 to 45" },
        { text: "- Ships in two days" },
      ],
    },
    {
      name: "product page, ARIA snapshot",
      lines: [
        { text: "- main:" },
        { text: '  - heading "Night Runner"' },
        { text: "  - text: $120", removed: true },
        { text: '  - radiogroup "Size"' },
        { text: '  - button "Add to cart"' },
      ],
    },
  ];

/** The place of each file in the stack, from the back to the front. */
const PLACES = ["order-1 scale-[0.86]", "order-2 scale-[0.93]", "order-3"];

/** The files of a build, stacked. The reader brings one to the front. */
export function FileDiff() {
  const [stack, setStack] = useState(() => FILES.map((_, index) => index));
  return (
    <div className="flex w-full max-w-90 flex-col">
      {FILES.map((file, index) => {
        const place = stack.indexOf(index);
        const isFront = place === FILES.length - 1;
        return (
          <button
            key={file.name}
            type="button"
            aria-pressed={isFront}
            onClick={() =>
              setStack([...stack.filter((other) => other !== index), index])
            }
            className={clsx(
              "block w-full origin-bottom text-left transition-transform duration-300 ease-outer",
              PLACES[place],
              isFront
                ? "relative cursor-default"
                : "-mb-1.5 cursor-pointer hover:-translate-y-1.5",
            )}
          >
            <ScreenshotCard
              title={file.name}
              variant={isFront ? "danger" : "neutral"}
              className={
                isFront
                  ? "animate-slide-up-fade animate-duration-300 motion-reduce:animate-none"
                  : "h-9"
              }
            >
              {isFront ? <Lines lines={file.lines} /> : null}
            </ScreenshotCard>
          </button>
        );
      })}
    </div>
  );
}

function Lines(props: { lines: (typeof FILES)[number]["lines"] }) {
  return (
    <div className="py-2.5 font-mono text-[0.6875rem] leading-6">
      {props.lines.map((line, index) => (
        <div
          key={index}
          className={clsx(
            "flex gap-3 px-3 whitespace-pre",
            line.removed &&
              "animate-word-mark bg-linear-to-r from-(--danger-3) to-(--danger-3) bg-size-[100%_100%] bg-no-repeat text-(--danger-11) motion-reduce:animate-none",
          )}
        >
          <span className="w-3 text-right text-subtle">
            {line.removed ? "−" : index + 1}
          </span>
          {line.text}
        </div>
      ))}
    </div>
  );
}
