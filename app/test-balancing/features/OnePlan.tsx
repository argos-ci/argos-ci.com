import clsx from "clsx";
import { CheckIcon, GitCommitHorizontalIcon } from "lucide-react";

import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";

import { SHARD_COUNT, splitByTime, TEST_FILES, TESTS_PER_FILE } from "../suite";

const { files } = splitByTime(SHARD_COUNT);
const TEST_COUNT = TEST_FILES.length * TESTS_PER_FILE;

/**
 * Every test of the suite as a dot, in the shard Argos gave it: all of them
 * are there, once.
 */
export function OnePlan() {
  return (
    <div className="w-full max-w-sm">
      <Card shadow="high" className="overflow-hidden">
        <div className="flex items-center justify-between border-b-[0.5px] px-4 py-2.5 text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <GitCommitHorizontalIcon className="size-4 text-low" />
            <span className="font-mono">a1b2c3d</span>
          </span>
          <Chip variant="success" icon={CheckIcon} className="text-xxs">
            {TEST_COUNT} of {TEST_COUNT} tests, each once
          </Chip>
        </div>
        <div className="divide-y-[0.5px]">
          {Array.from({ length: SHARD_COUNT }, (_, shard) => {
            const testCount =
              files.filter((file) => file.shard === shard).length *
              TESTS_PER_FILE;
            return (
              <div
                key={shard}
                className={clsx(
                  "grid animate-slide-up-fade grid-cols-[3rem_1fr_auto] items-center gap-3 px-4 py-2.5 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in",
                  ["", "animate-delay-100", "animate-delay-200"][shard] ??
                    "animate-delay-300",
                )}
              >
                <span className="font-mono text-xxs text-low">
                  {shard + 1}/{SHARD_COUNT}
                </span>
                <span className="grid grid-cols-15 gap-1">
                  {Array.from({ length: testCount }, (_, test) => (
                    <span
                      key={test}
                      className="aspect-square rounded-full bg-(--primary-8)"
                    />
                  ))}
                </span>
                <span className="text-xxs text-low tabular-nums">
                  {testCount} tests
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
