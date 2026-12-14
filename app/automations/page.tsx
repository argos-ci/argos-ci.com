import {
  BotIcon,
  HistoryIcon,
  LayoutTemplateIcon,
  PlugIcon,
  SendIcon,
  SparklesIcon,
  SquareTerminalIcon,
  WorkflowIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { TrustedBy } from "@/app/common/TrustedBy";
import { AgentSection } from "@/components/AgentSection";
import { CallToActionSection } from "@/components/CallToActionSection";
import { Chip } from "@/components/Chip";
import { Code } from "@/components/Code";
import { Container } from "@/components/Container";
import { FAQSection } from "@/components/FAQSection";
import { TEXT_COLORS } from "@/components/feature-section/colors";
import {
  FeatureGrid,
  FeatureGridFeature,
  FeatureGridFeatureSmall,
} from "@/components/FeatureGrid";
import { PILLAR_ICONS } from "@/components/pillar-icons";
import { PillarHero } from "@/components/PillarHero";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";
import { getMetadata } from "@/lib/metadata";
import { getPillar, type PillarSlug } from "@/lib/pillars";

import { AUTOMATIONS_QUESTIONS } from "./faq";
import { ActivitySummary } from "./features/ActivitySummary";
import { AddStepMenu } from "./features/AddStepMenu";
import { FollowUpRun } from "./features/FollowUpRun";
import { TriggerPanel } from "./features/TriggerPanel";
import { WorkflowCanvas } from "./features/WorkflowCanvas";

const color = "orange" as const;

/** The hero heading, also the headline of the page's social image. */
const heroTitle = "No build left waiting for review";

export const metadata: Metadata = getMetadata({
  title: "Automations",
  absoluteTitle:
    "Argos Automations · Workflows that keep visual reviews moving",
  ogTitle: heroTitle,
  subtitle:
    "Post in Slack, email the team, request a review, and follow up when a build waits too long.",
  description:
    "Argos automations are workflows for visual testing. On a build, a review, a regressed test or a schedule, they post in Slack, Microsoft Teams or Discord, email the team, request a review, and follow up when nobody reviews in time.",
  pathname: "/automations",
});

/**
 * Real commands, in the order the argos-automation skill runs them:
 * docs/learn/automations/build-automations-with-ai-agents.
 */
const AGENT_COMMANDS = `npx skills add https://argos-ci.com
export ARGOS_PROJECT=acme/web
argos automation targets --json
argos automation test --event build.completed \\
  --actions-file actions.json
argos automation create --definition-file rule.json
argos automation runs <ruleId> --json`;

export default function Page() {
  return (
    <>
      <PillarHero
        color={color}
        label="Automations"
        title={heroTitle}
        description={
          <>
            Argos automations are workflows for visual testing. When a build
            completes, a review lands, a test regresses or a schedule comes,
            they post in Slack, Teams or Discord, email the team, request a
            review, and follow up when nobody reviews in time.
          </>
        }
      />
      <TrustedBy />

      <section>
        <div className="border-b px-4">
          <Container className="border-x bg-linear-to-b from-transparent to-(--neutral-2)">
            <SectionHeader
              align="center"
              className="max-w-2xl container-gutter"
            >
              <Chip icon={WorkflowIcon}>Workflows</Chip>
              <SectionHeaderTexts>
                <SectionTitle>
                  From trigger to follow-up, on a canvas
                </SectionTitle>
                <SectionDescription>
                  A rule starts on an event or a schedule and runs its steps in
                  order. Split it into paths, hold it with a delay, or wait for
                  the review and act on the verdict. Select a run, and the
                  canvas shows the way it went.
                </SectionDescription>
              </SectionHeaderTexts>
            </SectionHeader>
          </Container>
        </div>
        <div className="px-4">
          <Container className="border-x border-b py-12 md:py-18">
            <div role="presentation" className="cursor-default select-none">
              <WorkflowCanvas />
            </div>
          </Container>
        </div>
      </section>

      <section className="px-4">
        <FeatureGrid>
          <FeatureGridFeature
            title="Start on the moments that matter"
            description={
              <>
                A build completes or is reviewed, or a test regresses. Narrow it
                down by branch, build name, review state, reviewer, or how many
                screenshots changed, flaky changes apart. Or run it every day,
                weekday, or week.
              </>
            }
            href="/docs/learn/automations/triggers-and-conditions"
            illustration={<TriggerPanel />}
          />
          <FeatureGridFeature
            title="Reach people where they work"
            description={
              <>
                Post in Slack, Microsoft Teams, or Discord, email members and
                outside addresses once they confirm, request a review, or call
                your webhook. Then shape the flow with paths, a delay, or a wait
                for the review.
              </>
            }
            href="/docs/learn/automations/steps"
            illustration={<AddStepMenu />}
          />
          <FeatureGridFeature
            title="Follow up when a review stalls"
            description={
              <>
                <strong>Wait for review</strong> holds the run until the build
                is approved, rejected, or the wait times out, and goes on with
                that path. Remind the channel after a day, then ask someone
                else. A newer build of the pull request cancels the wait.
              </>
            }
            href="/docs/learn/automations/steps#wait-for-review"
            illustration={<FollowUpRun />}
          />
          <FeatureGridFeature
            title="A weekly summary, on schedule"
            description={
              <>
                Every day, weekday, or week, at the time and in the time zone
                you pick, Argos sends the project&apos;s activity: builds,
                approvals, rejections, and regressed tests. A quiet week sends
                nothing.
              </>
            }
            href="/docs/learn/automations/scheduled-summaries"
            illustration={<ActivitySummary />}
          />
        </FeatureGrid>
        <Container
          noGutter
          className="relative grid grid-cols-1 border-x border-b max-md:divide-y md:grid-cols-3 md:divide-x"
        >
          <FeatureGridFeatureSmall
            title="Four recipes to start from"
            description="Post in Slack when a build needs review, remind reviewers after a day, a weekly summary by email, an alert when a test regresses. Each opens the editor, ready to adjust."
            href="/docs/learn/automations#start-from-a-recipe"
            icon={LayoutTemplateIcon}
          />
          <FeatureGridFeatureSmall
            title="Test before it runs"
            description="Send a Slack, Teams, Discord, or email step once, on your project's latest build. A test email goes to you only."
            href="/docs/learn/automations/testing-and-runs#send-a-test"
            icon={SendIcon}
          />
          <FeatureGridFeatureSmall
            title="Every run, on the canvas"
            description="See the path each run took, where it waits, and why an action failed. Pause a rule to stop it and keep its history."
            href="/docs/learn/automations/testing-and-runs#runs"
            icon={HistoryIcon}
          />
        </Container>
        <Container className="h-12 border-x border-b" />
      </section>

      <AgentSection
        title="Describe the rule, your agent builds it"
        description={
          <>
            The <Code>argos-automation</Code> skill teaches your agent the whole
            loop: find the channels and people a rule can reach, send a test,
            create the rule, then read its runs. It works through the MCP server
            or the <Code>argos automation</Code> commands.
          </>
        }
        code={AGENT_COMMANDS}
        badge="argos-automation"
        docsHref="/docs/learn/automations/build-automations-with-ai-agents"
        cards={[
          {
            icon: SquareTerminalIcon,
            title: "CLI",
            description: (
              <>
                <Code>argos automation</Code> lists, creates, tests, pauses and
                deletes rules, and reads their runs, with <Code>--json</Code>{" "}
                for scripts.
              </>
            ),
            href: "/docs/reference/argos-command-line-interface-cli#automation-rules",
          },
          {
            icon: PlugIcon,
            title: "MCP server",
            description: (
              <>
                Connect <Code>mcp.argos-ci.com</Code> and your assistant builds,
                tests and maintains rules with the automation tools, within the
                scopes you grant.
              </>
            ),
            href: "/docs/agents/mcp-server",
          },
          {
            icon: SparklesIcon,
            title: "Agent skill",
            description: (
              <>
                <Code>npx skills add https://argos-ci.com</Code> installs{" "}
                <Code>argos-automation</Code> with the other Argos skills, for
                Claude Code, Codex, or Grok Build (formerly Cursor).
              </>
            ),
            href: "/docs/agents/agent-skills",
          },
        ]}
      />

      <FAQSection questions={AUTOMATIONS_QUESTIONS} />

      <section className="px-4">
        <Container
          noGutter
          className="relative grid grid-cols-1 border-x border-b max-md:divide-y md:grid-cols-3 md:divide-x"
        >
          <PillarLink
            slug="review"
            description="Automations act on what happens in a review: a verdict, a reviewer, a build nobody looked at."
          />
          <PillarLink
            slug="stabilize"
            description="When a test you resolved changes again, Test Regressed tells the people who own it."
          />
          <FeatureGridFeatureSmall
            title="For AI agents"
            description="The MCP server, the CLI and the skills that let agents build rules, review builds and fix what they broke."
            href="/ai-agents"
            icon={BotIcon}
            iconClassName={TEXT_COLORS.violet}
          />
        </Container>
        <Container className="h-12 border-x" />
      </section>
      <CallToActionSection />
    </>
  );
}

/** A pillar this page leads to, named, drawn and colored as everywhere else. */
function PillarLink(props: { slug: PillarSlug; description: string }) {
  const { slug, description } = props;
  const pillar = getPillar(slug);
  return (
    <FeatureGridFeatureSmall
      title={pillar.name}
      description={description}
      href={pillar.href}
      icon={PILLAR_ICONS[slug]}
      iconClassName={TEXT_COLORS[pillar.color]}
    />
  );
}
