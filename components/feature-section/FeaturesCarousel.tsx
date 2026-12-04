"use client";

import clsx from "clsx";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { useInViewport } from "@/components/useInViewport";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";

import { BORDER_BG_COLORS, type FeatureColor, TEXT_COLORS } from "./colors";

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
  const [isUserStopped, setIsStopped] = useState(false);
  // A reader who asked for reduced motion gets the carousel as if they had
  // already taken control of it: no auto-advance, no countdown.
  const isStopped = usePrefersReducedMotion() || isUserStopped;
  const [start, setStart] = useState(() => Date.now());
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
    setStart(Date.now());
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
                setIsStopped(true);
                move(index);
              }}
              className="relative flex cursor-pointer flex-col px-6 text-sm transition-opacity duration-300 data-[current=false]:opacity-50 data-[current=false]:hover:opacity-90 md:max-w-56 md:pr-0"
            >
              <div
                className={clsx(
                  "absolute inset-y-0 left-0 w-px",
                  isStopped && isCurrent
                    ? BORDER_BG_COLORS[color]
                    : "bg-(--border-color-base)",
                )}
              />
              {isCurrent && !isStopped && (
                <Progress color={color} start={start} />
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
              <Link
                href={feature.href}
                className={clsx(
                  "group mt-2 inline-block text-sm font-medium",
                  TEXT_COLORS[color],
                )}
              >
                Learn more
                <ChevronRightIcon className="-mt-px ml-0.5 inline size-4 transition group-hover:translate-x-1 group-focus:translate-x-1" />
              </Link>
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
          mountKey >= 1 ? null : "opacity-0",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function Progress(props: { start: number; color: FeatureColor }) {
  const { start, color } = props;
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf: number;
    const loop = () => {
      raf = requestAnimationFrame(() => {
        const now = Date.now();
        const elapsed = now - start;
        setValue(Math.min(100, Math.round((elapsed / DURATION) * 100) + 1));
        loop();
      });
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [start]);
  return (
    <div
      className={clsx(
        "absolute inset-y-0 left-0 w-px origin-top",
        BORDER_BG_COLORS[color],
      )}
      style={{
        transform: `scaleY(${value}%)`,
      }}
    />
  );
}
