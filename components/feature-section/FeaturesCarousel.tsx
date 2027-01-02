"use client";

import clsx from "clsx";
import { useCallback, useEffect, useRef, useState } from "react";

import { Countdown } from "@/components/Countdown";
import { useInViewport } from "@/components/useInViewport";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";

import { BORDER_BG_COLORS, type FeatureColor } from "./colors";
import { LearnMoreLink } from "./LearnMoreLink";

export type Feature = {
  key: string;
  /** An icon element, e.g. `<ScanEyeIcon />`; sized by the carousel. */
  icon: React.ReactElement;
  title: string;
  text: string;
  main: React.ReactNode;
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
  const { ref, inViewport } = useInViewport();
  const [isUserStopped, setIsUserStopped] = useState(false);
  // Reduced motion is the reader taking control before the first advance.
  const isStopped = usePrefersReducedMotion() || isUserStopped;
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
    if (isStopped || !inViewport) {
      return;
    }
    const timeout = window.setTimeout(() => {
      const next = state.index === total - 1 ? 0 : state.index + 1;
      move(next);
    }, DURATION);
    return () => window.clearTimeout(timeout);
  }, [isStopped, inViewport, state, total, move]);
  const current = features[state.index];
  if (!current) {
    throw new Error(`Invalid index ${state.index}`);
  }
  return (
    <div ref={ref} className="border-y bg-subtle">
      {/* Desktop: a fixed-height band, panels absolutely stacked. Mobile: the
          panels share one grid cell, so the band is as tall as the tallest
          illustration and none of them is cropped. */}
      <div className="relative overflow-hidden max-sm:grid max-sm:grid-cols-[minmax(0,1fr)] sm:h-110">
        <div className="relative max-sm:col-start-1 max-sm:row-start-1 max-sm:grid max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] sm:size-full">
          <div className="max-sm:col-start-1 max-sm:row-start-1 max-sm:grid max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] sm:size-full">
            {features.map((feature, index) => {
              return (
                <FeaturePanel
                  key={feature.key}
                  direction={state.direction[index]}
                  isCurrent={index === state.index}
                  isVisible={inViewport}
                >
                  {feature.main}
                </FeaturePanel>
              );
            })}
          </div>
        </div>
      </div>
      <div
        role="tablist"
        className="relative -ml-px flex flex-col items-start justify-center gap-10 py-8 pt-4 md:ml-0 md:flex-row md:pt-8"
      >
        {features.map((feature, index) => {
          const isCurrent = index === state.index;
          return (
            <div
              key={feature.key}
              data-current={isCurrent}
              role="button"
              onClick={() => {
                setIsUserStopped(true);
                move(index);
              }}
              className="relative flex cursor-pointer flex-col px-6 text-sm transition-opacity duration-300 data-[current=false]:opacity-65 data-[current=false]:hover:opacity-100 md:max-w-56 md:pr-0"
            >
              <div
                className={clsx(
                  "absolute inset-y-0 left-0 w-px",
                  isStopped && isCurrent
                    ? BORDER_BG_COLORS[color]
                    : "bg-(--border-color-base)",
                )}
              />
              {isCurrent && !isStopped && inViewport && (
                <Countdown
                  duration={DURATION}
                  className={clsx("w-px", BORDER_BG_COLORS[color])}
                />
              )}
              {/* Rendered as a child, not cloned: the icon element is created
                  by a server component, and React Flight may hand it to this
                  client component as a lazy reference, which `cloneElement`
                  would turn into an element with an undefined type. */}
              <span aria-hidden className="[&>svg]:size-5 [&>svg]:stroke-[1.5]">
                {feature.icon}
              </span>
              <div className="mt-2 mb-3 font-medium">{feature.title}</div>
              <p className="text-low">{feature.text}</p>
              <LearnMoreLink
                href={feature.href}
                color={color}
                className="mt-2"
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
  isVisible: boolean;
  children: React.ReactNode;
}) {
  const { isCurrent, children, direction, isVisible } = props;
  const hasBeenVisibleRef = useRef(isVisible);
  const wasCurrent = useRef(isCurrent);
  const [mountKey, setMountKey] = useState(0);

  useEffect(() => {
    if (isVisible) {
      hasBeenVisibleRef.current = isVisible;
    }
  }, [isVisible]);

  useEffect(() => {
    if (isCurrent && isVisible) {
      if (!wasCurrent.current) {
        setMountKey((key) => key + 1);
      }
    }
    wasCurrent.current = isCurrent && hasBeenVisibleRef.current;
  }, [isCurrent, isVisible]);
  return (
    <div
      role="tabpanel"
      aria-hidden={!isCurrent}
      data-current={isCurrent}
      style={
        {
          "--direction": direction,
        } as React.CSSProperties
      }
      className="flex items-center justify-center transition-[opacity,translate] duration-300 data-[current=false]:pointer-events-none data-[current=false]:translate-x-[calc(var(--direction)*50%)] data-[current=false]:opacity-0 max-sm:col-start-1 max-sm:row-start-1 max-sm:min-w-0 max-sm:px-4 max-sm:py-6 sm:absolute sm:inset-0"
    >
      <div
        key={mountKey}
        role="presentation"
        className={clsx(
          "flex min-w-0 cursor-default items-center justify-center select-none max-sm:w-full sm:absolute sm:inset-0",
          // Waits for the reader, to play its entrance in front of them.
          mountKey >= 1 ? null : "opacity-0 motion-reduce:opacity-100",
        )}
      >
        {children}
      </div>
    </div>
  );
}
