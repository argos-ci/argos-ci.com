import { playwright } from "@/app/assets/brands/library";
import { Card } from "@/components/Card";
import { ThemeImage } from "@/components/ThemeImage";

import {
  formatDuration,
  SHARD_COUNT,
  splitByCount,
  splitByTime,
} from "../suite";

const BEFORE = splitByCount(SHARD_COUNT).duration;
const AFTER = splitByTime(SHARD_COUNT).duration;

/** The card at the top of Test insights, for the suite of the page. */
export function TimeSaved() {
  return (
    <Card
      shadow="high"
      className="flex w-full max-w-sm flex-col gap-5 p-5 text-sm"
    >
      <div>
        <div className="flex items-center gap-1.5 text-xs text-low">
          Time saved on
          <ThemeImage src={playwright.logo} alt="" className="size-4" />
          <span className="font-medium text-default">playwright</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-accent text-3xl font-semibold text-(--success-11) tabular-nums">
            {formatDuration(BEFORE - AFTER)}
          </span>
          <span className="font-medium">less per run</span>
        </div>
        <div className="text-xs text-low">
          Your CI waits {Math.round((1 - AFTER / BEFORE) * 100)}% less for this
          suite.
        </div>
      </div>
      <div className="flex flex-col gap-3 text-xs">
        <div>
          <div className="mb-1 flex justify-between font-medium">
            With balancing
            <span className="tabular-nums">{formatDuration(AFTER)}</span>
          </div>
          <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
            <span
              className="bg-(--primary-9)"
              style={{ width: `${(AFTER / BEFORE) * 100}%` }}
            />
            <span className="flex-1 bg-(--success-5)" />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between font-medium">
            <span>
              Without balancing{" "}
              <span className="font-normal text-low">(estimate)</span>
            </span>
            <span className="tabular-nums">{formatDuration(BEFORE)}</span>
          </div>
          <div className="h-2.5 rounded-full bg-(--neutral-5)" />
        </div>
      </div>
    </Card>
  );
}
