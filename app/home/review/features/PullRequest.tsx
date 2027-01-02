"use client";

import clsx from "clsx";
import { CheckIcon, GitMergeIcon, GitPullRequestArrowIcon } from "lucide-react";
import { useState } from "react";

import { CheckRow } from "@/app/review/features/GitHubChecks";
import { ArgosEmblem } from "@/components/ArgosEmblem";
import { Chip } from "@/components/Chip";
import { SceneCard, SceneHeader } from "@/components/SceneCard";
import { useScript } from "@/components/useScript";

import { CHANGE_COUNT } from "./Explanations";
import { PullRequestTitle } from "./PullRequestTitle";

const SCRIPT = [false, true];
const TIMES = [2400];

/**
 * The pull request, as Argos keeps it up to date: one comment, edited on every
 * build and every review, and the checks, the summary being the one branch
 * protection requires. The reader approves the build, then merges.
 */
export function PullRequest() {
  const {
    ref,
    value: isApproved,
    setValue: setIsApproved,
  } = useScript(SCRIPT, TIMES);
  const [isMerged, setIsMerged] = useState(false);

  return (
    <SceneCard ref={ref}>
      <SceneHeader>
        <PullRequestTitle />
        <Chip
          variant={isMerged ? "primary" : "success"}
          icon={isMerged ? GitMergeIcon : GitPullRequestArrowIcon}
          className="shrink-0 text-xxs"
        >
          {isMerged ? "Merged" : "Open"}
        </Chip>
      </SceneHeader>
      <div className="grid min-h-0 flex-1 md:grid-cols-2">
        <div className="flex min-w-0 flex-col justify-center p-6 max-md:hidden">
          <div className="mb-4 flex items-center gap-2 text-xs">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg border bg-(--primary-2)">
              <ArgosEmblem className="size-3.5 w-auto" aria-hidden />
            </span>
            <span className="font-semibold">argos-ci</span>
            <Chip className="text-xxs">bot</Chip>
            <span className="truncate text-low">
              {isApproved ? "edited just now" : "commented 2m ago"}
            </span>
          </div>
          <p className="mb-3 text-xs font-semibold">
            The latest updates on your projects.
          </p>
          <dl className="divide-y overflow-hidden rounded-lg border text-xs">
            <Row name="playwright">
              <Chip
                key={String(isApproved)}
                variant={isApproved ? "success" : "warning"}
                className="animate-pop text-xxs motion-reduce:animate-none"
              >
                {isApproved ? "Changes approved" : "Changes detected"}
              </Chip>
            </Row>
            <Row name="storybook">
              <Chip className="text-xxs">No changes detected</Chip>
            </Row>
            <Row name="preview">
              <span className="truncate font-mono text-xxs text-(--primary-11)">
                storybook-product-image-acme.argos-ci.live
              </span>
            </Row>
          </dl>
        </div>
        <div className="flex flex-col justify-center gap-2.5 bg-subtle p-4 sm:p-6 md:border-l-[0.5px]">
          <CheckRow
            title="argos/summary"
            provider="argos"
            required
            status={isApproved ? "success" : "fail"}
            description={
              isApproved
                ? "2 of 2 builds are good"
                : "1 of 2 builds is waiting for your decision"
            }
          />
          <CheckRow
            title="argos/playwright"
            provider="argos"
            status={isApproved ? "success" : "fail"}
            description={
              isApproved
                ? "Changes approved"
                : `${CHANGE_COUNT} changed, waiting for a review`
            }
            action={
              <button
                type="button"
                disabled={isMerged}
                onClick={() => setIsApproved(!isApproved)}
                className={clsx(
                  "flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xxs font-medium transition not-disabled:cursor-pointer not-disabled:active:scale-95",
                  isApproved
                    ? "text-(--success-11) not-disabled:hover:bg-(--success-4)"
                    : "bg-(--neutral-12) text-(--neutral-1) hover:bg-(--neutral-11)",
                )}
              >
                {isApproved ? <CheckIcon className="size-3" /> : null}
                {isApproved ? "Approved" : "Approve"}
              </button>
            }
          />
          <CheckRow
            title="argos/storybook"
            provider="argos"
            status="success"
            description="Everything's good!"
          />
          <button
            type="button"
            disabled={!isApproved}
            onClick={() => setIsMerged(!isMerged)}
            className={clsx(
              "mt-1.5 flex h-9 items-center justify-center gap-2 rounded-lg text-xs font-medium transition duration-300 not-disabled:cursor-pointer not-disabled:active:scale-[0.98]",
              isMerged
                ? "bg-(--primary-9) text-white"
                : isApproved
                  ? "bg-(--success-9) text-white hover:bg-(--success-10)"
                  : "bg-(--neutral-4) text-low",
            )}
          >
            <GitMergeIcon className="size-3.5" />
            {isMerged
              ? "Merged"
              : isApproved
                ? "Merge pull request"
                : "Merging is blocked"}
          </button>
        </div>
      </div>
    </SceneCard>
  );
}

function Row(props: { name: string; children: React.ReactNode }) {
  return (
    <div className="flex h-10 items-center gap-3 px-3">
      <dt className="w-20 shrink-0 font-semibold">{props.name}</dt>
      {/* No `truncate` here: it would cut the border of a chip. */}
      <dd className="flex min-w-0">{props.children}</dd>
    </div>
  );
}
