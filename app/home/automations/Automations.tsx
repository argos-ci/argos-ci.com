import { CalendarClockIcon, HourglassIcon, WorkflowIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/Button";
import { FeatureSection } from "@/components/feature-section/FeatureSection";

import { FollowUp } from "./features/FollowUp";
import { Summary } from "./features/Summary";
import { WorkflowEditor } from "./features/WorkflowEditor";

/**
 * Extends Review, which it extends: Review is where a build gets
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
          main: <WorkflowEditor />,
          hint: "Pick an outcome, then a step",
          href: "/automations",
        },
        {
          key: "follow-up",
          icon: <HourglassIcon />,
          title: "Follow up when a review stalls",
          text: "Wait a day for the review, then remind the channel and ask someone else. A newer build of the pull request cancels the wait.",
          main: <FollowUp />,
          hint: "Go through the run",
          href: "/automations",
        },
        {
          key: "summary",
          icon: <CalendarClockIcon />,
          title: "A summary on schedule",
          text: "Every day, weekday, or week: the project's builds, approvals, rejections, and regressed tests, by email or in chat.",
          main: <Summary />,
          hint: "Change the schedule or the channel",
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
