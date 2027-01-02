"use client";

import clsx from "clsx";
import { MousePointerClickIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Countdown } from "@/components/Countdown";
import { useInViewport } from "@/components/useInViewport";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";
import { IsShownContext } from "@/components/useScript";

import { BORDER_BG_COLORS, type FeatureColor } from "./colors";
import { LearnMoreLink } from "./LearnMoreLink";

export type Feature = {
  key: string;
  /** An icon element, e.g. `<ScanEyeIcon />`; sized by the carousel. */
  icon: React.ReactElement;
  title: string;
  text: string;
  main: React.ReactNode;
  /** What the reader can do with the illustration, when it reacts to them. */
  hint?: string;
  href: string;
};

const DURATION = 6000;

function getInitialState() {
  return {
    index: 0,
    direction: [1, 1, 1],
  };
}

export function FeaturesCarousel(props: {
  features: Feature[];
  color: FeatureColor;
}) {
  const { features, color } = props;
  const total = features.length;
  const { ref, inViewport, hasEntered } = useInViewport();
  const [isUserStopped, setIsUserStopped] = useState(false);
  // Nothing moves away from under the reader's mouse.
  const [isHovered, setIsHovered] = useState(false);
  // Reduced motion is the reader taking control before the first advance.
  const isStopped = usePrefersReducedMotion() || isUserStopped;
  const isPlaying = !isStopped && !isHovered && inViewport;
  const [state, setState] = useState(getInitialState);
  const move = useCallback((to: number) => {
    setState((state) => {
      if (state.index === to) {
        return state;
      }
      const direction = to > state.index ? -1 : 1;
      return {
        index: to,
        direction:
          to === 0
            ? [direction, direction, direction]
            : to === 2
              ? [direction, direction, direction]
              : direction === 1
                ? [-1, 1, 1]
                : [-1, -1, 1],
      };
    });
  }, []);
  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timeout = window.setTimeout(() => {
      const next = state.index === total - 1 ? 0 : state.index + 1;
      move(next);
    }, DURATION);
    return () => window.clearTimeout(timeout);
  }, [isPlaying, state, total, move]);
  const current = features[state.index];
  if (!current) {
    throw new Error(`Invalid index ${state.index}`);
  }
  return (
    <div ref={ref} className="border-y bg-subtle">
      {/* Desktop: a fixed-height band, panels absolutely stacked. Mobile: the
          panels share one grid cell, so the band is as tall as the tallest
          illustration and none of them is cropped. */}
      <div
        role="presentation"
        className="relative overflow-hidden max-sm:grid max-sm:grid-cols-[minmax(0,1fr)] sm:h-110"
        // Playing with an illustration is taking control too.
        onClick={() => setIsUserStopped(true)}
        onFocus={() => setIsUserStopped(true)}
        onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setIsHovered(false)}
      >
        <div className="relative max-sm:col-start-1 max-sm:row-start-1 max-sm:grid max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] sm:size-full">
          <div className="max-sm:col-start-1 max-sm:row-start-1 max-sm:grid max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] sm:size-full">
            {features.map((feature, index) => {
              return (
                <FeaturePanel
                  key={feature.key}
                  direction={state.direction[index]}
                  isCurrent={index === state.index}
                  hasEntered={hasEntered}
                  hint={feature.hint}
                >
                  {feature.main}
                </FeaturePanel>
              );
            })}
          </div>
        </div>
      </div>
      <div className="relative -ml-px flex flex-col items-start justify-center gap-10 py-8 pt-4 md:ml-0 md:flex-row md:pt-8">
        {features.map((feature, index) => {
          const isCurrent = index === state.index;
          return (
            <div
              key={feature.key}
              data-current={isCurrent}
              className="relative flex flex-col items-start px-6 text-sm transition-opacity duration-300 data-[current=false]:opacity-65 data-[current=false]:hover:opacity-100 md:max-w-56 md:pr-0"
            >
              <div
                className={clsx(
                  "absolute inset-y-0 left-0 w-px",
                  !isPlaying && isCurrent
                    ? BORDER_BG_COLORS[color]
                    : "bg-(--border-color-base)",
                )}
              />
              {isCurrent && isPlaying && (
                <Countdown
                  duration={DURATION}
                  className={clsx("w-px", BORDER_BG_COLORS[color])}
                />
              )}
              {/* The button covers the whole cell, under the link. */}
              <button
                type="button"
                aria-pressed={isCurrent}
                onClick={() => {
                  setIsUserStopped(true);
                  move(index);
                }}
                className="flex cursor-pointer flex-col text-left after:absolute after:inset-0"
              >
                {/* Rendered as a child, not cloned: the icon element is
                    created by a server component, and React Flight may hand
                    it to this client component as a lazy reference, which
                    `cloneElement` would turn into an element with an
                    undefined type. */}
                <span
                  aria-hidden
                  className="[&>svg]:size-5 [&>svg]:stroke-[1.5]"
                >
                  {feature.icon}
                </span>
                <span className="mt-2 mb-3 font-medium">{feature.title}</span>
                <span className="text-low">{feature.text}</span>
              </button>
              <LearnMoreLink
                href={feature.href}
                color={color}
                className="relative mt-2"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FeaturePanel(props: {
  isCurrent: boolean;
  direction: number;
  /** The reader has got to the carousel. */
  hasEntered: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  const { isCurrent, children, direction, hasEntered, hint } = props;
  const isShown = isCurrent && hasEntered;
  return (
    <div
      inert={!isCurrent}
      data-current={isCurrent}
      style={
        {
          "--direction": direction,
        } as React.CSSProperties
      }
      className="flex flex-col items-center justify-center transition-[opacity,translate] duration-300 data-[current=false]:pointer-events-none data-[current=false]:translate-x-[calc(var(--direction)*50%)] data-[current=false]:opacity-0 max-sm:col-start-1 max-sm:row-start-1 max-sm:min-w-0 max-sm:px-4 max-sm:py-6 sm:absolute sm:inset-0"
    >
      <div
        role="presentation"
        className={clsx(
          "flex min-w-0 cursor-default items-center justify-center select-none max-sm:w-full sm:absolute sm:inset-0 sm:px-5",
          // No animation while it waits: they start when the panel shows, and
          // none of them runs for nobody.
          isShown ? null : "**:animate-none",
          hasEntered ? null : "opacity-0 motion-reduce:opacity-100",
        )}
      >
        <IsShownContext value={isShown}>{children}</IsShownContext>
      </div>
      {hint ? (
        <p className="flex items-center gap-1.5 text-xxs font-medium text-low max-sm:mt-4 sm:absolute sm:bottom-3">
          <MousePointerClickIcon aria-hidden className="size-3.5" />
          {hint}
        </p>
      ) : null}
    </div>
  );
}
