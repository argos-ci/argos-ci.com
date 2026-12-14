import {
  ReviewOutcomes,
  RuleCardHeader,
  STEP_ICONS,
  WorkflowConnector,
  WorkflowNode,
} from "@/app/automations/features/WorkflowParts";
import { Card } from "@/components/Card";

/**
 * The "Remind reviewers after a day" recipe as the automation canvas draws
 * it, with the real labels: a Build Completed trigger, a Wait for review
 * that splits into Approved, Rejected and Timed out, and a Slack post on
 * Timed out.
 */
export function AutomationRule() {
  return (
    <div className="relative mx-auto w-full max-w-xl px-3">
      <div
        aria-hidden
        className="absolute top-12 -right-12 -left-12 -z-10 h-28 rounded-full bg-[radial-gradient(circle_at_center,var(--pink-3),transparent_60%)] blur-3xl"
      />
      <Card
        className="animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
        shadow="high"
      >
        <RuleCardHeader title="Remind reviewers after a day" status="Active" />
        <div className="flex flex-col items-center bg-subtle p-3">
          <WorkflowNode
            visited
            icon={STEP_ICONS.trigger}
            kind="Trigger"
            title="Build Completed"
            detail="Build conclusion is Changes detected"
          />
          <WorkflowConnector visited />
          <WorkflowNode
            visited
            icon={STEP_ICONS.waitForReview}
            kind="Wait"
            title="Wait for review"
            detail="At most 1 day"
          />
          <WorkflowConnector visited />
          <ReviewOutcomes
            timedOut={
              <WorkflowNode
                compact
                visited
                icon={STEP_ICONS.slack}
                kind="Action"
                title="Post in Slack"
                detail="#frontend-reviews"
              />
            }
          />
        </div>
      </Card>
    </div>
  );
}
