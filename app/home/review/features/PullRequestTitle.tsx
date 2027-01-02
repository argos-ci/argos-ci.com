import { GitPullRequestArrowIcon } from "lucide-react";

import { SmallTitle } from "@/components/Typography";

/** The pull request the three illustrations of the section are about. */
export function PullRequestTitle() {
  return (
    <SmallTitle className="min-w-0">
      <GitPullRequestArrowIcon className="size-3.5 shrink-0 text-(--pink-11)" />
      <span className="truncate">enlarge the product image</span>
      <span className="shrink-0 text-low">#4</span>
    </SmallTitle>
  );
}
