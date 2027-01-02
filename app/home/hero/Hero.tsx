import clsx from "clsx";
import { ArrowUpRightIcon, PlayCircleIcon } from "lucide-react";
import Link from "next/link";

import { app } from "@/app/assets/product/library";
import { trackDemoClick } from "@/app/google-ads";
import { trackSignupClick } from "@/app/google-ads";
import { AgentCard } from "@/components/AgentCard";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CopyCommand } from "@/components/CopyCommand";
import { FullPageGrid } from "@/components/FullPageGrid";
import {
  HeroActions,
  Hero as HeroComponent,
  HeroDescription,
  HeroHeading,
} from "@/components/Hero";
import { ThemeImage } from "@/components/ThemeImage";
import { Viewfinder } from "@/components/Viewfinder";
import { getPaginatedChangelogs } from "@/lib/api/changelog";
import { defaultOgImage } from "@/lib/metadata";

import gradients from "./assets/gradients.svg";
import { HeroSignals } from "./HeroSignals";

/** Installs the Argos skills in Claude Code, Codex and the like. */
const SKILLS_COMMAND = "npx skills add https://argos-ci.com";

export function Hero() {
  return (
    <section className="px-4">
      <Container className="separator-b relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 -mt-15 w-450 -translate-x-1/2 bg-cover bg-top opacity-70"
          style={{
            backgroundImage: `url(${gradients.src})`,
          }}
        />
        <FullPageGrid radial height="h-150" />
        <HeroSignals />
        {/* Nine cells tall, for the screenshot to start on a line. */}
        <div className="relative flex w-full flex-col items-center gap-10 py-16 text-center md:h-135 md:justify-center md:py-0">
          <LastChangelog />
          <HeroComponent align="center">
            <HeroHeading>{defaultOgImage.ogTitle}</HeroHeading>
            <HeroDescription>
              Open-source visual regression testing for Playwright, Storybook
              and Vitest. Your team and your AI agents see every visual change,
              fix what broke, and merge with confidence.
            </HeroDescription>
            <HeroActions>
              <Button size="large" asChild>
                <Link
                  href="https://app.argos-ci.com/signup"
                  onClick={trackSignupClick}
                >
                  Start for free
                </Link>
              </Button>
              <Button size="large" variant="outline" asChild>
                <Link href="https://cal.com/gregberge" onClick={trackDemoClick}>
                  Get a demo
                </Link>
              </Button>
            </HeroActions>
            <div className="mt-1 flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-low">
              or hand it to your agent
              <CopyCommand command={SKILLS_COMMAND} />
            </div>
          </HeroComponent>
        </div>
        {/* Sixteen cells wide, one short of the guide on each side, which is
            the line the agent's card starts from. */}
        <div className="relative mx-auto max-w-240 pb-10 md:pb-15">
          <DemoBuild />
          {/* The other half of the screenshot: the agent that wrote the
              change reads the reviewer's comment and puts the price back. */}
          <AgentCard
            prompt="address the review on PR #4"
            commands={["argos comment list 11"]}
            className="relative mx-auto -mt-6 max-w-80 shadow-xl/10 md:absolute md:bottom-15 md:-left-4 md:w-75 xl:-left-15"
          >
            The price is back. In build 12,{" "}
            <strong>the larger picture is the only change left</strong>. It’s
            ready for your approval.
          </AgentCard>
        </div>
      </Container>
    </section>
  );
}

/**
 * A real build, the one the link opens: a pull request enlarges the product
 * picture, and the price goes missing with it. Argos has its viewfinder on the
 * screenshot, its corners on the lines of the grid, and a smaller one on what
 * the reviewer caught.
 */
function DemoBuild() {
  return (
    <a
      href="https://app.argos-ci.com/argos-ci/snkr-shop/builds/11"
      target="_blank"
      className="group relative block md:p-3"
    >
      <div className="relative overflow-hidden border border-(--primary-6) bg-(--primary-3) mask-[linear-gradient(black_84%,transparent)] p-1 transition duration-300 ease-in-out group-hover:-translate-y-1 max-md:rounded-lg md:rounded-t-3xl md:p-2.5">
        {/* A phone is too narrow for the whole page: it gets the half with the
            change and the comment. */}
        <div className="relative overflow-hidden rounded max-md:aspect-6/5 md:rounded-t-[0.875rem]">
          <div className="max-md:absolute max-md:top-[-21%] max-md:left-[-112%] max-md:w-[225%]">
            <ThemeImage
              src={app}
              alt="A build in Argos: the product picture of the pull request is larger than on main, the price is highlighted as missing, and a reviewer commented that the price is gone."
              className="w-full"
              // The largest thing on screen at first. A phone shows it larger
              // than itself (see above).
              fetchPriority="high"
              sizes="(min-width: 768px) 920px, 150vw"
            />
            {/* On the missing price and the comment about it. */}
            <Viewfinder className="top-[62.4%] left-[68.4%] h-[18%] w-[23.6%] animate-focus text-xs animate-delay-700 motion-reduce:animate-none md:text-sm" />
          </div>
        </div>
      </div>
      <Viewfinder
        corners={["top-left", "top-right"]}
        className="-inset-1.5 text-base md:-inset-px md:text-3xl"
      />
      <div
        className={clsx(
          "pointer-events-none absolute top-1/2 left-1/2 flex -translate-1/2 items-center gap-1 rounded-lg border bg-app px-3 py-1.5 font-accent text-sm font-medium text-(--primary-11) shadow-lg",
          "scale-90 opacity-0 transition duration-200 ease-in-out",
          "group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100",
        )}
      >
        <PlayCircleIcon className="size-4" />
        View demo build
      </div>
    </a>
  );
}

async function LastChangelog() {
  const result = await getPaginatedChangelogs({ page: 1 });
  const first = result.entries[0];
  if (!first) {
    return null;
  }
  return (
    <Link
      href="/changelog"
      className="group mx-auto flex items-center rounded-full border bg-app text-xs font-medium shadow-xs transition hover:bg-(--neutral-3) hover:shadow-sm md:text-sm"
    >
      <span className="px-3 py-1.5">{first.homeTitle ?? first.title}</span>
      <span className="inline-flex items-center gap-1 py-1.5 pr-3 text-low md:border-l md:px-3">
        <span className="hidden md:inline">Read more </span>
        <ArrowUpRightIcon className="size-4 transition group-hover:translate-x-px group-hover:-translate-y-px" />
      </span>
    </Link>
  );
}
