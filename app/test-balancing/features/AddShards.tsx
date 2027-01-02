import clsx from "clsx";

import { Container } from "@/components/Container";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";

import {
  formatDuration,
  getMachineTime,
  SETUP_DURATION,
  SHARD_COUNT,
  type Split,
  splitByCount,
  splitByTime,
} from "../suite";
import { MINUTE, MINUTE_LINES, toLength } from "./timeline";

const OPTIONS: { split: Split; note: string; isArgos?: boolean }[] = [
  { split: splitByCount(SHARD_COUNT), note: "Split by count" },
  { split: splitByCount(SHARD_COUNT * 2), note: "Split by count" },
  { split: splitByTime(SHARD_COUNT), note: "Balanced", isArgos: true },
];

/**
 * The other way to a faster CI, twice the machines, against balancing the ones
 * you have. Each bar is a shard, on the scale of `ShardRace`.
 */
export function AddShards() {
  return (
    <section className="border-b px-4">
      <Container noGutter className="border-x">
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            <SectionTitle>Balance first, then add shards</SectionTitle>
            <SectionDescription className="max-w-2xl">
              Another shard is another machine that installs your project before
              its first test, and the slow files still end up together. On this
              suite, {SHARD_COUNT} balanced shards finish before{" "}
              {SHARD_COUNT * 2} unbalanced ones.
            </SectionDescription>
          </SectionHeaderTexts>
        </SectionHeader>
        <dl className={clsx(MINUTE, "divide-y border-t bg-subtle")}>
          {OPTIONS.map(({ split, note, isArgos }, index) => (
            <div
              key={index}
              className="grid grid-cols-[1fr_auto] items-center gap-y-3 max-md:py-5 md:h-30 md:grid-cols-[6.5rem_1fr_auto] xl:grid-cols-[calc(--spacing(45)-1px)_1fr_--spacing(45)]"
            >
              <dt className="pl-4 xl:pl-10">
                <span
                  className={clsx(
                    "block font-accent text-lg font-medium",
                    isArgos && "text-(--primary-11)",
                  )}
                >
                  {split.ends.length} shards
                </span>
                <span className="block text-xs text-low">{note}</span>
              </dt>
              <dd className="pr-4 text-right md:order-3 xl:px-6 xl:text-left">
                <span
                  className={clsx(
                    "block font-accent text-2xl font-medium tabular-nums",
                    isArgos && "text-(--primary-11)",
                  )}
                >
                  {formatDuration(split.duration)}
                </span>
                <span className="block text-xs text-low">
                  {formatDuration(getMachineTime(split))} of CI time
                </span>
              </dd>
              <dd
                aria-hidden
                className="flex h-16 flex-col justify-center gap-[3px] py-1 max-md:col-span-2 max-md:ml-4 md:order-2 md:h-full md:py-3"
                style={MINUTE_LINES}
              >
                {split.ends.map((end, shard) => (
                  <span
                    key={shard}
                    className="flex h-full max-h-4 gap-px overflow-hidden rounded-xs"
                    style={{ width: toLength(end) }}
                  >
                    <span
                      className="bg-(--neutral-6)"
                      style={{ width: toLength(SETUP_DURATION) }}
                    />
                    <span
                      className={clsx(
                        "flex-1",
                        isArgos ? "bg-(--primary-9)" : "bg-(--neutral-8)",
                      )}
                    />
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="border-t px-4 py-4 text-xs text-low sm:px-10">
          Each bar is a shard. It starts with the{" "}
          {formatDuration(SETUP_DURATION)} the machine takes to install the
          project.
        </p>
      </Container>
    </section>
  );
}
