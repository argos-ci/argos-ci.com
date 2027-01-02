import clsx from "clsx";

import { storybook } from "@/app/assets/brands/library";
import { BrowserCard } from "@/components/BrowserCard";
import { Card } from "@/components/Card";
import { ProductShot } from "@/components/ProductShot";
import { ThemeImage } from "@/components/ThemeImage";

const URL = "storybook-gdhgxamjo-acme.argos-ci.live";

const STORIES = ["Cart", "Header", "Product page", "Size picker"];
const OPEN_STORY = "Product page";

/**
 * One command, and the Storybook it puts online: what the CLI prints is the
 * address the browser above it is on. The page loads once it is deployed.
 */
export function DeployCommand() {
  return (
    <div className="relative w-full max-w-152 pb-14 sm:px-5">
      <BrowserCard
        url={URL}
        className="animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-fade-in sm:ml-16"
      >
        <div className="flex animate-fade-in animate-delay-1000 animate-duration-500 fill-mode-both motion-reduce:animate-none">
          <div className="w-32 shrink-0 border-r-[0.5px] bg-subtle p-3 max-sm:hidden">
            <div className="mb-3 flex items-center gap-1.5 text-xxs font-semibold">
              <ThemeImage src={storybook.logo} alt="" className="size-3.5" />
              Storybook
            </div>
            <ul className="-mx-1.5 flex flex-col gap-0.5 text-xxs text-low">
              {STORIES.map((story) => (
                <li
                  key={story}
                  className={clsx(
                    "rounded px-1.5 py-1",
                    story === OPEN_STORY &&
                      "bg-(--teal-4) font-medium text-(--teal-11)",
                  )}
                >
                  {story}
                </li>
              ))}
            </ul>
          </div>
          <ProductShot state="fixed" className="min-w-0 flex-1" />
        </div>
      </BrowserCard>
      <Card
        shadow="high"
        className="absolute bottom-0 left-0 max-w-full animate-slide-up-fade px-4 py-3 font-mono text-xxs leading-relaxed animate-duration-500 fill-mode-both motion-reduce:animate-fade-in max-sm:right-0 sm:left-5 dark:border-(--neutral-7)"
      >
        <div className="truncate">
          <span className="text-low select-none">$ </span>
          argos deploy ./storybook-static
        </div>
        <div className="flex animate-fade-in gap-1.5 animate-delay-700 animate-duration-300 fill-mode-both motion-reduce:animate-none">
          <span className="text-(--success-11)">✔</span>
          <span className="min-w-0 truncate">
            <span className="max-sm:hidden">Deployed: </span>
            <span className="text-(--teal-11)">https://{URL}</span>
          </span>
        </div>
      </Card>
    </div>
  );
}
