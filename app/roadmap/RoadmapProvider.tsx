"use client";

import { createContext, use, useState } from "react";

import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";
import {
  FEEDBACK_SECTION_ID,
  getFeedbackFieldId,
  type RoadmapStatus,
  UPDATES_SECTION_ID,
} from "@/lib/roadmap-shared";

export type RoadmapFilter = "all" | RoadmapStatus;

type RoadmapContextValue = {
  filter: RoadmapFilter;
  setFilter: (filter: RoadmapFilter) => void;
  /** Filters the updates and brings them into view. */
  showUpdates: (filter: RoadmapFilter) => void;
  /** The project the feedback form is about, or "" for something new. */
  feedbackItemId: string;
  setFeedbackItemId: (id: string) => void;
  /** Points the feedback form at a project and brings it into view. */
  requestFeedback: (itemId: string) => void;
};

const RoadmapContext = createContext<RoadmapContextValue | null>(null);

export function useRoadmap(): RoadmapContextValue {
  const value = use(RoadmapContext);
  if (!value) {
    throw new Error("useRoadmap must be used inside <RoadmapProvider>");
  }
  return value;
}

/**
 * The state the sections of the roadmap share: the status filter, which the
 * hero's counters set too, and the project the feedback form is about, which
 * each upcoming project can point it at.
 */
export function RoadmapProvider(props: { children: React.ReactNode }) {
  const [filter, setFilter] = useState<RoadmapFilter>("all");
  const [feedbackItemId, setFeedbackItemId] = useState("");
  const reduceMotion = usePrefersReducedMotion();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    history.replaceState(null, "", `#${id}`);
  };

  const value: RoadmapContextValue = {
    filter,
    setFilter,
    showUpdates: (next) => {
      setFilter(next);
      scrollToSection(UPDATES_SECTION_ID);
    },
    feedbackItemId,
    setFeedbackItemId,
    requestFeedback: (itemId) => {
      setFeedbackItemId(itemId);
      scrollToSection(FEEDBACK_SECTION_ID);
      document
        .getElementById(getFeedbackFieldId("message"))
        ?.focus({ preventScroll: true });
    },
  };

  return <RoadmapContext value={value}>{props.children}</RoadmapContext>;
}

/** A button that points the feedback form at a project. */
export function FeedbackButton(props: {
  itemId: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { requestFeedback } = useRoadmap();
  return (
    <button
      type="button"
      className={props.className}
      onClick={() => requestFeedback(props.itemId)}
    >
      {props.children}
    </button>
  );
}

/** The hero's counters, each a shortcut to the updates with that status. */
export function StatusCounter(props: {
  status: RoadmapStatus;
  children: React.ReactNode;
}) {
  const { showUpdates } = useRoadmap();
  return (
    <button
      type="button"
      onClick={() => showUpdates(props.status)}
      className="inline-flex items-center gap-1.5 rounded-full border-[0.5px] bg-app/80 px-2.5 py-1 text-xs font-medium shadow-xs backdrop-blur-sm transition hover:border-(--neutral-8) hover:bg-app focus-visible:ring-4 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm"
    >
      {props.children}
    </button>
  );
}
