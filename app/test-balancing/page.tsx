import {
  CodeXmlIcon,
  PlugIcon,
  SquareTerminalIcon,
  TagIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { TrustedBy } from "@/app/common/TrustedBy";
import { AgentSection } from "@/components/AgentSection";
import { CallToActionSection } from "@/components/CallToActionSection";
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
import { getMetadata } from "@/lib/metadata";
import { getPillar } from "@/lib/pillars";

import { BALANCING_AGENT_COMMANDS } from "./configs";
import { TEST_BALANCING_QUESTIONS } from "./faq";
import { AddShards } from "./features/AddShards";
import { CiCost } from "./features/CiCost";
import { FallbackLogs } from "./features/FallbackLogs";
import { FileDurations } from "./features/FileDurations";
import { OnePlan } from "./features/OnePlan";
import { Pricing } from "./features/Pricing";
import { Setup } from "./features/Setup";
import { ShardRace } from "./features/ShardRace";
import { TimeSaved } from "./features/TimeSaved";
import {
  formatDuration,
  MORE_SHARDS,
  SETUP_DURATION,
  SHARD_COUNT,
  TEST_COUNT,
  TEST_FILES,
  TESTS_PER_FILE,
} from "./suite";

/** The hero heading, also the headline of the page's social image. */
const heroTitle = "Run your tests faster, pay less for CI";

export const metadata: Metadata = getMetadata({
  title: "Test balancing",
  absoluteTitle: "Test balancing for Playwright and Vitest shards · Argos",
  ogTitle: heroTitle,
  subtitle:
    "Playwright and Vitest shards split by time, not by count: the same speed on fewer machines.",
  description:
    "Argos splits your Playwright and Vitest shards by how long each test takes, so they finish together. Your tests run faster, on fewer CI machines to pay for. One option to add.",
  pathname: "/test-balancing",
});

export default function Page() {
  const stabilize = getPillar("stabilize");
  return (
    <>
      <PillarHero
        color="cyan"
        label="Test balancing"
        title={heroTitle}
        description={
          <>
            Argos splits your Playwright and Vitest shards by how long each test
            takes, so they finish together. In the example below, {SHARD_COUNT}{" "}
            machines are as fast as {MORE_SHARDS.ends.length}, and you
            don&apos;t pay for the other {MORE_SHARDS.ends.length - SHARD_COUNT}
            .
          </>
        }
      />

      <section className="border-b px-4">
        <Container noGutter className="border-x">
          <h2 className="sr-only">
            The same tests, split by count and split by time
          </h2>
          <ShardRace />
          <p className="border-t px-4 py-4 text-xs text-low sm:px-10">
            An example: {TEST_FILES.length} files of {TESTS_PER_FILE} tests on{" "}
            {SHARD_COUNT} machines that each take{" "}
            {formatDuration(SETUP_DURATION)} to install the project. Playwright
            gives every shard {TEST_COUNT / SHARD_COUNT} tests, and two of the
            slow checkout files land on the same one.
          </p>
        </Container>
      </section>

      <TrustedBy />

      <AddShards />

      <CiCost />

      <Setup />

      <section className="border-b px-4">
        <FeatureGrid>
          <FeatureGridFeature
            title="Every test runs, once"
            description={
              <>
                All the shards of a commit get the same durations and compute
                the same split: nothing is skipped, nothing runs twice. Run a
                failed job again, and it gets the same tests.
              </>
            }
            href="/docs/learn/test-balancing/balance-shards#how-argos-splits-the-tests"
            illustration={<OnePlan />}
          />
          <FeatureGridFeature
            title="It keeps up with your suite"
            description={
              <>
                Each file counts for its mean over the last 14 days, from the
                runs that passed on their first attempt. A new one counts as the
                median until Argos knows better.
              </>
            }
            href="/docs/learn/test-balancing/balance-shards#how-argos-splits-the-tests"
            illustration={<FileDurations />}
          />
          <FeatureGridFeature
            title="See the time it saves"
            description={
              <>
                Test insights compares each suite with the same run without
                balancing, and ranks your slowest files and tests. It&apos;s
                free, and says what balancing would save before you turn it on.
              </>
            }
            href="/docs/learn/test-balancing/test-insights"
            illustration={<TimeSaved />}
          />
          <FeatureGridFeature
            title="It never guesses"
            description={
              <>
                Without durations, your test runner splits the tests itself and
                the run goes on. A shard that can&apos;t reach Argos fails
                instead: its own split could skip tests while your CI passes.
              </>
            }
            href="/docs/learn/test-balancing/balance-shards#when-argos-cant-balance"
            illustration={<FallbackLogs />}
          />
        </FeatureGrid>
        <Container className="h-12 border-x" />
      </section>

      <Pricing />

      <AgentSection
        title="Ask your agent why CI got slower"
        description={
          <>
            The figures of Test insights are in the CLI, the MCP server and the
            REST API. An agent finds the file that holds a shard back, splits or
            speeds it up, then checks the next runs.
          </>
        }
        code={BALANCING_AGENT_COMMANDS}
        docsHref="/docs/learn/test-balancing/test-insights#read-test-insights-from-the-api-mcp-and-cli"
        cards={[
          {
            icon: SquareTerminalIcon,
            title: "CLI",
            description: (
              <>
                <Code>argos test-insights</Code> gives the time each suite takes
                and what balancing saves, with <Code>--json</Code> for scripts.
              </>
            ),
            href: "/docs/reference/argos-command-line-interface-cli#reading-test-insights",
          },
          {
            icon: PlugIcon,
            title: "MCP server",
            description: (
              <>
                Connect <Code>mcp.argos-ci.com</Code> and your assistant reads
                the same figures with <Code>getTestInsights</Code> and{" "}
                <Code>listTestCases</Code>.
              </>
            ),
            href: "/docs/agents/mcp-server",
          },
          {
            icon: CodeXmlIcon,
            title: "REST API",
            description:
              "Runs, durations and rankings, to put your CI time next to your own metrics.",
            href: "/docs/api-reference/reference/test-insights",
          },
        ]}
      />

      <FAQSection questions={TEST_BALANCING_QUESTIONS} />

      <section className="px-4">
        <Container
          noGutter
          className="relative grid grid-cols-1 border-x border-b max-md:divide-y md:grid-cols-3 md:divide-x"
        >
          <FeatureGridFeatureSmall
            title={stabilize.name}
            description="Flaky screenshots, failure traces and the history of every visual test."
            href={stabilize.href}
            icon={PILLAR_ICONS.stabilize}
            iconClassName={TEXT_COLORS[stabilize.color]}
          />
          <FeatureGridFeatureSmall
            title="Argos for Playwright"
            description="The same reporter uploads the screenshots and the traces of your Playwright tests, to review on the pull request."
            href="/integrations/playwright"
            icon={PlugIcon}
            iconClassName={TEXT_COLORS.green}
          />
          <FeatureGridFeatureSmall
            title="Pricing"
            description="One plan for visual testing, deployments and test balancing, with a limit you set on what you spend."
            href="/pricing"
            icon={TagIcon}
          />
        </Container>
        <Container className="h-12 border-x" />
      </section>
      <CallToActionSection description="Visual testing and test balancing, in the same reporter. Free to start, no credit card required." />
    </>
  );
}
