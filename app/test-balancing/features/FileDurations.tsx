import clsx from "clsx";

import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";

import { formatDuration, MEDIAN_DURATION, TEST_FILES } from "../suite";

/** Each of the last runs, as a share of the mean. Made up, once for all. */
const RUNS = [0.86, 0.94, 0.9, 1.02, 0.97, 1.08, 1.0, 1.1, 1.05, 1.08];

const FILES = ["checkout-card", "checkout-guest", "cart"].map((name) =>
  TEST_FILES.find((file) => file.name === name)!,
);

/** What Argos knows of each file: its last runs, and the mean it splits by. */
export function FileDurations() {
  return (
    <Card shadow="high" className="w-full max-w-sm overflow-hidden">
      <div className="grid grid-cols-[1fr_5rem_4rem] gap-3 border-b-[0.5px] px-4 py-2.5 text-xxs font-medium text-low">
        <span>File</span>
        <span>Last 14 days</span>
        <span className="text-right">Mean</span>
      </div>
      <div className="divide-y-[0.5px]">
        {FILES.map((file, index) => (
          <Row
            key={file.name}
            name={file.name}
            duration={file.duration}
            className={["", "animate-delay-100", "animate-delay-200"][index]}
          >
            <span className="flex h-6 items-end gap-0.5">
              {RUNS.map((_, run) => (
                <span
                  key={run}
                  className="flex-1 rounded-xs bg-(--primary-6) last:bg-(--primary-9)"
                  style={{
                    height: `${RUNS[(run + index * 3) % RUNS.length]! * 88}%`,
                  }}
                />
              ))}
            </span>
          </Row>
        ))}
        <Row
          name="wishlist"
          duration={MEDIAN_DURATION}
          className="animate-delay-300"
        >
          <Chip variant="primary" className="text-xxxs">
            New: median
          </Chip>
        </Row>
      </div>
    </Card>
  );
}

function Row(props: {
  name: string;
  duration: number;
  className?: string;
  children: React.ReactNode;
}) {
  const { name, duration, className, children } = props;
  return (
    <div
      className={clsx(
        "grid h-12 animate-slide-up-fade grid-cols-[1fr_5rem_4rem] items-center gap-3 px-4 text-xs animate-duration-500 fill-mode-both motion-reduce:animate-fade-in",
        className,
      )}
    >
      <span className="truncate font-mono text-xxs">{name}.spec.ts</span>
      {children}
      <span className="text-right font-medium tabular-nums">
        {formatDuration(duration)}
      </span>
    </div>
  );
}
