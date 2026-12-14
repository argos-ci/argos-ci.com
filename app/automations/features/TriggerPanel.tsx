import clsx from "clsx";
import { CheckIcon, ChevronDownIcon, ZapIcon } from "lucide-react";

import { Card } from "@/components/Card";
import { SmallTitle } from "@/components/Typography";

/**
 * The trigger's side panel in the editor, in its own words: "Runs" picks
 * events or a schedule, "Events" the build events, and "Only when" the
 * conditions that narrow them.
 */
export function TriggerPanel() {
  return (
    <div className="relative mx-auto w-full max-w-sm px-3">
      <div
        aria-hidden
        className="absolute top-16 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--orange-3),transparent_60%)] blur-3xl"
      />
      <Card
        shadow="high"
        className="animate-slide-up-fade overflow-hidden mask-b-from-80% animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <div className="border-b-[0.5px] px-3 py-2">
          <SmallTitle>
            <ZapIcon className="size-3 text-(--primary-11)" />
            Trigger
          </SmallTitle>
        </div>
        <div className="divide-y-[0.5px] text-xs">
          <Section title="Runs">
            <Radio checked label="When an event happens" />
            <Radio
              label="On a schedule"
              description="Every day, weekday or week, with the project's activity."
            />
          </Section>
          <Section title="Events">
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <Checkbox checked label="Build Completed" />
              <Checkbox label="Build Reviewed" />
              <Checkbox label="Test Regressed" />
            </div>
          </Section>
          <Section
            title="Only when"
            right={
              <span className="flex items-center gap-1 rounded border-[0.5px] px-1.5 py-0.5 text-xxs">
                All conditions
                <ChevronDownIcon className="size-3 text-low" />
              </span>
            }
          >
            <Condition field="Build conclusion" operator="is">
              Changes detected
            </Condition>
            <Condition field="Branch" operator="matches">
              release/*
            </Condition>
          </Section>
        </div>
      </Card>
    </div>
  );
}

function Section(props: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { title, right, children } = props;
  return (
    <div className="space-y-1.5 px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="text-xxs font-semibold text-low">{title}</div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Radio(props: {
  label: string;
  description?: string;
  checked?: boolean;
}) {
  const { label, description, checked } = props;
  return (
    <div className="flex items-start gap-2">
      <span
        className={clsx(
          "mt-0.5 grid size-3 shrink-0 place-items-center rounded-full border",
          checked && "border-(--primary-9)",
        )}
      >
        {checked ? (
          <span className="size-1.5 rounded-full bg-(--primary-9)" />
        ) : null}
      </span>
      <div className="min-w-0 leading-tight">
        <div className="font-medium">{label}</div>
        {description ? (
          <div className="truncate text-xxs text-low">{description}</div>
        ) : null}
      </div>
    </div>
  );
}

function Checkbox(props: { label: string; checked?: boolean }) {
  const { label, checked } = props;
  return (
    <span className="flex items-center gap-1.5">
      <span
        className={clsx(
          "grid size-3 shrink-0 place-items-center rounded-[3px] border",
          checked && "border-(--primary-9) bg-(--primary-9) text-white",
        )}
      >
        {checked ? <CheckIcon className="size-2.5" strokeWidth={3} /> : null}
      </span>
      {label}
    </span>
  );
}

function Condition(props: {
  field: string;
  operator: string;
  children: React.ReactNode;
}) {
  const { field, operator, children } = props;
  return (
    <div className="flex min-w-0 items-center gap-1.5 rounded-md border-[0.5px] bg-subtle px-2 py-1">
      <span className="shrink-0 font-medium">{field}</span>
      <span className="shrink-0 text-low">{operator}</span>
      <span className="truncate rounded border-[0.5px] bg-app px-1.5 font-mono text-xxs">
        {children}
      </span>
    </div>
  );
}
