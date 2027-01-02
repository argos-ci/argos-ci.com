"use client";

import clsx from "clsx";
import {
  PlusIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  TimerOffIcon,
} from "lucide-react";

import {
  FIRST_FLOW_STEP,
  Outcome,
  RuleTitle,
  STEP_ICONS,
  STEP_KEYS,
  type StepKey,
  STEPS,
  WorkflowConnector,
  WorkflowNode,
} from "@/app/automations/features/WorkflowParts";
import { Chip } from "@/components/Chip";
import { SceneCard, SceneHeader } from "@/components/SceneCard";
import { useScript } from "@/components/useScript";

/** What can happen to a build that waits for its review. */
const OUTCOMES = [
  { label: "Approved", icon: ThumbsUpIcon },
  { label: "Rejected", icon: ThumbsDownIcon },
  { label: "Timed out", icon: TimerOffIcon },
];

type Workflow = {
  /** The step of each outcome, in order. */
  steps: (StepKey | null)[];
  /** The outcome the next step goes to. */
  target: number;
};

const SCRIPT: Workflow[] = [
  { steps: [null, null, null], target: 2 },
  { steps: [null, null, "requestReview"], target: 1 },
  { steps: [null, "slack", "requestReview"], target: 0 },
];
const TIMES = [1300, 2600];

/**
 * A rule on the editor's canvas, and the menu that adds its steps. The reader
 * picks an outcome, then what happens next.
 */
export function WorkflowEditor() {
  const {
    ref,
    value: workflow,
    setValue: setWorkflow,
    isChosen,
  } = useScript(SCRIPT, TIMES);
  const { steps, target } = workflow;
  /** What the script is about to add; nothing once the reader has. */
  const upcoming = SCRIPT[SCRIPT.indexOf(workflow) + 1]?.steps[target];

  const add = (key: StepKey) => {
    const next = steps.map((current, index) =>
      index === target ? key : current,
    );
    const empty = next.indexOf(null);
    setWorkflow({ steps: next, target: empty === -1 ? target : empty });
  };

  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <RuleTitle>Follow up on visual changes</RuleTitle>
        <Chip variant="success" className="shrink-0 text-xxs">
          Active
        </Chip>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 sm:grid-cols-[1fr_13rem] md:grid-cols-[1fr_15rem]">
        <div className="flex flex-col items-center justify-center bg-subtle bg-[radial-gradient(var(--neutral-6)_1px,transparent_1px)] bg-size-[15px_15px] bg-center px-2 py-5 sm:py-0">
          <WorkflowNode
            icon={STEP_ICONS.trigger}
            kind="Trigger"
            title="Build Completed"
          />
          <WorkflowConnector />
          <WorkflowNode
            icon={STEP_ICONS.slack}
            kind="Action"
            title="Post in Slack"
          />
          <WorkflowConnector />
          <WorkflowNode
            icon={STEP_ICONS.waitForReview}
            kind="Wait"
            title="Wait for review"
          />
          <WorkflowConnector />
          <div className="relative grid w-full grid-cols-3">
            <div
              aria-hidden
              className="absolute top-0 left-1/6 h-px w-2/3 bg-(--neutral-7)"
            />
            {OUTCOMES.map((outcome, index) => {
              const key = steps[index];
              const isTarget = index === target;
              return (
                <Outcome
                  key={outcome.label}
                  icon={outcome.icon}
                  label={outcome.label}
                  visited={isTarget}
                >
                  <button
                    type="button"
                    aria-pressed={isTarget}
                    aria-label={`${outcome.label}: ${key ? STEPS[key].label : "add a step"}`}
                    onClick={() => setWorkflow({ steps, target: index })}
                    className="flex h-12 w-full cursor-pointer justify-center"
                  >
                    {key ? (
                      <span
                        key={key}
                        className={clsx(
                          "flex w-full max-w-44 animate-pop justify-center rounded-lg text-left motion-reduce:animate-none",
                          isChosen && isTarget && "ring-1 ring-(--orange-8)",
                        )}
                      >
                        <WorkflowNode
                          compact
                          icon={STEP_ICONS[key]}
                          kind={STEPS[key].kind}
                          title={STEPS[key].label}
                        />
                      </span>
                    ) : (
                      <span
                        className={clsx(
                          "grid size-6 place-items-center rounded-full border-[0.5px] bg-app text-low shadow-xs transition hover:text-default",
                          isTarget && "ring-2 ring-(--orange-7)",
                        )}
                      >
                        <PlusIcon className="size-3.5" />
                      </span>
                    )}
                  </button>
                </Outcome>
              );
            })}
          </div>
        </div>
        <div
          role="group"
          aria-label="Add a step"
          className="grid gap-0.5 border-t-[0.5px] p-1.5 text-xs max-sm:grid-cols-2 sm:flex sm:flex-col sm:border-t-0 sm:border-l-[0.5px] sm:px-2"
        >
          {STEP_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => add(key)}
              className={clsx(
                "flex min-h-7.5 w-full flex-1 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-left transition-colors hover:bg-(--neutral-4)",
                upcoming === key && "bg-(--neutral-4)",
                key === FIRST_FLOW_STEP && "sm:mt-1",
              )}
            >
              <span className="grid size-4 shrink-0 place-items-center text-low [&_img]:size-4 [&_svg]:size-4">
                {STEP_ICONS[key]}
              </span>
              <span className="truncate">{STEPS[key].label}</span>
            </button>
          ))}
        </div>
      </div>
    </SceneCard>
  );
}
