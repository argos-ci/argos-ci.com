import { CheckIcon, GitMergeIcon } from "lucide-react";

import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

import { Grid } from "./Grid";
import { ProductShot } from "./ProductShot";
import { ScreenshotCard } from "./ScreenshotCard";
import { SignalLine } from "./SignalLine";
import { Viewfinder } from "./Viewfinder";

/** The night every page closes on, before the footer. */
export function CallToActionSection(props: {
  /** Above the heading. */
  children?: React.ReactNode;
  description?: React.ReactNode;
}) {
  const {
    children,
    description = (
      <>
        Every change your team and your agents make, reviewed before it reaches
        your users.
      </>
    ),
  } = props;
  return (
    <section className="overflow-hidden bg-night px-4 text-night-text">
      <Container
        noGutter
        className="relative border-x border-night-line lg:flex lg:h-135 lg:items-center"
      >
        <div className="flex flex-col items-start gap-6 container-gutter pt-16 pb-6 lg:max-w-130 lg:py-0">
          {children}
          <h2 className="font-accent text-4xl font-medium text-balance sm:text-5xl lg:text-6xl lg:leading-15">
            <span className="text-night-lilac">See it</span> before you merge it
          </h2>
          <p className="max-w-md text-lg font-medium text-pretty text-night-low">
            {description}
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <Button size="large" asChild>
              <a href="https://app.argos-ci.com/signup">Start for free</a>
            </Button>
            <Button size="large" variant="outline-night" asChild>
              <a href="https://cal.com/gregberge" target="_blank">
                Get a demo
              </a>
            </Button>
          </div>
        </div>
        <SeeThenMerge />
      </Container>
    </section>
  );
}

/**
 * How the story of the illustrations ends: the page of pull request #4, with
 * its price back, goes through Argos's viewfinder before it is merged.
 *
 * Nine cells tall. On large screens its last column ends on the page's right
 * guide.
 */
function SeeThenMerge() {
  return (
    <div
      aria-hidden
      className="relative mx-auto h-[calc(var(--cell)*9)] w-[calc(var(--cell)*var(--columns))] shrink-0 select-none [--cell:42px] [--columns:8] [--x:1] sm:[--cell:60px] lg:absolute lg:inset-y-0 lg:-right-px lg:[--columns:9] lg:[--x:2]"
    >
      <div className="absolute inset-0 bg-radial-[closest-side_at_55%_42%] from-night-violet/35 to-transparent" />
      <div className="h-full mask-[linear-gradient(90deg,transparent,black_35%)] text-night-line/70 max-lg:mask-[linear-gradient(transparent,black_20%,black_80%,transparent)]">
        <Grid x={-1} y={-1} className="max-sm:hidden" />
        <Grid x={-1} y={-1} size={42} className="sm:hidden" />
      </div>
      <SignalLine className="inset-y-0 left-[calc(var(--cell)*(var(--x)+3))] bg-night-violet/60 text-night-lilac" />
      <div className="absolute top-[calc(var(--cell)*1)] left-[calc(var(--cell)*var(--x))] flex h-[calc(var(--cell)*5+1px)] w-[calc(var(--cell)*6+1px)] items-center px-[calc(var(--cell)*0.25)]">
        <ScreenshotCard
          title="Build 12, 1 change"
          variant="success"
          className="flex-1"
        >
          <ProductShot state="fixed" />
        </ScreenshotCard>
        <Viewfinder className="inset-0 text-xl [--primary-9:var(--color-night-lilac)]" />
      </div>
      <div className="absolute top-[calc(var(--cell)*7)] left-[calc(var(--cell)*var(--x))] flex h-[calc(var(--cell)+1px)] w-[calc(var(--cell)*6+1px)] items-center gap-2 border border-night-line bg-night-raised px-2 text-xs sm:gap-3 sm:px-3.5 sm:text-sm">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-(--grass-9) text-white">
          <CheckIcon className="size-3" strokeWidth={3} />
        </span>
        <span className="flex-1 truncate font-medium">Approved by you</span>
        <span className="flex shrink-0 items-center gap-1.5 rounded-md bg-(--grass-9) px-2 py-1 font-medium text-white sm:px-3 sm:py-1.5">
          <GitMergeIcon className="size-3.5" />
          Merge
        </span>
      </div>
    </div>
  );
}
