"use client";

import clsx from "clsx";
import {
  AlertTriangleIcon,
  CheckIcon,
  FlagOffIcon,
  MousePointerClickIcon,
} from "lucide-react";
import type { ComponentPropsWithoutRef, ComponentPropsWithRef } from "react";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { ContainedIcon } from "@/components/ContainedIcon";
import { DotIndicator } from "@/components/DotIndicator";
import { ProductShot } from "@/components/ProductShot";
import { SmallTitle } from "@/components/Typography";
import { useScript } from "@/components/useScript";

const SCRIPT = [false, true];
const TIMES = [1600];

/**
 * The flow reads left to right on wider screens: the flaky build, the ignore
 * action, the next build. On phones the two builds stack, one above the
 * other, with the action as a pill on a vertical line between them; side by
 * side they were too narrow for their own headers.
 *
 * The action works: ignoring the change is what clears the next build.
 */
export function IgnoreChanges() {
  const {
    ref,
    value: isIgnored,
    setValue: setIsIgnored,
  } = useScript(SCRIPT, TIMES);
  const toggle = () => setIsIgnored(!isIgnored);
  return (
    <div
      ref={ref}
      className="relative flex w-full max-w-210 flex-col items-center gap-6 max-sm:p-5 sm:flex-row md:gap-10"
    >
      <FlowLine
        className={clsx(
          "absolute left-1/2 z-0 hidden size-75 -translate-x-1/2 sm:block",
          "animate-fade-in animate-delay-300 motion-reduce:animate-fade-in animate-duration-500 fill-mode-both",
        )}
      />
      {/* An explicit height: an absolutely positioned svg keeps its intrinsic
          150px rather than stretching between top and bottom. */}
      <FlowLine
        vertical
        className={clsx(
          "absolute top-5 left-1/2 z-0 h-[calc(100%-2.5rem)] w-2 -translate-x-1/2 sm:hidden",
          "animate-fade-in animate-delay-300 motion-reduce:animate-fade-in animate-duration-500 fill-mode-both",
        )}
      />

      <BuildCard className="animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-fade-in">
        <Header>
          <SmallTitle>
            <ContainedIcon variant="danger" icon={AlertTriangleIcon} />
            Flaky build
          </SmallTitle>
          <Badge>
            <DotIndicator variant="danger" />1 diff
          </Badge>
        </Header>

        <ProductShot
          state="regression"
          mask
          className="w-full rounded-md border-[0.5px]"
        />
      </BuildCard>

      {/* Phones: the action alone, on the line between the two builds. */}
      <IgnorePill
        isIgnored={isIgnored}
        onClick={toggle}
        className={clsx(
          "relative z-10 sm:hidden",
          "animate-slide-up-fade animate-delay-100 motion-reduce:animate-fade-in animate-duration-500 fill-mode-both",
        )}
      />

      <div
        className={clsx(
          "relative hidden sm:block",
          "animate-slide-up-fade animate-delay-100 motion-reduce:animate-fade-in animate-duration-500 fill-mode-both",
        )}
      >
        <Card className="p-3 md:p-5">
          <IgnoreAction isIgnored={isIgnored} />
        </Card>
        {/* Hung under the tile: the tile itself is on the line. */}
        <IgnorePill
          isIgnored={isIgnored}
          onClick={toggle}
          className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 after:absolute after:-inset-x-2 after:-top-26 after:bottom-0"
        />
      </div>

      <BuildCard
        className={clsx(
          "animate-slide-up-fade animate-delay-200 motion-reduce:animate-fade-in animate-duration-500 fill-mode-both",
        )}
      >
        <Header>
          <SmallTitle>
            <ContainedIcon
              variant={isIgnored ? "success" : "danger"}
              icon={isIgnored ? CheckIcon : AlertTriangleIcon}
            />
            Next build
          </SmallTitle>
          {/* The narrow phone card has no room for the full label next to
              the title; "No changes" and the green dot say the same. */}
          <Badge className="shrink-0 whitespace-nowrap">
            <DotIndicator variant={isIgnored ? "success" : "danger"} />
            {isIgnored ? (
              <span>
                No changes<span className="max-md:hidden"> detected</span>
              </span>
            ) : (
              "1 diff"
            )}
          </Badge>
        </Header>

        <div className="relative">
          <ProductShot
            state="regression"
            mask
            className="w-full rounded-md border-[0.5px]"
          />
          <ProductShot
            state="regression"
            mask="success"
            className={clsx(
              "absolute inset-0 w-full rounded-md border-[0.5px] transition-opacity duration-500",
              isIgnored ? null : "opacity-0",
            )}
          />
          {isIgnored ? (
            <div className="pointer-events-none absolute right-2 bottom-2">
              <Badge className="animate-pop motion-reduce:animate-none">
                <DotIndicator variant="primary" />
                Ignored
              </Badge>
            </div>
          ) : null}
        </div>
      </BuildCard>
    </div>
  );
}

