"use client";

import clsx from "clsx";
import { CheckIcon } from "lucide-react";

import { andrewAvatar } from "@/app/assets/people/library";
import { Chip, type ChipProps } from "@/components/Chip";
import { ClaudeMark } from "@/components/ClaudeMark";
import { PersonAvatar } from "@/components/PersonAvatar";
import { PRODUCT_SHOT_SIZE, ProductShot } from "@/components/ProductShot";
import { SceneCard, SceneHeader, ScenePane } from "@/components/SceneCard";
import { useScript } from "@/components/useScript";
import { Viewfinder } from "@/components/Viewfinder";

import { PullRequestTitle } from "./PullRequestTitle";

type State = {
  /** The expected changes are approved, all at once. */
  isApproved: boolean;
  /** The reader has a closer look at the other one. */
  isInspecting: boolean;
};

const SCRIPT: State[] = [
  { isApproved: false, isInspecting: false },
  { isApproved: true, isInspecting: false },
];
const TIMES = [2600];

/** The screenshots the larger picture changes. */
const EXPECTED: { name: string; crop?: string }[] = [
  { name: "product chromium" },
  { name: "product webkit" },
  // On a phone, the picture takes the width of the page.
  { name: "product phone", crop: `0 0 196 ${PRODUCT_SHOT_SIZE.height}` },
];
/** What the build of the pull request changes, in every scene. */
export const CHANGE_COUNT = EXPECTED.length + 1;

/**
 * A build its author's agent explained. As in the app, what the agent isn't
 * sure of comes first and only offers a closer look; what it expected can be
 * approved in one go.
 */
export function Explanations() {
  const { ref, value, setValue } = useScript(SCRIPT, TIMES);
  const { isApproved, isInspecting } = value;
  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <PullRequestTitle />
        <span className="shrink-0 text-xs text-low">
          {isApproved ? EXPECTED.length : 0} / {CHANGE_COUNT} reviewed
        </span>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 sm:grid-cols-2 sm:grid-rows-[minmax(0,1fr)]">
        <div className="flex flex-col divide-y-[0.5px]">
          <Explanation
            verdict="Unsure"
            variant="warning"
            changeCount={1}
            reason="This page doesn’t render the same twice, on main either. The capture may be flaky."
            action={
              <ActionButton
                activeClassName="border-(--primary-7) bg-(--primary-3) text-(--primary-11)"
                isActive={isInspecting}
                onClick={() =>
                  setValue({ isApproved, isInspecting: !isInspecting })
                }
              >
                Review change
              </ActionButton>
            }
          />
          <Explanation
            verdict="Expected"
            variant="neutral"
            changeCount={EXPECTED.length}
            reason="The product picture is larger, as the pull request asks. The name, the price and the sizes move right to make room."
            action={
              <ActionButton
                activeClassName="border-(--success-7) bg-(--success-3) text-(--success-11)"
                isActive={isApproved}
                onClick={() =>
                  setValue({ isApproved: !isApproved, isInspecting })
                }
              >
                {isApproved ? (
                  <>
                    <CheckIcon className="size-3" /> Approved
                  </>
                ) : (
                  `Approve ${EXPECTED.length} changes`
                )}
              </ActionButton>
            }
          />
        </div>
        <ScenePane className="p-4">
          <ul className="grid size-full grid-cols-2 gap-3 max-sm:auto-rows-[8.5rem] sm:grid-rows-2">
            <Change name="product zoom" isInspected={isInspecting}>
              <ProductShot state="fixed" noise={0.35} className="h-full" />
            </Change>
            {EXPECTED.map(({ name, crop }, index) => (
              <Change
                key={name}
                name={name}
                isApproved={isApproved}
                delay={index * 120}
              >
                <ProductShot
                  state="fixed"
                  mask={isApproved ? "success" : true}
                  crop={crop}
                  className="h-full"
                />
              </Change>
            ))}
          </ul>
        </ScenePane>
      </div>
    </SceneCard>
  );
}

function Explanation(props: {
  verdict: string;
  variant: ChipProps["variant"];
  changeCount: number;
  reason: string;
  action: React.ReactNode;
}) {
  const { verdict, variant, changeCount, reason, action } = props;
  return (
    <div className="flex flex-1 flex-col justify-center gap-2.5 p-4 sm:px-6">
      <div className="flex items-center gap-2 text-xs text-low">
        <Chip variant={variant} className="text-xxs">
          {verdict}
        </Chip>
        {changeCount} {changeCount > 1 ? "changes" : "change"}
        <span className="ml-auto shrink-0">{action}</span>
      </div>
      <p className="text-xs text-pretty sm:text-[0.8125rem]">{reason}</p>
      <div className="flex items-center gap-1.5 text-xxs text-low">
        <PersonAvatar src={andrewAvatar} className="size-4.5" />
        <span className="font-medium text-default">Andrew</span>
        with <ClaudeMark className="size-3" /> Claude Code
      </div>
    </div>
  );
}

function ActionButton(props: {
  isActive: boolean;
  activeClassName: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const { isActive, activeClassName, onClick, children } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "flex cursor-pointer items-center gap-1 rounded-lg border-[0.5px] px-2.5 py-1 text-xxs font-medium transition duration-200 active:scale-95",
        isActive
          ? activeClassName
          : "bg-app text-default shadow-xs hover:bg-(--neutral-3)",
      )}
    >
      {children}
    </button>
  );
}

function Change(props: {
  name: string;
  isApproved?: boolean;
  isInspected?: boolean;
  /** One approval, and the changes accept it one after the other. */
  delay?: number;
  children: React.ReactNode;
}) {
  const {
    name,
    isApproved = false,
    isInspected = false,
    delay = 0,
    children,
  } = props;
  return (
    <li className="relative flex min-h-0 min-w-0 flex-col gap-1">
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg border-[0.5px] bg-app shadow-xs">
        {children}
      </div>
      <span className="truncate text-center font-mono text-xxxs text-low">
        {name}
      </span>
      {isApproved ? (
        <span
          className="absolute -top-1.5 -right-1.5 grid size-5 animate-pop place-items-center rounded-full bg-(--success-9) text-white ring-2 ring-(--neutral-2) fill-mode-both motion-reduce:animate-none"
          style={{ animationDelay: `${delay}ms` }}
        >
          <CheckIcon className="size-3" strokeWidth={3.5} />
        </span>
      ) : null}
      {isInspected ? (
        <Viewfinder className="-inset-1.5 animate-focus text-sm motion-reduce:animate-none" />
      ) : null}
    </li>
  );
}
