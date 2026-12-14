import clsx from "clsx";
import { PlusIcon } from "lucide-react";

import { Card } from "@/components/Card";

import {
  Glow,
  STEP_ICONS,
  WorkflowConnector,
  WorkflowNode,
} from "./WorkflowParts";

const ACTIONS = [
  { label: "Post in Slack", icon: STEP_ICONS.slack },
  { label: "Post in Microsoft Teams", icon: STEP_ICONS.teams },
  { label: "Post in Discord", icon: STEP_ICONS.discord },
  { label: "Call a webhook", icon: STEP_ICONS.webhook },
  { label: "Request a review", icon: STEP_ICONS.requestReview },
  { label: "Send an email", icon: STEP_ICONS.email, highlighted: true },
];

const STEPS = [
  { label: "Split into paths", icon: STEP_ICONS.paths },
  { label: "Delay", icon: STEP_ICONS.delay },
  { label: "Wait for review", icon: STEP_ICONS.waitForReview },
];

/**
 * The editor's add-step menu, every row the app lists: the six actions, then
 * the steps that shape the flow.
 */
export function AddStepMenu() {
  return (
    <div className="relative mx-auto flex w-full max-w-md items-start justify-center gap-4 px-3">
      <Glow />
      <div className="flex w-40 shrink-0 flex-col items-center pt-6 max-sm:hidden">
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
        {ACTIONS.map((item) => (
          <Row key={item.label} {...item} />
        ))}
        <div className="mx-2 my-1 h-px bg-(--neutral-6)" />
        {STEPS.map((item) => (
          <Row key={item.label} {...item} />
        ))}
      </Card>
    </div>
  );
}

function Row(props: {
  label: string;
  icon: React.ReactNode;
  highlighted?: boolean;
}) {
  const { label, icon, highlighted } = props;
  return (
    <div
      className={clsx(
        "flex items-center gap-2 rounded-md px-2 py-1",
        highlighted && "bg-(--neutral-3)",
      )}
    >
      <span className="grid size-3.5 shrink-0 place-items-center text-low [&_img]:size-3.5 [&_svg]:size-3.5">
        {icon}
      </span>
      {label}
    </div>
  );
}
