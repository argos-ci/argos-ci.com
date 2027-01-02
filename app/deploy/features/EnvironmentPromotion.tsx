"use client";

import clsx from "clsx";
import { ArrowRightIcon, GitMergeIcon, GlobeIcon } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import { ProductShot } from "@/components/ProductShot";
import { useScript } from "@/components/useScript";

const SCRIPT = [false, true];
const TIMES = [1800];

/**
 * Preview on the pull request, production on the domain you own. The preview
 * shows its branch URL (`<project>-<branch>-<account>.argos-ci.live`), the
 * one that follows the pull request as it evolves. Merging puts its page in
 * production. The two cards sit side by side and stack on narrow screens,
 * where the arrow turns downward and the page is a thumbnail.
 */
export function EnvironmentPromotion() {
  const {
    ref,
    value: isMerged,
    setValue: setIsMerged,
  } = useScript(SCRIPT, TIMES);
  return (
    <div
      ref={ref}
      className="mx-auto flex w-full max-w-190 items-center justify-center max-sm:flex-col max-sm:gap-3"
    >
      <Environment
        badge={
          <Badge className="gap-1 border-(--teal-7) text-xxs text-(--teal-11)">
            <DotIndicator variant="success" />
            Preview
          </Badge>
        }
        branch="product-image"
        url="storybook-product-image-acme.argos-ci.live"
        text="Branch URL, follows the pull request"
      >
        <ProductShot state="fixed" />
      </Environment>
      <button
        type="button"
        onClick={() => setIsMerged(!isMerged)}
        className={clsx(
          "z-10 -mx-3.5 flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-md/7 transition duration-300 active:scale-95",
          isMerged
            ? "border-(--primary-9) bg-(--primary-9) text-white"
            : "bg-app text-(--primary-11) hover:border-(--primary-8)",
        )}
      >
        <GitMergeIcon className="size-3.5" />
        {isMerged ? "Merged" : "Merge"}
        <ArrowRightIcon className="size-3.5 max-sm:rotate-90" />
      </button>
      <Environment
        badge={
          <Badge className="gap-1 border-(--primary-7) text-xxs text-(--primary-11)">
            <GlobeIcon className="size-3" />
            Production
          </Badge>
        }
        branch="main"
        url="storybook.acme.com"
        text="Your domain, promoted on every merge"
        className="border-(--primary-6) animate-delay-150"
      >
        <ProductShot state="fixed" />
        {/* What production serves until the merge. */}
        <ProductShot
          state="baseline"
          className={clsx(
            "absolute inset-0 transition-opacity duration-700",
            isMerged && "opacity-0",
          )}
        />
      </Environment>
    </div>
  );
}

function Environment(props: {
  badge: React.ReactNode;
  branch: string;
  url: string;
  text: string;
  className?: string;
  /** The page it serves. */
  children: React.ReactNode;
}) {
  const { badge, branch, url, text, className, children } = props;
  return (
    <Card
      shadow="high"
      className={clsx(
        "w-full min-w-0 flex-1 animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in max-sm:flex max-sm:flex-row-reverse max-sm:items-center",
        className,
      )}
    >
      <div className="relative shrink-0 max-sm:mr-3 max-sm:w-24 max-sm:overflow-hidden max-sm:rounded-md max-sm:border-[0.5px] sm:border-b-[0.5px]">
        {children}
      </div>
      <div className="min-w-0 flex-1 p-3 sm:p-4">
        <div className="mb-2 flex items-center gap-2">
          {badge}
          <span className="truncate text-xs text-low">{branch}</span>
        </div>
        <div className="truncate font-mono text-xxs tracking-tight">{url}</div>
        <div className="mt-1 text-xxs text-low">{text}</div>
      </div>
    </Card>
  );
}
