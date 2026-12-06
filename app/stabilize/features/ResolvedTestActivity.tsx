"use client";

import {
  ChevronDownIcon,
  CircleCheckIcon,
  TriangleAlertIcon,
} from "lucide-react";

import { ninaAvatar } from "@/app/assets/people/library";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { ThemeImage } from "@/components/ThemeImage";

/**
 * A resolved test caught flaking again. The badge by its title turns to
 * Regressed, and the Activity feed reads the whole story, from the pull request
 * that resolved it to the build that caught it, with the rates it compared.
 */
export function ResolvedTestActivity() {
  return (
    <Card
      shadow="high"
      className="w-full max-w-md animate-slide-up-fade overflow-hidden animate-duration-500 fill-mode-both motion-reduce:animate-fade-in"
    >
      <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-xs font-medium">cart total</span>
          <Chip variant="danger" icon={TriangleAlertIcon} className="text-xxs">
            Regressed
          </Chip>
        </div>
        <div className="flex shrink-0 items-center rounded-md border-[0.5px] text-xxs font-medium">
          <span className="flex items-center gap-1 px-2 py-0.5">
            <CircleCheckIcon className="size-3" />
            Resolve again
          </span>
          <span className="border-l-[0.5px] px-1 py-0.5">
            <ChevronDownIcon className="size-3" />
          </span>
        </div>
      </div>
      <div className="space-y-3 p-3">
        <div className="flex gap-2.5">
          <ThemeImage
            src={ninaAvatar}
            alt=""
            className="size-6 shrink-0 rounded-full border object-cover"
          />
          <div className="min-w-0 flex-1 text-xs">
            <span className="font-medium">Nina</span>{" "}
            <span className="text-low">resolved with</span>{" "}
            <span className="text-(--primary-11)">pull request #2931</span>
            <div className="text-xxs text-low">5 days ago</div>
          </div>
        </div>
        <div className="flex gap-2.5">
          <div className="flex size-6 shrink-0 items-center justify-center rounded-full border border-(--danger-7) bg-(--danger-2) text-(--danger-11)">
            <TriangleAlertIcon className="size-3" />
          </div>
          <div className="min-w-0 flex-1 text-xs">
            <span className="font-medium">Regressed in</span>{" "}
            <span className="text-(--primary-11)">build #128</span>
            <span className="text-low">
              : changed in 4 of 11 builds since the fix (36%, 30% before)
            </span>
            <div className="text-xxs text-low">2 hours ago</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
