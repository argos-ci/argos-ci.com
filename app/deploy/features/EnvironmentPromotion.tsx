import clsx from "clsx";
import { ArrowRightIcon, GitMergeIcon, GlobeIcon } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import { ProductShot } from "@/components/ProductShot";

/**
 * Preview on the pull request, production on the domain you own. The preview
 * shows its branch URL (`<project>-<branch>-<account>.argos-ci.live`), the
 * one that follows the pull request as it evolves. The two cards sit side by
 * side and stack on narrow screens, where the arrow turns downward.
 */
export function EnvironmentPromotion() {
  return (
    <div className="flex w-full max-w-2xl items-center justify-center gap-3 max-sm:flex-col md:gap-4">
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
      <div className="flex items-center gap-1 text-(--primary-11) sm:flex-col">
        <GitMergeIcon className="size-4" />
        <ArrowRightIcon className="size-4 animate-promote-push motion-reduce:animate-none max-sm:rotate-90" />
      </div>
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
        {/* What production served until the merge. */}
        <ProductShot
          state="baseline"
          className="absolute inset-0 animate-promote opacity-0 motion-reduce:animate-none"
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
  /** The page it serves, on screens wide enough for both. */
  children: React.ReactNode;
}) {
  const { badge, branch, url, text, className, children } = props;
  return (
    <Card
      shadow="high"
      className={clsx(
        "w-full min-w-0 flex-1 animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in",
        className,
      )}
    >
      <div className="relative border-b-[0.5px] max-sm:hidden">{children}</div>
      <div className="p-3 sm:p-4">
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
