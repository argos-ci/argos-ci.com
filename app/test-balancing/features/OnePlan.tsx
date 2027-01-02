import { CheckIcon, GitCommitHorizontalIcon } from "lucide-react";

import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";

import { SHARD_COUNT, SPLITS, TEST_COUNT, TESTS_PER_FILE } from "../suite";

/**
 * Every test of the suite as a dot, in the shard Argos gave it: all of them
 * are there, once.
 */
export function OnePlan() {
  return (
    <Card shadow="high" className="w-full max-w-sm overflow-hidden">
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
            SPLITS.time.files.filter((file) => file.shard === shard).length *
            TESTS_PER_FILE;
          return (
            <div
              key={shard}
              style={{ animationDelay: `${shard * 100}ms` }}
              className="grid animate-slide-up-fade grid-cols-[3rem_1fr_auto] items-center gap-3 px-4 py-2.5 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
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
  );
}
