import { InboxIcon, MapIcon, MessageCircleIcon } from "lucide-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { CallToActionSection } from "@/components/CallToActionSection";
import { Container } from "@/components/Container";
import { FullPageGrid } from "@/components/FullPageGrid";
import { Hero, HeroDescription, HeroHeading } from "@/components/Hero";
import { getMetadata } from "@/lib/metadata";
import { getRoadmap } from "@/lib/roadmap";
import {
  FEEDBACK_SECTION_ID,
  ROADMAP_STATUS_LABELS,
  ROADMAP_STATUSES,
  type RoadmapStatus,
  UPDATES_SECTION_ID,
} from "@/lib/roadmap-shared";

import { FeedbackForm } from "./FeedbackForm";
import { StatusIcon } from "./item";
import { RoadmapBoard } from "./RoadmapBoard";
import { RoadmapProvider, StatusCounter } from "./RoadmapProvider";
import { UpNext } from "./UpNext";

/**
 * Planned and in-progress projects come from Linear: refresh hourly (Linear's
 * answers are cached for less, see `lib/linear.ts`). Changelog entries going
 * live on their date show up the same way.
 */
export const revalidate = 3600;

/** The hero heading, also the headline of the page's social image. */
const HERO_TITLE = "Shipping in the open";

export const metadata: Metadata = getMetadata({
  title: "Roadmap",
  ogTitle: `${HERO_TITLE}: the Argos roadmap`,
  subtitle:
    "What we're building next, everything we've shipped, and where to tell us what's missing.",
  description:
    "The Argos roadmap: the visual testing features we're planning and building, every update we've shipped, and a form to request what your team needs.",
  pathname: "/roadmap",
});

export default async function Page() {
  const roadmap = await getRoadmap();
  const items = [...roadmap.upcoming, ...roadmap.shipped];
  const counts = Object.fromEntries(
    ROADMAP_STATUSES.map((status) => [
      status,
      items.filter((item) => item.status === status).length,
    ]),
  ) as Record<RoadmapStatus, number>;

  return (
    <RoadmapProvider>
      <section className="overflow-hidden border-b px-4">
        {/* 8 rows of the 60px grid, so the border below sits on a line. */}
        <Container className="relative flex flex-col justify-center py-16 md:h-120 md:py-0">
          <FullPageGrid height="h-200 md:h-120" />
          <Hero align="center" className="relative">
            <div className="flex items-center gap-2 rounded-full border bg-app px-3 py-1.5 text-xs font-medium">
              <MapIcon aria-hidden className="size-3.5 text-(--primary-11)" />
              Roadmap
            </div>
            <HeroHeading>{HERO_TITLE}</HeroHeading>
            <HeroDescription>
              See what we&apos;re building next, browse every update we&apos;ve
              shipped, and tell us what should come first. Dates are our best
              estimate and can move.
            </HeroDescription>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {ROADMAP_STATUSES.map((status) => {
                const count = counts[status];
                return count > 0 ? (
                  <StatusCounter key={status} status={status}>
                    <StatusIcon status={status} className="size-4" />
                    <span className="tabular-nums">{count}</span>
                    <span className="font-normal text-low">
                      {ROADMAP_STATUS_LABELS[status].toLowerCase()}
                    </span>
                  </StatusCounter>
                ) : null;
              })}
            </div>
          </Hero>
        </Container>
      </section>

      {roadmap.upcoming.length > 0 ? (
        <section className="border-b px-4">
          <Container noGutter className="border-x">
            <UpNext items={roadmap.upcoming} />
          </Container>
        </section>
      ) : null}

      <section id={UPDATES_SECTION_ID} className="scroll-mt-16 border-b px-4">
        <Container className="border-x py-10 md:py-14">
          <RoadmapBoard items={items} counts={counts} />
        </Container>
      </section>

      <section id={FEEDBACK_SECTION_ID} className="scroll-mt-16 px-4">
        <Container
          noGutter
          className="grid gap-10 border-x container-gutter py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16 md:py-20"
        >
          <div className="flex flex-col gap-5 md:sticky md:top-24 md:self-start">
            <div className="border-l-2 border-(--primary-9) pl-3 text-sm font-medium text-(--primary-11)">
              Feedback and requests
            </div>
            <h2 className="font-accent text-3xl font-medium text-balance md:text-4xl">
              <span className="text-low">Help us decide</span> what we build
              next.
            </h2>
            <p className="text-base leading-relaxed text-low">
              Tell us what&apos;s blocking your team, a workflow Argos should
              cover, or which project above matters most to you.
            </p>
            <ul className="mt-2 flex flex-col gap-3 text-sm">
              <li className="flex gap-3">
                <InboxIcon
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-(--primary-11)"
                />
                <span className="text-low">
                  <strong className="font-medium text-default">
                    Straight to our planning.
                  </strong>{" "}
                  Requests land in the Linear workspace we plan in, attached to
                  the project they&apos;re about.
                </span>
              </li>
              <li className="flex gap-3">
                <MessageCircleIcon
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-(--primary-11)"
                />
                <span className="text-low">
                  <strong className="font-medium text-default">
                    Prefer a conversation?
                  </strong>{" "}
                  Join us on{" "}
                  <NextLink
                    href="/discord"
                    className="underline hover:text-default"
                  >
                    Discord
                  </NextLink>{" "}
                  or email{" "}
                  <a
                    href="mailto:contact@argos-ci.com"
                    className="underline hover:text-default"
                  >
                    contact@argos-ci.com
                  </a>
                  .
                </span>
              </li>
            </ul>
          </div>
          <FeedbackForm items={roadmap.upcoming} />
        </Container>
      </section>

      <CallToActionSection />
    </RoadmapProvider>
  );
}
