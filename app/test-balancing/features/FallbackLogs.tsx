import { CircleXIcon, TriangleAlertIcon } from "lucide-react";

import { Terminal } from "@/components/Terminal";

/**
 * What a shard prints when it can't balance, from
 * docs/learn/test-balancing/balance-shards#when-argos-cant-balance, cut short.
 */
export function FallbackLogs() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-fade-in">
        <Terminal title="No durations yet">
          <p className="flex gap-2 font-mono text-xxs leading-relaxed">
            <TriangleAlertIcon className="mt-0.5 size-3.5 shrink-0 text-(--amber-10)" />
            <span>
              Argos could not balance the shards, Playwright shards the tests
              itself
            </span>
          </p>
        </Terminal>
      </div>
      <div className="animate-slide-up-fade animate-delay-200 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in">
        <Terminal title="Argos can’t be reached">
          <p className="flex gap-2 font-mono text-xxs leading-relaxed">
            <CircleXIcon className="mt-0.5 size-3.5 shrink-0 text-(--danger-10)" />
            <span>
              Argos could not send the test durations. Run the job again, or
              turn balancing off.
            </span>
          </p>
        </Terminal>
      </div>
    </div>
  );
}
