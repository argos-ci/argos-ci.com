import { CalendarClockIcon, HourglassIcon, WorkflowIcon } from "lucide-react";
import Link from "next/link";

import { ActivitySummary } from "@/app/automations/features/ActivitySummary";
import { AddStepMenu } from "@/app/automations/features/AddStepMenu";
import { FollowUpRun } from "@/app/automations/features/FollowUpRun";
import { Button } from "@/components/Button";
import { FeatureSection } from "@/components/feature-section/FeatureSection";

/**
 * Right after Review, which it extends: Review is where a build gets
 * approved, Automations make sure someone gets to it.
 */
export function Automations() {
  return (
    <FeatureSection
      features={[
        {
          key: "steps",
          icon: <WorkflowIcon />,
          title: "Every step on one canvas",
          text: "Post in Slack, Teams, or Discord, send an email, request a review, or call a webhook. Split into paths, add a delay, or wait for the review.",
          main: <AddStepMenu />,
          href: "/automations",
        },
        {
          key: "follow-up",
          icon: <HourglassIcon />,
          title: "Follow up when a review stalls",
          text: "Wait a day for the review, then remind the channel and ask someone else. A newer build of the pull request cancels the wait.",
          main: <FollowUpRun />,
          href: "/automations",
        },
        {
          key: "summary",
          icon: <CalendarClockIcon />,
          title: "A summary on schedule",
          text: "Every day, weekday, or week: the project's builds, approvals, rejections, and regressed tests, by email or in chat.",
          main: <ActivitySummary />,
          href: "/automations",
        },
      ]}
      color="orange"
      featureName="Automations"
      title="Keep every review moving"
      description={`Automations react to builds, reviews, regressed tests, and schedules.\nThey reach the right people, and follow up when nobody reviews in time.`}
      cta={
        <Button variant="outline" asChild>
          <Link href="/automations">Explore Automations</Link>
        </Button>
      }
    />
  );
}
