import { CalendarClockIcon, MailIcon } from "lucide-react";

import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { SmallTitle } from "@/components/Typography";

/** The counts a summary lists, in the order and the words Argos sends. */
const COUNTS = [
  { label: "Builds", value: 48 },
  { label: "Approved", value: 37 },
  { label: "Rejected", value: 5 },
  { label: "Tests regressed", value: 2 },
];

/**
 * The "Weekly activity summary by email" recipe: the schedule that starts
 * it, and the summary it sends.
 */
export function ActivitySummary() {
  return (
    <div className="relative mx-auto flex w-full max-w-sm flex-col items-center gap-3 px-3">
      <div
        aria-hidden
        className="absolute top-16 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--orange-3),transparent_60%)] blur-3xl"
      />
      <Chip className="animate-slide-up-fade bg-app text-xs animate-duration-500 fill-mode-both motion-reduce:animate-fade-in">
        <CalendarClockIcon className="size-3.5 shrink-0" />
        Every Monday at 9:00 AM
      </Chip>
      <Card
        shadow="high"
        className="w-full animate-slide-up-fade overflow-hidden animate-delay-100 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <div className="flex items-center gap-2 border-b-[0.5px] px-3 py-2">
          <SmallTitle className="min-w-0">
            <MailIcon className="size-3 shrink-0" />
            <span className="truncate">[acme/web] Activity summary</span>
          </SmallTitle>
        </div>
        <div className="space-y-3 p-3">
          <div className="text-xxs text-low">Since Monday, Dec 7, 9:00 AM</div>
          <dl className="grid grid-cols-2 gap-2">
            {COUNTS.map((count) => (
              <div
                key={count.label}
                className="rounded-md border-[0.5px] bg-subtle px-2.5 py-2"
              >
                <dt className="text-xxs text-low">{count.label}</dt>
                <dd className="font-accent text-lg leading-tight font-medium tabular-nums">
                  {count.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="w-fit rounded-md bg-(--neutral-12) px-2.5 py-1 text-xxs font-medium text-(--neutral-1)">
            View the builds
          </div>
        </div>
      </Card>
    </div>
  );
}
