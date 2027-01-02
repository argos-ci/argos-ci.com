import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import {
  LocalDollar,
  LocalPercentage,
  LocalString,
} from "@/components/IntlFormat";
import { Link } from "@/components/Link";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";
import {
  ARGOS_FREE_BALANCED_RUN_COUNT,
  ARGOS_HOBBY_TEST_MINUTE_COUNT,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_TEST_MINUTES_MIN_GAIN,
  ARGOS_THOUSAND_TEST_MINUTES_PRICE,
} from "@/lib/constants";

import { RUNS_IN_PRO, TEST_MINUTES_PER_RUN } from "../suite";

/** What a team pays, and when it pays nothing. */
export function Pricing() {
  return (
    <section className="border-b px-4">
      <Container noGutter className="border-x">
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            <SectionTitle>You pay only when your CI gets faster</SectionTitle>
            <SectionDescription className="max-w-2xl">
              Balanced runs use test minutes, and only for the suites Argos
              makes at least{" "}
              <LocalPercentage value={ARGOS_TEST_MINUTES_MIN_GAIN} /> faster.
              Below that, balancing is free. So are the first{" "}
              {ARGOS_FREE_BALANCED_RUN_COUNT} balanced runs of every suite.
            </SectionDescription>
          </SectionHeaderTexts>
          <Button variant="outline" asChild>
            <Link href="/pricing">See all plans</Link>
          </Button>
        </SectionHeader>
        <dl className="grid border-t max-md:divide-y md:grid-cols-3 md:divide-x">
          <Plan
            name="Hobby"
            value={<LocalString value={ARGOS_HOBBY_TEST_MINUTE_COUNT} />}
            unit="test minutes a month"
          >
            Free. Past them, your test runner splits the tests itself and your
            CI keeps passing.
          </Plan>
          <Plan
            name="Pro"
            value={<LocalString value={ARGOS_PRO_TEST_MINUTE_COUNT} />}
            unit="test minutes a month"
          >
            Then{" "}
            <strong className="font-semibold text-default">
              <LocalDollar value={ARGOS_THOUSAND_TEST_MINUTES_PRICE} cents />{" "}
              per 1,000
            </strong>
            , which count toward your spend limit like screenshots.
          </Plan>
          <Plan name="Enterprise" value="Yours" unit="set in your contract">
            The number of test minutes your suites need, with everything in Pro.
          </Plan>
        </dl>
        <p className="border-t px-4 py-6 text-sm font-[450] text-low sm:px-10">
          A test minute is one minute of a test running in CI, added up across
          shards and workers. The suite on this page uses {TEST_MINUTES_PER_RUN}{" "}
          a run, so Pro covers about {RUNS_IN_PRO} runs a month.{" "}
          <Link
            href="/docs/learn/billing-and-subscription/pricing-plans#what-counts-as-a-test-minute"
            className="text-(--primary-11)"
          >
            What counts as a test minute
          </Link>
        </p>
      </Container>
    </section>
  );
}

function Plan(props: {
  name: string;
  value: React.ReactNode;
  unit: string;
  children: React.ReactNode;
}) {
  const { name, value, unit, children } = props;
  return (
    <div className="flex flex-col gap-3 px-4 py-8 sm:px-10">
      <dt className="text-sm font-semibold">{name}</dt>
      <dd>
        <span className="block font-accent text-4xl font-medium tabular-nums">
          {value}
        </span>
        <span className="block text-sm text-low">{unit}</span>
      </dd>
      <dd className="text-sm font-[450] text-low">{children}</dd>
    </div>
  );
}
