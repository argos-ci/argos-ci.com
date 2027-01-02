import {
  GitPullRequestIcon,
  MessageSquareTextIcon,
  MessagesSquareIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";

import { gitbookAgentQuote } from "@/app/assets/customers/library/gitbook";
import { Button } from "@/components/Button";
import { FeatureSection } from "@/components/feature-section/FeatureSection";

import { Explanations } from "./features/Explanations";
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
          text: "Comment on the exact pixel, an area or a line of text. The thread stays with the change until it's settled, in real time.",
          main: <ReviewCanvas />,
          hint: "Click the changes to pin a comment",
          href: "/review#together",
        },
        {
          key: "explanations",
          icon: <MessageSquareTextIcon />,
          title: "Your agent says why",
          text: "The agent that wrote the change explains it next to the diff, one reason per cause. Check it, then approve the expected changes together.",
          main: <Explanations />,
          hint: "Approve the expected changes",
          href: "/review#explanations",
        },
        {
          key: "reviewers",
          icon: <UsersIcon />,
          title: "Every verdict counts",
          text: "Ask the people you need and follow each verdict. One rejection blocks the build. Without one, a single approval passes it, from a person or an agent.",
          main: <Verdicts />,
          hint: "Change a verdict",
          href: "/review#together",
        },
        {
          key: "pr-check",
          icon: <GitPullRequestIcon />,
          title: "Lands on the pull request",
          text: "A status check you can require before merging, and one comment that Argos updates with every build and every review.",
          main: <PullRequest />,
          hint: "Approve, then merge",
          href: "/review#ship",
        },
      ]}
      color="pink"
      featureName="Review"
      title="Approve what changed, together"
      description={`Your team and your agents look at the same changes and talk in the same threads.\nReview at your desk or on your phone: the result lands on the pull request.`}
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
