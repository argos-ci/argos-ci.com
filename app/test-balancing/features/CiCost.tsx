"use client";

import clsx from "clsx";
import { useState } from "react";

import { CellTab } from "@/components/CellTab";
import { Container } from "@/components/Container";
import { Grid } from "@/components/Grid";
import {
  LocalDollar,
  LocalPercentage,
  LocalString,
} from "@/components/IntlFormat";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";
import { useHasEntered } from "@/components/useHasEntered";
import { CI_PROVIDERS, describeCiPrice } from "@/lib/ci-pricing";
import { ARGOS_PRO_FLAT_PRICE } from "@/lib/constants";

import {
  DEFAULT_RUN_COUNT,
  getCiCosts,
  PRO_BREAK_EVEN,
  RUN_COUNTS,
} from "../cost";
import { MORE_SHARDS, SHARD_COUNT } from "../suite";

/** Working days in a month, to say a volume the way a team knows it. */
const WORKDAYS = 22;

const MORE = MORE_SHARDS.ends.length;

/**
 * The same speed on every CI provider, bought with machines or with Argos, on
 * one scale. The test minutes Argos bills are part of its bar.
 */
export function CiCost() {
  const [runCount, setRunCount] = useState(DEFAULT_RUN_COUNT);
  // The bars grow once, when the reader gets to them.
  const { ref, hasEntered } = useHasEntered();
  const costs = getCiCosts(runCount);
  const max = Math.max(...costs.map((cost) => cost.moreShards));
  return (
    <section id="ci-cost" className="scroll-mt-24 border-b px-4">
      <Container noGutter className="border-x">
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            <SectionTitle>
              Pay for {SHARD_COUNT} machines, not {MORE}
            </SectionTitle>
            <SectionDescription className="max-w-2xl">
              Your CI provider bills every minute of every machine, and each one
              installs the project before its first test. Here is a month of
              this suite, as fast in both cases, on machines with 4 vCPU.
            </SectionDescription>
          </SectionHeaderTexts>
        </SectionHeader>
        <div
          role="group"
          aria-label="CI runs per month"
          className="grid grid-cols-3 divide-x border-t"
        >
          {RUN_COUNTS.map((count) => (
            <CellTab
              key={count}
              isCurrent={count === runCount}
              onClick={() => setRunCount(count)}
              className="px-3 py-4 sm:px-6 sm:py-5"
            >
              <span className="text-[0.8125rem] font-semibold sm:text-base">
                <LocalString value={count} /> runs
                <span className="max-sm:hidden"> a month</span>
              </span>
              <span className="text-xs text-low sm:text-sm">
                About {Math.round(count / WORKDAYS / 5) * 5} a workday
              </span>
            </CellTab>
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t px-4 py-4 text-xs text-low sm:px-10">
          <Legend className="bg-(--neutral-7)">
            {MORE} machines, split by count
          </Legend>
          <Legend className="bg-(--primary-9)">
            {SHARD_COUNT} machines, balanced by Argos
          </Legend>
          <Legend className={TEST_MINUTES_FILL}>
            Argos test minutes past the included ones
          </Legend>
        </ul>
        <div ref={ref} className="relative border-t bg-subtle">
          <Grid
            x={-1}
            y={-1}
            className="absolute inset-0 mask-[linear-gradient(90deg,transparent,black_40%,transparent)] text-(--neutral-4) max-md:hidden"
          />
          <dl className="relative divide-y">
            {costs.map((cost) => {
              const withArgos = cost.balanced + cost.testMinutes;
              return (
                <div
                  key={cost.provider.name}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-5 md:h-30 md:grid-cols-[calc(--spacing(45)-1px)_1fr_--spacing(45)] md:gap-0 md:p-0"
                >
                  <dt className="md:pl-6 xl:pl-10">
                    <span className="block font-accent text-lg font-medium">
                      {cost.provider.name}
                    </span>
                    <span className="block text-xs text-low">
                      ${cost.provider.minutePrice} a minute
                    </span>
                  </dt>
                  <dd className="text-right md:order-3 md:px-6 md:text-left">
                    <span className="block font-accent text-2xl font-medium text-(--success-11) tabular-nums">
                      <LocalDollar value={cost.saving} />
                    </span>
                    <span className="block text-xs text-low">
                      saved a month,{" "}
                      <LocalPercentage
                        value={Math.round(cost.savingShare * 100) / 100}
                      />
                    </span>
                  </dd>
                  <dd className="flex flex-col gap-1 max-md:col-span-2 md:order-2">
                    <Bar
                      label={`${MORE} machines, split by count`}
                      price={cost.moreShards}
                      share={cost.moreShards / max}
                      hasEntered={hasEntered}
                    >
                      <span className="flex-1 bg-(--neutral-7)" />
                    </Bar>
                    <Bar
                      label={`${SHARD_COUNT} machines and Argos`}
                      price={withArgos}
                      share={withArgos / max}
                      hasEntered={hasEntered}
                      isArgos
                    >
                      <span className="flex-1 bg-linear-to-r from-(--primary-11) to-(--primary-9)" />
                      <span
                        className={TEST_MINUTES_FILL}
                        style={{
                          width: `${(cost.testMinutes / withArgos) * 100}%`,
                        }}
                      />
                    </Bar>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="grid border-t text-sm font-[450] text-low max-md:divide-y md:grid-cols-2 md:divide-x">
          <p className="px-4 py-6 sm:px-10">
            <strong className="font-semibold text-default">
              What isn&apos;t in these bars:
            </strong>{" "}
            the Pro plan, <LocalDollar value={ARGOS_PRO_FLAT_PRICE} /> a month
            with visual testing and deployments. On {PRO_BREAK_EVEN.provider},
            the saving alone pays for it from about{" "}
            <LocalString value={PRO_BREAK_EVEN.runCount} /> runs a month.
          </p>
          <p className="px-4 py-6 sm:px-10">
            <strong className="font-semibold text-default">
              Already on {SHARD_COUNT} machines?
            </strong>{" "}
            Keep them: your tests finish sooner, and your CI bill stays the
            same. The cheaper your machines and the faster they install, the
            more you gain in time rather than in money.
          </p>
        </div>
        <p className="border-t px-4 py-5 text-xs text-low sm:px-10">
          Published prices of Linux x64 machines with 4 vCPU, before the minutes
          your plan includes:{" "}
          {CI_PROVIDERS.map((provider, index) => (
            <span key={provider.name}>
              {index > 0 ? ", " : null}
              <a
                href={provider.source}
                className="underline underline-offset-2"
              >
                {provider.name}
              </a>{" "}
              ({describeCiPrice(provider)})
            </span>
          ))}
          . GitHub Actions rounds each job up to the minute, the others are
          counted by the second.
        </p>
      </Container>
    </section>
  );
}

const TEST_MINUTES_FILL =
  "bg-[repeating-linear-gradient(135deg,var(--primary-8)_0_2px,var(--primary-5)_2px_5px)]";

function Legend(props: { className: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span aria-hidden className={clsx("h-2.5 w-4", props.className)} />
      {props.children}
    </li>
  );
}

function Bar(props: {
  label: string;
  price: number;
  /** Of the longest bar, from 0 to 1. */
  share: number;
  hasEntered: boolean;
  isArgos?: boolean;
  children: React.ReactNode;
}) {
  const { label, price, share, hasEntered, isArgos = false, children } = props;
  return (
    // The longest bar leaves room for its price.
    <div className="flex h-7 items-center gap-2.5 pr-16">
      <span
        aria-hidden
        className={clsx(
          "flex h-full origin-left transition-[width,scale] duration-700 ease-outer motion-reduce:transition-none",
          !hasEntered && "scale-x-0 motion-reduce:scale-x-100",
        )}
        style={{ width: `${share * 100}%` }}
      >
        {children}
      </span>
      <span
        className={clsx(
          "-mr-16 w-13 shrink-0 text-sm font-medium tabular-nums",
          isArgos ? "text-(--primary-11)" : "text-low",
        )}
      >
        <span className="sr-only">{label}: </span>
        <LocalDollar value={price} />
      </span>
    </div>
  );
}
