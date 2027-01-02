"use client";

import clsx from "clsx";
import { AlertTriangleIcon, CameraIcon, XIcon } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { DotIndicator } from "@/components/DotIndicator";
import { ProductShot } from "@/components/ProductShot";
import { SmallTitle } from "@/components/Typography";

/** One Playwright test run with `retries: 2`: three attempts, three screenshots. */
const ATTEMPTS = [
  { label: "Attempt 1", retry: 0 },
  { label: "Attempt 2", retry: 1 },
  { label: "Attempt 3", retry: 2 },
];

/** The screenshot sits above the attempts where its column is narrow. */
export function FailureScreenshotsLarge() {
  return (
    <Card
      shadow="high"
      className="@container w-120 max-w-full cursor-default overflow-hidden select-none"
    >
      <div className="flex items-center justify-between border-b-[0.5px] px-4 py-2.5">
        <SmallTitle className="text-sm">
          <DotIndicator variant="danger" />
          <span className="font-mono">product.spec.ts</span>
        </SmallTitle>
        <Badge className="gap-1 border-(--danger-7) text-xs text-(--danger-11)">
          <XIcon className="size-3" />
          Failed
        </Badge>
      </div>

      <div className="grid gap-3 p-3 @md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] @md:gap-4 @md:p-4">
        <div className="relative flex items-center justify-center overflow-hidden rounded-lg border-[0.5px] bg-(--neutral-2) py-2 @md:py-3">
          <ProductShot
            state="regression"
            mask
            className="h-20 w-auto rounded border-[0.5px] @md:h-28"
          />
          <div className="absolute inset-x-0 top-2 flex justify-center">
            <span className="flex items-center gap-1.5 rounded-md bg-(--danger-9) px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white shadow-sm">
              <AlertTriangleIcon className="size-3" />
              Something went wrong
            </span>
          </div>
          <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded border-[0.5px] bg-app px-2 py-0.5 text-xxxs font-medium text-low">
            <CameraIcon className="size-3" />
            Captured on failure
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="hidden rounded-md bg-(--danger-2) px-3 py-2 font-mono text-xxxs leading-relaxed text-(--danger-11) @md:block">
            {"Error: expect(getByText('$120'))"}
            <wbr />
            .toBeVisible()
          </div>
          <div className="flex flex-col gap-1.5">
            {ATTEMPTS.map((attempt, index) => (
              <div
                key={attempt.label}
                className={clsx(
                  "flex items-center gap-2 rounded-md border-[0.5px] px-2.5 py-1.5 text-xs",
                  index === 0
                    ? "border-(--danger-6) bg-(--danger-2)"
                    : "bg-(--neutral-2)",
                )}
              >
                <XIcon className="size-3 shrink-0 text-(--danger-11)" />
                <span className="font-medium">{attempt.label}</span>
                <span className="ml-auto font-mono text-xxxs text-low">
                  retry: {attempt.retry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden items-center justify-between border-t-[0.5px] px-4 py-2.5 text-xs text-(--neutral-11) @md:flex">
        <span>Build #214</span>
        <span className="text-low">Failed after 3 attempts</span>
      </div>
    </Card>
  );
}
