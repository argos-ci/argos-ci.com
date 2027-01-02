import clsx from "clsx";
import { PlusIcon } from "lucide-react";
import { Fragment } from "react";

import { Card } from "@/components/Card";

import {
  FIRST_FLOW_STEP,
  Glow,
  STEP_ICONS,
  STEP_KEYS,
  type StepKey,
  STEPS,
  WorkflowConnector,
  WorkflowNode,
} from "./WorkflowParts";

/**
 * The editor's add-step menu, every row the app lists: the six actions, then
 * the steps that shape the flow.
 */
export function AddStepMenu() {
  return (
    <div className="relative mx-auto flex w-full max-w-md items-start justify-center gap-4 px-3">
      <Glow />
      <div className="flex w-40 shrink-0 flex-col items-center pt-6 max-sm:hidden md:max-lg:hidden">
        <WorkflowNode
          icon={STEP_ICONS.trigger}
          kind="Trigger"
          title="Build Completed"
        />
        <WorkflowConnector />
        <div className="grid size-5 place-items-center rounded-full border-[0.5px] bg-app text-low shadow-xs ring-2 ring-(--orange-7)">
          <PlusIcon className="size-3" />
        </div>
      </div>
      <Card
        shadow="high"
        className="w-56 shrink-0 animate-slide-up-fade p-1 text-xs animate-delay-100 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        {STEP_KEYS.map((key) => (
          <Fragment key={key}>
            {key === FIRST_FLOW_STEP ? (
              <div className="mx-2 my-1 h-px bg-(--neutral-6)" />
            ) : null}
            <Row step={key} isHighlighted={key === "email"} />
          </Fragment>
        ))}
      </Card>
    </div>
  );
}

function Row(props: { step: StepKey; isHighlighted: boolean }) {
  const { step, isHighlighted } = props;
  return (
    <div
      className={clsx(
        "flex items-center gap-2 rounded-md px-2 py-1",
        isHighlighted && "bg-(--neutral-3)",
      )}
    >
      <span className="grid size-3.5 shrink-0 place-items-center text-low [&_img]:size-3.5 [&_svg]:size-3.5">
        {STEP_ICONS[step]}
      </span>
      {STEPS[step].label}
    </div>
  );
}
