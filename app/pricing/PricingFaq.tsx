import { FAQAccordion, FAQQuestion } from "@/components/FAQAccordion";
import {
  LocalDollar,
  LocalPercentage,
  LocalString,
} from "@/components/IntlFormat";
import { Link } from "@/components/Link";
import {
  ARGOS_FREE_BALANCED_RUN_COUNT,
  ARGOS_HOBBY_SCREENSHOT_COUNT,
  ARGOS_HOBBY_TEST_MINUTE_COUNT,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_TEST_MINUTES_MIN_GAIN,
  ARGOS_THOUSAND_TEST_MINUTES_PRICE,
} from "@/lib/constants";

export const PRICING_QUESTIONS: FAQQuestion[] = [
  {
    name: "Which Argos plan is right for me?",
    answer: (
      <>
        The Hobby plan is free for an individual developer, with up to{" "}
        <LocalString value={ARGOS_HOBBY_SCREENSHOT_COUNT} /> screenshots a
        month. It works with any repository, including private repositories
        owned by an organization, and you can use it for commercial work. Choose
        Pro when several people need to review and approve builds as a team, or
        when you need more screenshots: Hobby uploads pause at the limit, while
        Pro bills extra screenshots.
      </>
    ),
    textAnswer: `The Hobby plan is free for an individual developer, with up to ${ARGOS_HOBBY_SCREENSHOT_COUNT.toLocaleString("en-US")} screenshots a month. It works with any repository, including private repositories owned by an organization, and you can use it for commercial work. Choose Pro when several people need to review and approve builds as a team, or when you need more screenshots: Hobby uploads pause at the limit, while Pro bills extra screenshots.`,
  },
  {
    name: "Can I use the Hobby plan for commercial work or private repositories?",
    answer: (
      <>
        Yes. The Hobby plan allows commercial use, and it works with private
        repositories, including repositories owned by a GitHub organization.
        What separates Hobby from Pro is the hard limit of{" "}
        <LocalString value={ARGOS_HOBBY_SCREENSHOT_COUNT} /> screenshots a month
        and team collaboration: a Hobby account belongs to one person, so builds
        can&apos;t be reviewed and approved by several team members.
      </>
    ),
    textAnswer: `Yes. The Hobby plan allows commercial use, and it works with private repositories, including repositories owned by a GitHub organization. What separates Hobby from Pro is the hard limit of ${ARGOS_HOBBY_SCREENSHOT_COUNT.toLocaleString("en-US")} screenshots a month and team collaboration: a Hobby account belongs to one person, so builds can't be reviewed and approved by several team members.`,
  },
  {
    name: "Does Argos only test screenshots?",
    answer: (
      <>
        No. Beyond images, Argos does snapshot testing for any file: Markdown,
        JSON, HTML, and more. Every capture, image or not, counts as one
        screenshot for billing, except an ARIA snapshot taken with its
        screenshot, which is free. An ARIA snapshot taken on its own still
        counts as one screenshot. Argos also stores standalone{" "}
        <Link href="/media-sharing">media uploads</Link> (screenshots and
        recordings shared by link, outside any build): an uploaded image counts
        as 1 screenshot, an uploaded video as 25.
      </>
    ),
    textAnswer:
      "No. Beyond images, Argos does snapshot testing for any file: Markdown, JSON, HTML, and more. Every capture, image or not, counts as one screenshot for billing, except an ARIA snapshot taken with its screenshot, which is free. An ARIA snapshot taken on its own still counts as one screenshot. Argos also stores standalone media uploads (screenshots and recordings shared by link, outside any build): an uploaded image counts as 1 screenshot, an uploaded video as 25.",
  },
  {
    name: "Can AI agents use Argos?",
    answer: (
      <>
        Yes. Argos is 100% agent-ready. Agents inspect builds, read
        machine-readable diffs, and submit reviews from the CLI and REST API, so
        they can see what changed and fix their own mistakes before you merge.
        With <Link href="/media-sharing">media sharing</Link>, they also attach
        screenshots and recordings to pull requests. There is no separate charge
        for agent usage.
      </>
    ),
    textAnswer:
      "Yes. Argos is 100% agent-ready. Agents inspect builds, read machine-readable diffs, and submit reviews from the CLI and REST API, so they can see what changed and fix their own mistakes before you merge. With media sharing, they also attach screenshots and recordings to pull requests. There is no separate charge for agent usage.",
  },
  {
    name: "Can Argos be used for mobile app testing?",
    answer: (
      <>
        Yes, Argos can be used for mobile app testing. As long as you can send
        screenshots to Argos, it can be used to test your app.
      </>
    ),
    textAnswer:
      "Yes, Argos can be used for mobile app testing. As long as you can send screenshots to Argos, it can be used to test your app.",
  },
  {
    name: "Are my screenshots private?",
    answer: (
      <>
        Screenshots for open-source projects are public, while those for private
        repositories are restricted to team members. With the Pro plan, you can
        choose to restrict access to public repository screenshots to your team
        only.
      </>
    ),
    textAnswer:
      "Screenshots for open-source projects are public, while those for private repositories are restricted to team members. With the Pro plan, you can choose to restrict access to public repository screenshots to your team only.",
  },
  {
    name: "How does Argos determine usage?",
    answer: (
      <>
        Usage is the number of screenshots your builds upload. A build counts
        once its upload completes, including when its tests failed or its
        comparison errored. A build that never finishes uploading counts
        nothing. Test balancing is counted apart, in test minutes.
      </>
    ),
    textAnswer:
      "Usage is the number of screenshots your builds upload. A build counts once its upload completes, including when its tests failed or its comparison errored. A build that never finishes uploading counts nothing. Test balancing is counted apart, in test minutes.",
  },
  {
    name: "What happens if I exceed the plan's screenshot limit?",
    answer: (
      <ul className="list-inside list-disc">
        <li>
          <strong>Regular plans:</strong> you will not be able to upload any
          additional screenshots until your billing period renews. Owners and
          billing members get an email at 90% of the limit, and again when
          uploads are refused.
        </li>
        <li>
          <strong>Usage-based plans:</strong> you will be charged for every
          additional screenshot.
        </li>
      </ul>
    ),
    textAnswer:
      "Regular plans: you will not be able to upload any additional screenshots until your billing period renews. Owners and billing members get an email at 90% of the limit, and again when uploads are refused. Usage-based plans: you will be charged for every additional screenshot.",
  },
  {
    name: "What is a test minute?",
    answer: (
      <>
        One minute of a test running in CI.{" "}
        <Link href="/docs/learn/test-balancing">Test balancing</Link> uses them:
        Argos splits your Playwright and Vitest shards by how long each test
        takes, so they finish together. Argos adds up the time your tests take,
        across shards and workers, so test minutes are not the runner minutes
        your CI provider bills. Retries count, skipped tests don&apos;t.
      </>
    ),
    textAnswer:
      "One minute of a test running in CI. Test balancing uses them: Argos splits your Playwright and Vitest shards by how long each test takes, so they finish together. Argos adds up the time your tests take, across shards and workers, so test minutes are not the runner minutes your CI provider bills. Retries count, skipped tests don't.",
  },
  {
    name: "When do I pay for test balancing?",
    answer: (
      <>
        Only for balanced runs of suites Argos makes at least{" "}
        <LocalPercentage value={ARGOS_TEST_MINUTES_MIN_GAIN} /> faster. The
        first {ARGOS_FREE_BALANCED_RUN_COUNT} balanced runs of a suite are free.
        Hobby includes <LocalString value={ARGOS_HOBBY_TEST_MINUTE_COUNT} />{" "}
        test minutes a month: past them, your test runner splits the tests
        itself, and your CI keeps passing. Pro includes{" "}
        <LocalString value={ARGOS_PRO_TEST_MINUTE_COUNT} />, then bills{" "}
        <LocalDollar value={ARGOS_THOUSAND_TEST_MINUTES_PRICE} cents /> per
        1,000. Test reports, flaky tests and the rankings of your slowest tests
        are free on every plan.
      </>
    ),
    textAnswer: `Only for balanced runs of suites Argos makes at least ${ARGOS_TEST_MINUTES_MIN_GAIN * 100}% faster. The first ${ARGOS_FREE_BALANCED_RUN_COUNT} balanced runs of a suite are free. Hobby includes ${ARGOS_HOBBY_TEST_MINUTE_COUNT.toLocaleString("en-US")} test minutes a month: past them, your test runner splits the tests itself, and your CI keeps passing. Pro includes ${ARGOS_PRO_TEST_MINUTE_COUNT.toLocaleString("en-US")}, then bills $${ARGOS_THOUSAND_TEST_MINUTES_PRICE.toFixed(2)} per 1,000. Test reports, flaky tests and the rankings of your slowest tests are free on every plan.`,
  },
  {
    name: "Should I balance my tests or add shards?",
    answer: (
      <>
        Balance the shards you have first. Adding a shard also makes CI faster,
        but it adds a machine to every run: one more that installs your project
        before its first test. The tests are still split by count, so one slow
        shard can still hold the others back. Once your shards finish together,
        add one if the run is still too long.
      </>
    ),
    textAnswer:
      "Balance the shards you have first. Adding a shard also makes CI faster, but it adds a machine to every run: one more that installs your project before its first test. The tests are still split by count, so one slow shard can still hold the others back. Once your shards finish together, add one if the run is still too long.",
  },
  {
    name: "How can I get support or provide feedback and feature requests?",
    answer: (
      <>
        For all plans, you can reach out to our customer support and provide
        feedback or request new features through our{" "}
        <Link href="https://argos-ci.com/discord" className="text-primary-300">
          Argos Discord channel
        </Link>
        . Additionally, you can submit feature requests and feedback by{" "}
        <Link
          href="https://github.com/argos-ci/argos/issues"
          className="text-primary-300"
        >
          creating a GitHub issue
        </Link>
        .
      </>
    ),
    textAnswer: `For all plans, you can reach out to our customer support and provide feedback or request new features through our <a href="https://argos-ci.com/discord">Argos Discord channel</a>. Additionally, you can submit feature requests and feedback by <a href="https://github.com/argos-ci/argos/issues">creating a GitHub issue</a>.`,
  },
];

export function FAQ() {
  return <FAQAccordion questions={PRICING_QUESTIONS} />;
}
