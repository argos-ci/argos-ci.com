import clsx from "clsx";
import {
  ArrowRightIcon,
  MessageSquarePlusIcon,
  TelescopeIcon,
} from "lucide-react";

import type { RoadmapItem } from "@/lib/roadmap";
import { ROADMAP_STATUS_LABELS } from "@/lib/roadmap-shared";

import { ItemIcon, StatusIcon, Timeframe } from "./item";
import { FeedbackButton } from "./RoadmapProvider";

/** How many projects the section features; the rest are in the updates. */
const FEATURED_COUNT = 3;

const STAGGER_DELAYS = ["", "animate-delay-100", "animate-delay-200"];

/**
 * The projects being planned and built, as large cards, next to the
 * section's introduction. An odd number of cards gets a card inviting
 * requests, so the grid stays even.
 */
export function UpNext(props: { items: RoadmapItem[] }) {
  const items = props.items.slice(0, FEATURED_COUNT);
  return (
    <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="flex flex-col justify-between gap-6 container-gutter pt-10 pb-6 md:border-r md:py-14">
        <div className="flex flex-col gap-3 md:sticky md:top-24">
          <div className="flex items-center gap-2 text-sm font-medium text-(--primary-11)">
            <TelescopeIcon aria-hidden className="size-4" />
            Up next
          </div>
          <h2 className="font-accent text-3xl font-medium text-balance">
            What we&apos;re building now
          </h2>
          <p className="text-base leading-relaxed text-low">
            The projects our team is planning and building, read from the Linear
            workspace we plan in. When our plans change, this page follows.
          </p>
        </div>
        <p className="flex items-center gap-2 text-xs text-low">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-(--green-9) opacity-50 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-(--green-9)" />
          </span>
          Updated hourly from Linear
        </p>
      </div>
      <ul className="grid gap-4 container-gutter pb-10 sm:grid-cols-2 md:py-14">
        {items.map((item, index) => (
          <li
            key={item.id}
            className={clsx(
              "flex animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-fade-in",
              STAGGER_DELAYS[index],
            )}
          >
            <ProjectCard item={item} />
          </li>
        ))}
        {items.length % 2 === 1 ? (
          <li className="flex">
            <RequestCard />
          </li>
        ) : null}
      </ul>
    </div>
  );
}

function DetailRow(props: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <dt className="text-low">{props.label}</dt>
      <span aria-hidden className="h-px flex-1 border-t border-dashed" />
      <dd className="flex items-center gap-1.5 font-medium">
        {props.children}
      </dd>
    </div>
  );
}

function ProjectCard(props: { item: RoadmapItem }) {
  const { item } = props;
  const color = item.color ?? "var(--primary-9)";
  return (
    <article className="flex w-full flex-col rounded-xl border-[0.5px] bg-app p-5 shadow-xs">
      <div
        className="grid size-10 place-content-center rounded-lg border-[0.5px]"
        style={{
          backgroundColor: `color-mix(in oklab, ${color} 12%, transparent)`,
          borderColor: `color-mix(in oklab, ${color} 35%, transparent)`,
        }}
      >
        <ItemIcon item={{ icon: item.icon, color }} className="size-5" />
      </div>
      <h3 className="mt-4 font-semibold text-balance">{item.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-low">
        {item.description}
      </p>
      <dl className="mt-auto flex flex-col gap-2 pt-6 text-xs">
        <DetailRow label="Timeline">
          <Timeframe item={item} fallback="Not scheduled yet" />
        </DetailRow>
        <DetailRow label="Status">
          <StatusIcon status={item.status} className="size-3.5" />
          {ROADMAP_STATUS_LABELS[item.status]}
        </DetailRow>
        {item.progress ? (
          <DetailRow label="Progress">
            <span
              role="progressbar"
              aria-valuenow={item.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${item.title} progress`}
              className="h-1.5 w-14 overflow-hidden rounded-full bg-(--neutral-4)"
            >
              <span
                className="block h-full rounded-full bg-(--amber-9)"
                style={{ width: `${item.progress}%` }}
              />
            </span>
            <span className="tabular-nums">{item.progress}%</span>
          </DetailRow>
        ) : null}
      </dl>
      <div className="mt-5 border-t border-dashed pt-4">
        <FeedbackButton
          itemId={item.id}
          className="group flex items-center gap-1.5 rounded text-xs font-medium text-low transition hover:text-default focus-visible:ring-2 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden"
        >
          <MessageSquarePlusIcon aria-hidden className="size-3.5" />
          Tell us you need this
          <ArrowRightIcon
            aria-hidden
            className="size-3 transition group-hover:translate-x-0.5"
          />
        </FeedbackButton>
      </div>
    </article>
  );
}

function RequestCard() {
  return (
    <FeedbackButton
      itemId=""
      className="group relative flex w-full flex-col items-start justify-end gap-2 overflow-hidden rounded-xl border-[0.5px] border-dashed border-(--neutral-7) p-5 text-left transition hover:border-(--primary-8) hover:bg-(--primary-2) focus-visible:ring-4 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden max-sm:min-h-44"
    >
      <span
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(var(--neutral-6)_1px,transparent_1px)] mask-[radial-gradient(circle_at_70%_25%,black,transparent_70%)] bg-size-[12px_12px] transition group-hover:bg-[radial-gradient(var(--primary-7)_1px,transparent_1px)]"
      />
      <span className="relative grid size-10 place-content-center rounded-lg border-[0.5px] bg-app text-(--primary-11) shadow-xs transition group-hover:-translate-y-0.5">
        <MessageSquarePlusIcon
          aria-hidden
          strokeWidth={1.75}
          className="size-5"
        />
      </span>
      <span className="relative mt-2 font-semibold">
        Don&apos;t see what you need?
      </span>
      <span className="relative flex items-center gap-1 text-sm text-low transition group-hover:text-default">
        Tell us what to build next
        <ArrowRightIcon
          aria-hidden
          className="size-3.5 transition group-hover:translate-x-0.5"
        />
      </span>
    </FeedbackButton>
  );
}