/**
 * Narrow and centered on phones, so the stack stays short; a full column of
 * the row above that.
 */
function BuildCard(props: ComponentPropsWithRef<"div">) {
  return (
    <Card
      {...props}
      className={clsx(
        "relative flex w-full max-w-64 flex-col gap-3 p-3 sm:max-w-none sm:flex-1",
        props.className,
      )}
    />
  );
}

function Header(props: ComponentPropsWithRef<"div">) {
  return (
    <div
      {...props}
      className={clsx(
        "flex items-center justify-between gap-3",
        props.className,
      )}
    />
  );
}

function IgnorePill(
  props: ComponentPropsWithoutRef<"button"> & { isIgnored: boolean },
) {
  const { isIgnored, ...rest } = props;
  const Icon = isIgnored ? CheckIcon : MousePointerClickIcon;
  return (
    <button
      {...rest}
      type="button"
      className={clsx(
        "flex cursor-pointer items-center gap-1.5 rounded-full border bg-app px-2.5 py-1 text-xs font-medium whitespace-nowrap text-(--neutral-12) shadow-xs transition-[border-color,scale] hover:border-(--primary-8) active:scale-95",
        rest.className,
      )}
    >
      <Icon className="size-3.5 text-(--primary-9)" aria-hidden />
      {isIgnored ? "Ignored" : "Ignore"}
    </button>
  );
}

function IgnoreAction(props: { isIgnored: boolean }) {
  return (
    <div
      className={clsx(
        "grid size-14 place-items-center rounded-xl border-4 transition-colors duration-300 md:size-18",
        props.isIgnored
          ? "border-(--primary-5) bg-(--primary-3)"
          : "border-(--neutral-4) bg-app",
      )}
      aria-hidden="true"
    >
      <FlagOffIcon
        className={clsx(
          "size-8 transition-colors duration-300 md:size-10",
          props.isIgnored ? "text-(--primary-10)" : "text-(--neutral-9)",
        )}
        strokeWidth={1}
      />
    </div>
  );
}

/**
 * The dashed line the flow runs along, its dashes drifting from the flaky
 * build toward the next one. Drawn in percentages of its box so the same
 * element serves the row and the stack.
 */
function FlowLine(
  props: ComponentPropsWithoutRef<"svg"> & { vertical?: boolean },
) {
  const { vertical = false, ...rest } = props;
  return (
    <svg
      {...rest}
      className={clsx("pointer-events-none", rest.className)}
      aria-hidden="true"
    >
      <line
        x1={vertical ? "50%" : "0"}
        y1={vertical ? "0" : "50%"}
        x2={vertical ? "50%" : "100%"}
        y2={vertical ? "100%" : "50%"}
        stroke="var(--primary-8)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 5"
        opacity="0.9"
        className="animate-dashes motion-reduce:animate-none"
      />
    </svg>
  );
}
