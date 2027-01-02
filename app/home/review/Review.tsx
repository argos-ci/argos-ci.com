import {
  GitPullRequestIcon,
  MessagesSquareIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";

import { gitbookAgentQuote } from "@/app/assets/customers/library/gitbook";
import { Button } from "@/components/Button";
import { FeatureSection } from "@/components/feature-section/FeatureSection";

import { PullRequest } from "./features/PullRequest";
import { ReviewCanvas } from "./features/ReviewCanvas";
import { Verdicts } from "./features/Verdicts";

export function Review() {
  return (
    <FeatureSection
      features={[
        {
          key: "canvas",
          icon: <MessagesSquareIcon />,
          title: "Pin it, discuss it",
          text: "Pin a comment to the exact pixel, an area or a line, discuss it in a thread, and resolve it when it's settled, all in real time.",
          main: <ReviewCanvas />,
          hint: "Click the changes to pin a comment",
          href: "/review#together",
        },
        {
          key: "reviewers",
          icon: <UsersIcon />,
          title: "Every verdict counts",
          text: "Request reviewers and track each verdict on its own. One rejection blocks; otherwise one approval passes, whether a person or an agent submitted it.",
          main: <Verdicts />,
          hint: "Change a verdict",
          href: "/review#together",
        },
        {
          key: "pr-check",
          icon: <GitPullRequestIcon />,
          title: "Lands on the pull request",
          text: "A commit status you can require in branch protection, one PR comment kept current, and automations that post in Slack, Teams, or Discord, email, or remind reviewers when it matters.",
          main: <PullRequest />,
          hint: "Approve, then merge",
          href: "/review#ship",
        },
      ]}
      color="pink"
      featureName="Review"
      title="Approve what changed, together"
      description={`Pin comments to the exact pixel and cast your verdict, at your desk or on your phone.\nHumans and agents review in the same thread, and the result lands on the PR.`}
      story={{
        quote: gitbookAgentQuote,
        href: "/customers/gitbook",
      }}
      cta={
        <Button variant="outline" asChild>
          <Link href="/review">Explore Review</Link>
        </Button>
      }
    />
  );
}
