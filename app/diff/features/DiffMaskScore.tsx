import { ImageIcon } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import {
  PRODUCT_SHOT_CHANGES,
  PRODUCT_SHOT_SIZE,
  ProductShot,
} from "@/components/ProductShot";
import { SmallTitle } from "@/components/Typography";

/**
 * The four stages of a comparison, in the order the docs give them: both
 * images are normalized, several diff passes run at different thresholds,
 * pixels are clustered to separate noise from change, and a mask and a score
 * come out.
 */
const STEPS = ["Normalize", "Diff passes", "Cluster", "Mask + score"];

/** Seconds the rail spends on each step. */
const STEP_DURATION = 1;
const CYCLE = `${STEPS.length * STEP_DURATION}s`;

export function DiffMaskScore() {
  return (
    <Card
      shadow="high"
      className="relative flex w-full max-w-lg animate-slide-up-fade flex-col gap-3 p-3 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
    >
      <div className="flex items-center justify-between gap-2">
        <SmallTitle>
          <ImageIcon className="size-3" aria-hidden />
          product-page.png
        </SmallTitle>
        <Badge className="border-(--danger-6) text-(--danger-11)">
          <DotIndicator variant="danger" />
          Score 0.02
        </Badge>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Pane label="Baseline" tone="neutral">
          <ProductShot
            state="baseline"
            className="w-full rounded border-[0.5px]"
          />
        </Pane>
        <Pane label="Changes" tone="danger">
          <ProductShot
            className="w-full rounded border-[0.5px]"
            state="regression"
            mask
            noise={0.3}
            noiseSeed={7}
          />
        </Pane>
        <Pane label="Diff mask" tone="primary">
          <DiffMaskSVG className="w-full rounded border-[0.5px]" />
        </Pane>
      </div>
      <Rail />
    </Card>
  );
}

function Pane(props: {
  label: string;
  tone: "neutral" | "danger" | "primary";
  children: React.ReactNode;
}) {
  const { label, tone, children } = props;
  return (
    <div className="min-w-0 space-y-1.5">
      <div className="flex items-center gap-1.5 text-xxxs font-semibold text-(--neutral-12)">
        <DotIndicator variant={tone} />
        {label}
      </div>
      {children}
    </div>
  );
}

/** Speckles the clustering pass drops: rendering noise, not a change. */
const NOISE: Array<[number, number]> = [
  [44, 18],
  [140, 44],
  [218, 58],
  [286, 84],
  [246, 118],
  [300, 142],
  [208, 168],
  [262, 196],
  [226, 218],
  [292, 222],
  [10, 120],
  [110, 228],
];

/**
 * The mask Argos outputs for the `ProductShot` regression: same geometry, the
 * two real changes kept, the noise fading out as the clustering pass runs,
 * then the clusters outlined.
 */
function DiffMaskSVG(props: ComponentPropsWithoutRef<"svg">) {
  const { width, height } = PRODUCT_SHOT_SIZE;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden {...props}>
      <rect width={width} height={height} fill="var(--neutral-3)" />
      {/* Ghost of the layout, so the mask reads as the same screen */}
      <g fill="var(--neutral-6)" fillOpacity="0.5">
        <rect x="20" y="16" width="56" height="8" rx="4" />
        <rect x="200" y="57" width="80" height="8" rx="4" />
        <rect x="200" y="110" width="100" height="18" rx="4" />
        <rect x="200" y="138" width="100" height="24" rx="6" />
      </g>
      {/* Noise */}
      <g fill="var(--danger-9)">
        {NOISE.map(([cx, cy], index) => (
          <circle key={index} cx={cx} cy={cy} r="1.8" fillOpacity="0.9">
            <animate
              attributeName="fill-opacity"
              values="0.9;0.9;0;0"
              keyTimes="0;0.5;0.62;1"
              dur={CYCLE}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>
      {/* The two real changes */}
      <g fill="var(--danger-9)">
        {PRODUCT_SHOT_CHANGES.map((change) => (
          <rect key={change.x} {...change} />
        ))}
      </g>
      {/* Cluster outlines, drawn once the noise is gone */}
      <g
        fill="none"
        stroke="var(--danger-9)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        opacity="0"
      >
        {PRODUCT_SHOT_CHANGES.map((change) => (
          <rect
            key={change.x}
            x={change.x - 5}
            y={change.y - 5}
            width={change.width + 10}
            height={change.height + 10}
            rx={change.rx + 4}
          />
        ))}
        <animate
          attributeName="opacity"
          values="0;0;1;1;0"
          keyTimes="0;0.6;0.7;0.95;1"
          dur={CYCLE}
          repeatCount="indefinite"
        />
      </g>
    </svg>
  );
}

/** The four stages, lit one after the other as the comparison runs. */
function Rail() {
  return (
    <div className="relative">
      <svg
        className="absolute inset-x-[12.5%] top-[9px] h-0.5 w-3/4"
        viewBox="0 0 100 2"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line
          x1="0"
          y1="1"
          x2="100"
          y2="1"
          stroke="var(--primary-9)"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-8"
            dur="1s"
            repeatCount="indefinite"
          />
        </line>
      </svg>
      <div className="relative grid grid-cols-4">
        {STEPS.map((step, index) => (
          <div key={step} className="flex flex-col items-center gap-1">
            <div className="rounded-full bg-app">
              <svg viewBox="0 0 20 20" className="size-5" aria-hidden>
                <circle
                  cx="10"
                  cy="10"
                  r="4.5"
                  fill="var(--primary-9)"
                  fillOpacity="0.2"
                  stroke="var(--primary-9)"
                  strokeWidth="1"
                >
                  <animate
                    attributeName="fill-opacity"
                    values="0.2;1;1;0.2;0.2"
                    keyTimes="0;0.05;0.2;0.3;1"
                    dur={CYCLE}
                    begin={`${index * STEP_DURATION}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>
            <span className="truncate px-0.5 text-xxxs font-medium text-low">
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
