import clsx from "clsx";
import {
  ClockIcon,
  HourglassIcon,
  MailIcon,
  PlusIcon,
  SplitIcon,
  UserPlusIcon,
  WebhookIcon,
  ZapIcon,
} from "lucide-react";

import { slack } from "@/app/assets/brands/library";
import msteams from "@/app/home/integrations/assets/msteams.svg";
import { Card } from "@/components/Card";
import { DiscordIcon } from "@/components/icons/DiscordIcon";
import { ThemeImage } from "@/components/ThemeImage";

import { WorkflowConnector, WorkflowNode } from "./WorkflowNode";

const ACTIONS = [
  { label: "Post in Slack", icon: <ThemeImage src={slack.logo} alt="" /> },
  {
    label: "Post in Microsoft Teams",
    icon: <ThemeImage src={msteams} alt="" />,
  },
  {
    label: "Post in Discord",
    icon: <DiscordIcon className="text-[#5865F2]" />,
  },
  { label: "Call a webhook", icon: <WebhookIcon /> },
  { label: "Request a review", icon: <UserPlusIcon /> },
  { label: "Send an email", icon: <MailIcon />, highlighted: true },
];

const STEPS = [
  { label: "Split into paths", icon: <SplitIcon /> },
  { label: "Delay", icon: <ClockIcon /> },
  { label: "Wait for review", icon: <HourglassIcon /> },
];

/**
 * The editor's add-step menu, every row the app lists: the six actions, then
 * the steps that shape the flow.
 */
export function AddStepMenu() {
  return (
    <div className="relative mx-auto flex w-full max-w-md items-start justify-center gap-4 px-3">
      <div
        aria-hidden
        className="absolute top-16 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--orange-3),transparent_60%)] blur-3xl"
      />
      <div className="flex w-40 shrink-0 flex-col items-center pt-6 max-sm:hidden">
        <WorkflowNode
          icon={<ZapIcon className="text-(--primary-11)" />}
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
