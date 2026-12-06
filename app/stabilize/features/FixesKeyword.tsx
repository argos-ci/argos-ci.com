import { ArrowDownIcon, CircleCheckIcon, GitMergeIcon } from "lucide-react";

import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";

/**
 * The pull request that fixes a flaky test names it in its description. Once
 * merged, Argos resolves the test in the merge commit, so only builds that
 * contain the fix can catch it flaking again.
 */
export function FixesKeyword() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-2">
      <Card
        shadow="high"
        className="w-full animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
          <span className="flex min-w-0 items-center gap-1.5 text-xs font-medium">
            <GitMergeIcon className="size-3 shrink-0 text-(--primary-11)" />
            <span className="truncate">Wait for the price animation</span>
          </span>
          <Chip variant="primary" className="text-xxs">
            Merged
          </Chip>
        </div>
        <div className="space-y-2 p-3 text-xs text-low">
          <p>The price column animated on load. Wait for it to end.</p>
          <p>
            <span className="font-medium text-default">Fixes</span>{" "}
            <span className="rounded-sm bg-(--primary-3) px-1 font-mono text-(--primary-11)">
              WEB-XF23D
            </span>
          </p>
        </div>
      </Card>
      <ArrowDownIcon className="size-4 animate-fade-in text-low animate-delay-200 fill-mode-both" />
      <Card
        shadow="medium"
        className="flex w-full animate-slide-up-fade items-center justify-between gap-2 px-3 py-2 animate-delay-300 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
      >
        <span className="text-xxs text-low">
          <span className="font-mono text-default">WEB-XF23D</span> · in merge
          commit <span className="font-mono">8f3c2a1</span>
        </span>
        <Chip variant="success" icon={CircleCheckIcon} className="text-xxs">
          Resolved
        </Chip>
      </Card>
    </div>
  );
}
