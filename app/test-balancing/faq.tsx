import { Code } from "@/components/Code";
import { FAQQuestion } from "@/components/FAQAccordion";
import {
  LocalDollar,
  LocalPercentage,
  LocalString,
} from "@/components/IntlFormat";
import { Link } from "@/components/Link";
import {
  ARGOS_FREE_BALANCED_RUN_COUNT,
  ARGOS_HOBBY_TEST_MINUTE_COUNT,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_TEST_MINUTES_MIN_GAIN,
  ARGOS_THOUSAND_TEST_MINUTES_PRICE,
} from "@/lib/constants";

import { MIN_PLAYWRIGHT, MIN_VITEST } from "./configs";
import { MORE_SHARDS, SAVED_MACHINE_TIME, SHARD_COUNT } from "./suite";

/** On the example suite, to the percent. */
const SAVED_SHARE = Math.round(SAVED_MACHINE_TIME * 100) / 100;

export const TEST_BALANCING_QUESTIONS: FAQQuestion[] = [
  {
    name: "What is test balancing?",
    answer: (
      <p>
        Test balancing splits a test suite between CI machines by how long each
        test takes, so they all finish at about the same time. Argos does it for
        Playwright and Vitest shards: its reporter measures your tests in CI,
        and each shard gets the tests that make every shard take as long. See{" "}
        <Link href="/docs/learn/test-balancing">
          Test balancing &amp; insights
        </Link>
        .
      </p>
    ),
    textAnswer:
      'Test balancing splits a test suite between CI machines by how long each test takes, so they all finish at about the same time. Argos does it for Playwright and Vitest shards: its reporter measures your tests in CI, and each shard gets the tests that make every shard take as long. See <a href="/docs/learn/test-balancing">Test balancing & insights</a>.',
  },
  {
    name: "Doesn't --shard already do that?",
    answer: (
      <p>
        No. Playwright gives each shard the same number of tests, and Vitest the
        same number of files, however long they take. The shard that gets the
        slow ones finishes last, and your CI waits for it. You keep{" "}
        <Code>--shard</Code> with Argos: it only changes which tests each shard
        gets.
      </p>
    ),
    textAnswer:
      "No. Playwright gives each shard the same number of tests, and Vitest the same number of files, however long they take. The shard that gets the slow ones finishes last, and your CI waits for it. You keep --shard with Argos: it only changes which tests each shard gets.",
  },
  {
    name: "Will it lower my CI bill?",
    answer: (
      <p>
        Yes, by running fewer machines. Balancing the shards you have makes CI
        finish sooner for the same CI bill: your tests take as long in total,
        and that is what your CI provider counts. The saving comes from the
        machines you no longer need to go fast, each of which installs your
        project before its first test. On the example of this page,{" "}
        {SHARD_COUNT} balanced shards are as fast as {MORE_SHARDS.ends.length}{" "}
        split by count, for <LocalPercentage value={SAVED_SHARE} /> less CI
        time. The <Link href="#ci-cost">cost per CI provider</Link> includes the
        test minutes Argos bills.
      </p>
    ),
    textAnswer: `Yes, by running fewer machines. Balancing the shards you have makes CI finish sooner for the same CI bill: your tests take as long in total, and that is what your CI provider counts. The saving comes from the machines you no longer need to go fast, each of which installs your project before its first test. On the example of this page, ${SHARD_COUNT} balanced shards are as fast as ${MORE_SHARDS.ends.length} split by count, for ${SAVED_SHARE * 100}% less CI time. The <a href="/test-balancing#ci-cost">cost per CI provider</a> includes the test minutes Argos bills.`,
  },
  {
    name: "I already use faster runners. Is it still useful?",
    answer: (
      <p>
        Yes. Faster machines, such as those of Blacksmith or Depot, shorten
        every test. They don&apos;t change which machine gets the slow ones, so
        the others still wait for it. Argos works on any CI and any runner, and
        the two add up.
      </p>
    ),
    textAnswer:
      "Yes. Faster machines, such as those of Blacksmith or Depot, shorten every test. They don't change which machine gets the slow ones, so the others still wait for it. Argos works on any CI and any runner, and the two add up.",
  },
  {
    name: "Which test frameworks does it support?",
    answer: (
      <p>
        Playwright {MIN_PLAYWRIGHT} or later, Vitest {MIN_VITEST} or later, and
        stories run with the Storybook Vitest addon. Other test runners, such as
        Cypress or Jest, aren&apos;t supported. It works on any CI: where Argos
        doesn&apos;t detect yours, set <Code>ARGOS_PARALLEL_NONCE</Code> to a
        value the shards share, such as the pipeline ID. See the{" "}
        <Link href="/docs/learn/test-balancing/balance-shards#requirements">
          requirements
        </Link>
        .
      </p>
    ),
    textAnswer: `Playwright ${MIN_PLAYWRIGHT} or later, Vitest ${MIN_VITEST} or later, and stories run with the Storybook Vitest addon. Other test runners, such as Cypress or Jest, aren't supported. It works on any CI: where Argos doesn't detect yours, set ARGOS_PARALLEL_NONCE to a value the shards share, such as the pipeline ID. See the <a href="/docs/learn/test-balancing/balance-shards#requirements">requirements</a>.`,
  },
  {
    name: "Do I need visual tests to use it?",
    answer: (
      <p>
        No. It balances the tests you already run, with or without screenshots,
        unit tests included. With Vitest, a suite without screenshots can leave
        out <Code>uploadToArgos</Code>: the plugin sends how long its tests
        take, and no build. With Playwright, keep it on in CI.
      </p>
    ),
    textAnswer:
      "No. It balances the tests you already run, with or without screenshots, unit tests included. With Vitest, a suite without screenshots can leave out uploadToArgos: the plugin sends how long its tests take, and no build. With Playwright, keep it on in CI.",
  },
  {
    name: "Can a test be skipped, or run twice?",
    answer: (
      <p>
        No. All the shards of a commit get the same durations and compute the
        same split, so every test runs once. A job you run again on the same
        commit gets the same tests as the first time. And a shard that
        can&apos;t reach Argos fails rather than splitting the tests its own
        way, which could skip some while your CI passes.
      </p>
    ),
    textAnswer:
      "No. All the shards of a commit get the same durations and compute the same split, so every test runs once. A job you run again on the same commit gets the same tests as the first time. And a shard that can't reach Argos fails rather than splitting the tests its own way, which could skip some while your CI passes.",
  },
  {
    name: "What can go wrong when I turn it on?",
    answer: (
      <p>
        Tests that depend on each other. Balancing moves files to other shards,
        and Playwright starts them in another order, so a test that relies on
        what another one leaves behind can fail or change a screenshot. Check
        your first balanced builds, and make each test create the data it needs.
        See{" "}
        <Link href="/docs/learn/test-balancing/balance-shards#tests-that-depend-on-each-other">
          Tests that depend on each other
        </Link>
        .
      </p>
    ),
    textAnswer:
      'Tests that depend on each other. Balancing moves files to other shards, and Playwright starts them in another order, so a test that relies on what another one leaves behind can fail or change a screenshot. Check your first balanced builds, and make each test create the data it needs. See <a href="/docs/learn/test-balancing/balance-shards#tests-that-depend-on-each-other">Tests that depend on each other</a>.',
  },
  {
    name: "What does Argos receive from my tests?",
    answer: (
      <p>
        A test report at the end of each CI run: the title, file, status and
        duration of every test, and the error message and stack trace of failed
        ones. No test code, no console output. See{" "}
        <Link href="/docs/learn/test-balancing/test-reports#what-a-report-contains">
          What a report contains
        </Link>
        .
      </p>
    ),
    textAnswer:
      'A test report at the end of each CI run: the title, file, status and duration of every test, and the error message and stack trace of failed ones. No test code, no console output. See <a href="/docs/learn/test-balancing/test-reports#what-a-report-contains">What a report contains</a>.',
  },
  {
    name: "How much does it cost?",
    answer: (
      <p>
        Nothing until it pays off. Test minutes count only for suites Argos
        makes at least <LocalPercentage value={ARGOS_TEST_MINUTES_MIN_GAIN} />{" "}
        faster, and the first {ARGOS_FREE_BALANCED_RUN_COUNT} balanced runs of a
        suite are free. Hobby includes{" "}
        <LocalString value={ARGOS_HOBBY_TEST_MINUTE_COUNT} /> a month for free.{" "}
        <Link href="/pricing">Pro</Link> includes{" "}
        <LocalString value={ARGOS_PRO_TEST_MINUTE_COUNT} />, then bills{" "}
        <LocalDollar value={ARGOS_THOUSAND_TEST_MINUTES_PRICE} cents /> per
        1,000. Test insights is free on every plan, and tells you what balancing
        would save before you turn it on.
      </p>
    ),
    textAnswer: `Nothing until it pays off. Test minutes count only for suites Argos makes at least ${ARGOS_TEST_MINUTES_MIN_GAIN * 100}% faster, and the first ${ARGOS_FREE_BALANCED_RUN_COUNT} balanced runs of a suite are free. Hobby includes ${ARGOS_HOBBY_TEST_MINUTE_COUNT.toLocaleString("en-US")} a month for free. <a href="/pricing">Pro</a> includes ${ARGOS_PRO_TEST_MINUTE_COUNT.toLocaleString("en-US")}, then bills $${ARGOS_THOUSAND_TEST_MINUTES_PRICE.toFixed(2)} per 1,000. Test insights is free on every plan, and tells you what balancing would save before you turn it on.`,
  },
];
