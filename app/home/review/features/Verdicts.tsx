"use client";

import clsx from "clsx";
import { CheckIcon, ClockIcon, XIcon } from "lucide-react";

import { andrewAvatar, ninaAvatar } from "@/app/assets/people/library";
import { CheckRow } from "@/app/review/features/GitHubChecks";
import { ClaudeMark } from "@/components/ClaudeMark";
import { PersonAvatar } from "@/components/PersonAvatar";
import { SceneCard, SceneHeader, ScenePane } from "@/components/SceneCard";
import type { ThemeImageProps } from "@/components/ThemeImage";
import { useScript } from "@/components/useScript";

import { PullRequestTitle } from "./PullRequestTitle";

type Verdict = "approved" | "rejected" | "pending";

/**
 * Andrew's agent submitted his review: Argos counts it as his, and says which
 * agent it was.
 */
const REVIEWERS: {
  name: string;
  meta: React.ReactNode;
  avatar?: ThemeImageProps["src"];
}[] = [
  { name: "Nina", meta: "10:24 local", avatar: ninaAvatar },
  {
    name: "Andrew",
    meta: (
      <>
        with <ClaudeMark className="size-3" /> Claude Code
      </>
    ),
    avatar: andrewAvatar,
  },
  { name: "You", meta: "Your turn" },
];

/** Nina approves, then Andrew's agent rejects. The reader decides the rest. */
const SCRIPT: Verdict[][] = [
  ["pending", "pending", "pending"],
  ["approved", "pending", "pending"],
  ["approved", "rejected", "pending"],
];
const TIMES = [900, 2000];

const OUTCOMES = {
  approved: {
    icon: CheckIcon,
    className: "bg-(--success-3) text-(--success-11) ring-(--success-6)",
    title: "Build approved",
    text: "One approval is enough, as long as nobody rejects.",
    check: { status: "success", description: "Changes approved" },
  },
  rejected: {
    icon: XIcon,
    className: "bg-(--danger-3) text-(--danger-11) ring-(--danger-6)",
    title: "Build rejected",
    text: "One rejection blocks it, whoever else approved.",
    check: { status: "fail", description: "Changes rejected" },
  },
  pending: {
    icon: ClockIcon,
    className: "bg-(--amber-3) text-(--amber-11) ring-(--amber-6)",
    title: "Waiting for a review",
    text: "Nobody has decided yet.",
    check: { status: "pending", description: "Waiting for your decision" },
  },
} as const;

/** One rejection blocks; otherwise one approval passes. */
function getOutcome(verdicts: Verdict[]): Verdict {
  return (
    (["rejected", "approved"] as const).find((verdict) =>
      verdicts.includes(verdict),
    ) ?? "pending"
  );
}

/** The reviewers of a build, and what their verdicts add up to. */
export function Verdicts() {
  const {
    ref,
    value: verdicts,
    setValue: setVerdicts,
    isChosen,
  } = useScript(SCRIPT, TIMES);
  const outcomeKey = getOutcome(verdicts);
  const outcome = OUTCOMES[outcomeKey];

  const toggle = (index: number, verdict: Verdict) => {
    setVerdicts(
      verdicts.map((current, currentIndex) =>
        currentIndex !== index
          ? current
          : current === verdict
            ? "pending"
            : verdict,
      ),
    );
  };

  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <PullRequestTitle />
        <span className="shrink-0 text-xs text-low">
          {verdicts.filter((verdict) => verdict !== "pending").length} of{" "}
          {REVIEWERS.length} reviewed
        </span>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 sm:grid-cols-2">
        <ul className="flex flex-col divide-y-[0.5px]">
          {REVIEWERS.map((reviewer, index) => (
            <li
              key={reviewer.name}
              className="flex flex-1 items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-6"
            >
              <PersonAvatar src={reviewer.avatar} className="size-10" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium">{reviewer.name}</div>
                <div className="flex items-center gap-1 text-xs text-low">
                  {reviewer.meta}
                </div>
              </div>
              <VerdictButton
                verdict="approved"
                isChosen={verdicts[index] === "approved"}
                label={`Approve as ${reviewer.name}`}
                onClick={() => toggle(index, "approved")}
              />
              <VerdictButton
                verdict="rejected"
                isChosen={verdicts[index] === "rejected"}
                label={`Reject as ${reviewer.name}`}
                onClick={() => toggle(index, "rejected")}
              />
            </li>
          ))}
        </ul>
        <ScenePane className="flex-col gap-5 p-5 text-center sm:px-8">
          <div
            aria-live={isChosen ? "polite" : "off"}
            className="flex flex-col items-center"
          >
            <span
              // A new outcome pops in.
              key={outcomeKey}
              className={clsx(
                "mb-3 grid size-14 animate-pop place-items-center rounded-full ring-1 motion-reduce:animate-none",
                outcome.className,
              )}
            >
              <outcome.icon className="size-6" />
            </span>
            <span className="font-accent text-xl font-medium">
              {outcome.title}
            </span>
            <span className="mt-1 text-xs text-low">{outcome.text}</span>
          </div>
          <div className="w-full text-left">
            <CheckRow title="argos" provider="argos" {...outcome.check} />
          </div>
        </ScenePane>
      </div>
    </SceneCard>
  );
}

function VerdictButton(props: {
  verdict: "approved" | "rejected";
  isChosen: boolean;
  label: string;
  onClick: () => void;
}) {
  const { verdict, isChosen, label, onClick } = props;
  const isApproval = verdict === "approved";
  const Icon = isApproval ? CheckIcon : XIcon;
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isChosen}
      onClick={onClick}
      className={clsx(
        "grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg border transition duration-200 not-first-of-type:-ml-2 active:scale-90 sm:not-first-of-type:-ml-2.5",
        isChosen
          ? isApproval
            ? "border-(--success-9) bg-(--success-9) text-white"
            : "border-(--danger-9) bg-(--danger-9) text-white"
          : isApproval
            ? "text-low hover:border-(--success-8) hover:bg-(--success-3) hover:text-(--success-11)"
            : "text-low hover:border-(--danger-8) hover:bg-(--danger-3) hover:text-(--danger-11)",
      )}
    >
      <Icon className="size-4" strokeWidth={2.5} />
    </button>
  );
}
