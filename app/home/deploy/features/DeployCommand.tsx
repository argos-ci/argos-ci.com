"use client";

import clsx from "clsx";
import { useState } from "react";

import { storybook } from "@/app/assets/brands/library";
import { BrowserCard } from "@/components/BrowserCard";
import { Card } from "@/components/Card";
import { ProductShot } from "@/components/ProductShot";
import { ThemeImage } from "@/components/ThemeImage";

const URL = "storybook-gdhgxamjo-acme.argos-ci.live";

/** The stories of the shop, each a part of its product page. */
const STORIES = [
  {
    name: "Header",
    view: (
      <ProductShot state="fixed" crop="0 0 320 38" className="w-full border" />
    ),
  },
  {
    name: "Picture",
    view: (
      <ProductShot
        state="fixed"
        crop="20 54 164 164"
        className="w-full max-w-52 rounded-xl"
      />
    ),
  },
  {
    name: "Product page",
    view: (
      <ProductShot
        state="fixed"
        className="w-full max-w-75 rounded-lg border shadow-xs"
      />
    ),
  },
  {
    name: "Sizes",
    view: (
      <ProductShot
        state="fixed"
        crop="198 107 104 24"
        className="w-full max-w-72"
      />
    ),
  },
];
const PRODUCT_PAGE = 2;

/**
 * One command, and the Storybook it puts online: what the CLI prints is the
 * address the browser above it is on. The page loads once it is deployed, and
 * the reader opens its stories.
 */
export function DeployCommand() {
  const [current, setCurrent] = useState(PRODUCT_PAGE);
  return (
    <div className="relative flex w-full max-w-180 flex-col items-center sm:h-90">
      <BrowserCard
        url={URL}
        className="w-full animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-fade-in sm:h-82"
      >
        <div className="flex h-full animate-fade-in animate-delay-1000 animate-duration-500 fill-mode-both motion-reduce:animate-none max-sm:flex-col">
          <div className="shrink-0 border-b-[0.5px] bg-subtle p-2 sm:w-44 sm:border-r-[0.5px] sm:border-b-0 sm:p-4">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold max-sm:hidden">
              <ThemeImage src={storybook.logo} alt="" className="size-4" />
              Storybook
            </div>
            <ul className="flex justify-between gap-0.5 text-xs text-low sm:-mx-2 sm:flex-col">
              {STORIES.map((story, index) => (
                <li key={story.name}>
                  <button
                    type="button"
                    aria-pressed={index === current}
                    onClick={() => setCurrent(index)}
                    className={clsx(
                      "w-full cursor-pointer rounded-md px-2 py-1.5 text-left transition-colors",
                      index === current
                        ? "bg-(--teal-4) font-medium text-(--teal-11)"
                        : "hover:bg-(--neutral-4)",
                    )}
                  >
                    {story.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div
            key={current}
            className="flex min-h-76 min-w-0 flex-1 animate-slide-up-fade items-center justify-center p-4 pb-14 animate-duration-300 motion-reduce:animate-none sm:h-74 sm:min-h-0 sm:px-8 sm:pb-12"
          >
            {STORIES[current]!.view}
          </div>
        </div>
      </BrowserCard>
      <Card
        shadow="high"
        className="w-full max-w-108 animate-slide-up-fade px-5 py-3.5 font-mono text-xxs leading-relaxed animate-duration-500 fill-mode-both motion-reduce:animate-fade-in max-sm:-mt-10 sm:absolute sm:bottom-0 dark:border-(--neutral-7)"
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
