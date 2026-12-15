"use client";

import clsx from "clsx";
import {
  CalendarIcon,
  ChevronRightIcon,
  LayoutGridIcon,
  MessageSquarePlusIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import NextLink from "next/link";
import { useDeferredValue, useState } from "react";

import { Button } from "@/components/Button";
import type { RoadmapItem } from "@/lib/roadmap";
import {
  ROADMAP_STATUS_LABELS,
  ROADMAP_STATUSES,
  type RoadmapStatus,
} from "@/lib/roadmap-shared";

import { ItemIcon, StatusIcon, Timeframe } from "./item";
import {
  FeedbackButton,
  type RoadmapFilter,
  useRoadmap,
} from "./RoadmapProvider";
import { INPUT_CLASS_NAME } from "./styles";

const PAGE_SIZE = 12;

const FILTERS: RoadmapFilter[] = ["all", ...ROADMAP_STATUSES];

/** Lowercase, without accents, so "resume" finds "Résumé". */
function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Every item on the roadmap, upcoming first then newest shipped, with a
 * status filter, a search and a "Load more".
 */
export function RoadmapBoard(props: {
  items: RoadmapItem[];
  counts: Record<RoadmapStatus, number>;
}) {
  const { items } = props;
  const counts = { all: items.length, ...props.counts };
  const { filter, setFilter } = useRoadmap();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const terms = normalize(deferredQuery).split(/\s+/).filter(Boolean);
  const matches = items.filter((item) => {
    if (filter !== "all" && item.status !== filter) {
      return false;
    }
    const text = normalize(`${item.title} ${item.description}`);
    return terms.every((term) => text.includes(term));
  });

  // "Load more" counts per list: a new filter or search starts from one page,
  // wherever it was changed from.
  const listKey = `${filter}|${deferredQuery}`;
  const [pages, setPages] = useState({ key: listKey, count: 1 });
  const pageCount = pages.key === listKey ? pages.count : 1;
  const visible = matches.slice(0, pageCount * PAGE_SIZE);
  const filterLabel =
    filter === "all" ? "" : `${ROADMAP_STATUS_LABELS[filter].toLowerCase()} `;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="flex items-center gap-2 font-semibold">
          <LayoutGridIcon className="size-4 text-low" aria-hidden />
          All updates
        </h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <SearchIcon
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-(--neutral-9)"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search updates"
              aria-label="Search the roadmap"
              className={clsx(
                INPUT_CLASS_NAME,
                "h-9 pr-3 pl-8.5 sm:w-52 [&::-webkit-search-cancel-button]:hidden",
              )}
            />
          </div>
          <div
            role="group"
            aria-label="Filter by status"
            className="flex rounded-lg border-[0.5px] bg-subtle p-0.5"
          >
            {FILTERS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap text-low transition hover:text-default focus-visible:ring-2 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden aria-pressed:bg-app aria-pressed:text-default aria-pressed:shadow-xs sm:flex-none sm:px-2.5"
              >
                {value === "all" ? null : (
                  <StatusIcon status={value} className="size-3.5" />
                )}
                {value === "all" ? "All" : ROADMAP_STATUS_LABELS[value]}
                {/* The hero shows the counts on phones, where they don't fit. */}
                <span className="text-(--neutral-9) tabular-nums max-sm:hidden">
                  {counts[value]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.id} className="flex">
              <UpdateCard item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border-[0.5px] border-dashed px-6 py-14 text-center text-sm text-low">
          <p>
            {deferredQuery
              ? `No ${filterLabel}updates match “${deferredQuery}”.`
              : `No ${filterLabel}updates right now.`}
          </p>
          <Button
            variant="outline"
            size="small"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            <XIcon />
            Show all updates
          </Button>
        </div>
      )}

      {matches.length > visible.length ? (
        <div className="flex flex-col items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setPages({ key: listKey, count: pageCount + 1 })}
          >
            Load more
          </Button>
          <p className="text-xs text-low tabular-nums">
            Showing {visible.length} of {matches.length}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function UpdateCard(props: { item: RoadmapItem }) {
  const { item } = props;
  return (
    <article
      className={clsx(
        "group relative flex w-full flex-col rounded-xl border-[0.5px] bg-subtle p-4 transition",
        item.href &&
          "has-[a:focus-visible]:ring-4 has-[a:focus-visible]:ring-(--primary-a7) hover:border-(--neutral-8) hover:bg-app hover:shadow-xs",
      )}
    >
      <div className="flex items-start gap-2.5">
        <ItemIcon item={item} className="mt-0.5 size-4" />
        <h3 className="min-w-0 flex-1 text-sm leading-5 font-medium">
          {item.href ? (
            <NextLink
              href={item.href}
              className="outline-hidden after:absolute after:inset-0 after:rounded-xl"
            >
              {item.title}
            </NextLink>
          ) : (
            item.title
          )}
        </h3>
        <StatusIcon status={item.status} labelled className="mt-0.5 size-4" />
      </div>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-low">
        {item.description}
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-5 text-xs text-low">
        <span className="flex items-center gap-1.5">
          <CalendarIcon aria-hidden className="size-3.5" />
          <Timeframe item={item} fallback="No date yet" />
        </span>
        {item.href ? (
          <span className="flex items-center gap-0.5 transition group-hover:text-default">
            Changelog
            <ChevronRightIcon
              aria-hidden
              className="size-3.5 transition group-hover:translate-x-0.5"
            />
          </span>
        ) : (
          <FeedbackButton
            itemId={item.id}
            className="relative flex items-center gap-1 rounded transition hover:text-default focus-visible:ring-2 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden"
          >
            <MessageSquarePlusIcon aria-hidden className="size-3.5" />
            Give feedback
          </FeedbackButton>
        )}
      </div>
    </article>
  );
}
