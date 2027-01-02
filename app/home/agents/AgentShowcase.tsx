"use client";

import clsx from "clsx";
import {
  ImageUpIcon,
  MessageSquareTextIcon,
  PlayIcon,
  RefreshCwIcon,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { storybook } from "@/app/assets/brands/library";
import { AgentCard } from "@/components/AgentCard";
import { Chip } from "@/components/Chip";
import { Countdown } from "@/components/Countdown";
import type { FeatureColor } from "@/components/feature-section/colors";
import { FeatureIndicator } from "@/components/feature-section/FeatureSection";
import { Grid } from "@/components/Grid";
import { PriceViewfinder, ProductShot } from "@/components/ProductShot";
import { ScreenshotCard } from "@/components/ScreenshotCard";
import { ThemeImage } from "@/components/ThemeImage";
import { useInViewport } from "@/components/useInViewport";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";
import { getPillar, type PillarSlug } from "@/lib/pillars";

import { Robot } from "./Robot";

/** The part of Argos a step exercises, in the color of its section. */
type Tag = { color: FeatureColor; label: string };

type Step = {
  key: string;
  icon: typeof ImageUpIcon;
  title: string;
  text: string;
  tags: Tag[];
  /** What the robot holds up. */
  window: React.ReactNode;
  commands: string[];
  answer: React.ReactNode;
};

function pillarTag(slug: PillarSlug): Tag {
  const pillar = getPillar(slug);
  return { color: pillar.color, label: pillar.name };
}

/** Media sharing is not a pillar; it keeps its own color, as on its page. */
const MEDIA_TAG: Tag = { color: "plum", label: "Media sharing" };

/**
 * One instruction, three stages of the agent working on its own, on the pull
 * request the hero shows.
 *
 * The reader asks for a larger picture and never mentions Argos, a build, or a
 * review. Everything the agent does with Argos after that (catching its own
 * regression, putting a demo in front of the reviewer, saying why the rest
 * changed) is its own initiative, which is the section title argued by the
 * content rather than asserted. It is why the prompt is the same in all three
 * steps.
 *
 * Two changes, not three: one the reader asked for and one the agent broke.
 * The intentional one is what survives to the review, the regression is what
 * the agent clears.
 */
const PROMPT = "make the product picture larger";

const STEPS: Step[] = [
  {
    key: "fix",
    icon: RefreshCwIcon,
    title: "Agents fix what they broke",
    text: "When Argos surfaces a change nobody asked for, the agent has what it needs to correct it and push again.",
    tags: [pillarTag("diff")],
    window: (
      <ScreenshotCard title="Build 11, 2 changes" variant="danger">
        <div className="relative">
          <ProductShot state="regression" mask />
          <PriceViewfinder className="animate-delay-1300" />
        </div>
      </ScreenshotCard>
    ),
    commands: ["argos build snapshots 11 --needs-review"],
    // The attribution is the step: without "my layout change", the agent
    // merely finds a regression instead of owning one.
    answer: (
      <>
        <strong>The price is gone</strong> from the product page: my layout
        change pushed it out. Putting it back.
      </>
    ),
  },
  {
    key: "show",
    icon: ImageUpIcon,
    title: "Agents show their work",
    text: "A preview deployment and a screen recording, both from the terminal, land on the PR. The reviewer sees the change work without checking out the branch.",
    tags: [pillarTag("deploy"), MEDIA_TAG],
    window: (
      <ScreenshotCard title="On PR #4" variant="primary">
        <div className="flex items-center gap-2 border-b-[0.5px] px-3 py-2">
          <ThemeImage src={storybook.logo} alt="" className="size-4" />
          <span className="min-w-0 truncate font-mono text-xxs text-low">
            storybook-product-image-acme.argos-ci.live
          </span>
        </div>
        <div className="p-3">
          <div className="relative mx-auto w-[88%] overflow-hidden rounded-md border-[0.5px]">
            <ProductShot state="fixed" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/10">
              <span className="flex size-10 items-center justify-center rounded-full bg-night text-white shadow-lg">
                <PlayIcon className="ml-0.5 size-4 fill-current" />
              </span>
            </span>
            <span className="absolute right-1.5 bottom-1.5 rounded bg-night px-1.5 py-0.5 font-mono text-xxxs text-white">
              0:12
            </span>
          </div>
        </div>
      </ScreenshotCard>
    ),
    // Two proofs, each its own call.
    commands: [
      "argos deploy ./storybook-static",
      "argos media upload product-page.mp4 --pr 4",
    ],
    answer:
      "The preview and a recording of the new page are on the pull request.",
  },
  {
    key: "explain",
    icon: MessageSquareTextIcon,
    title: "Agents explain what’s left",
    text: "What the agent broke is already fixed. For the change that stays, it says why, next to the diff. You check the reason and approve.",
    tags: [pillarTag("review")],
    window: (
      <ScreenshotCard title="Build 12, 1 change" variant="success">
        <ProductShot state="fixed" />
        <div className="flex flex-col items-start gap-1.5 border-t-[0.5px] bg-subtle px-3 py-2.5">
          <Chip className="text-xxxs">Expected</Chip>
          <p className="text-xxs text-pretty">
            The product picture is larger, as asked.
          </p>
        </div>
      </ScreenshotCard>
    ),
    commands: ["argos explanation create 12 --verdict expected …"],
    // Naming what is left is the whole step: "ready for review" alone would
    // only say that the branch is done.
    answer: (
      <>
        The price is back.{" "}
        <strong>The larger picture is the only change</strong> left. I said why
        on the build, and it’s waiting for your approval.
      </>
    ),
  },
];

/** No animation while hidden: they start when the step shows. */
const HIDDEN = "invisible **:animate-none";

/** How long each step holds before the showcase advances on its own. */
const DURATION = 7500;

/**
 * The steps drive the scene beside them: selecting one gives the agent its next
 * turn in the same terminal, and the robot lowers what it holds to bring up
 * the next window.
 *
 * It advances on its own, like the feature carousels: a reader who only
 * scrolls still gets the whole story. The rail on the active step is the
 * countdown. Any deliberate selection (click or arrow key) hands control over
 * for good, and a reader who asked their system for reduced motion starts
 * there.
 */
export function AgentShowcase() {
  const [{ index, previous, turn }, setScene] = useState<Scene>({
    index: 0,
    previous: -1,
    turn: 0,
  });
  const [isUserStopped, setIsUserStopped] = useState(false);
  const isStopped = usePrefersReducedMotion() || isUserStopped;
  const { ref, inViewport, hasEntered } = useInViewport();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = STEPS[index];
  if (!current) {
    throw new Error(`Invalid index ${index}`);
  }

  useEffect(() => {
    if (isStopped || !inViewport) {
      return;
    }
    const timeout = window.setTimeout(() => {
      setScene((scene) => goTo(scene, (scene.index + 1) % STEPS.length));
    }, DURATION);
    return () => window.clearTimeout(timeout);
  }, [isStopped, inViewport, index]);

  const select = (to: number) => {
    setIsUserStopped(true);
    setScene((scene) => goTo(scene, to));
  };

  const move = (to: number) => {
    const next = (to + STEPS.length) % STEPS.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div ref={ref} className="grid border-t border-night-line md:grid-cols-2">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Agent capabilities"
        className="flex flex-col divide-y divide-night-line border-b border-night-line md:border-r md:border-b-0"
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowRight") {
            event.preventDefault();
            move(index + 1);
          } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(index - 1);
          }
        }}
      >
        {STEPS.map((step, stepIndex) => {
          const isCurrent = stepIndex === index;
          return (
            <button
              key={step.key}
              type="button"
              role="tab"
              id={`${baseId}-tab-${step.key}`}
              aria-selected={isCurrent}
              aria-controls={`${baseId}-panel`}
              tabIndex={isCurrent ? 0 : -1}
              ref={(node) => {
                tabRefs.current[stepIndex] = node;
              }}
              onClick={() => select(stepIndex)}
              className={clsx(
                "relative flex flex-1 cursor-pointer gap-4 p-6 text-left transition-colors duration-200 md:p-8",
                isCurrent ? "bg-night-raised" : "hover:bg-night-raised/60",
              )}
            >
              {/* The row the reader is on, drawn over the divider. While the
                  showcase drives itself the rail fills over the step's
                  duration; once the reader takes over it holds solid. */}
              {isCurrent && !isStopped && inViewport ? (
                <Countdown
                  duration={DURATION}
                  className="w-0.5 bg-night-violet"
                />
              ) : (
                <span
                  aria-hidden
                  className={clsx(
                    "absolute inset-y-0 left-0 w-0.5 bg-night-violet transition-opacity duration-200",
                    isCurrent ? "opacity-100" : "opacity-0",
                  )}
                />
              )}
              <step.icon
                className={clsx(
                  "-mt-0.5 size-5 shrink-0 transition-colors duration-200",
                  isCurrent ? "text-night-lilac" : "text-night-low",
                )}
                strokeWidth={1.5}
              />
              <div>
                <div className="mb-1.5 flex flex-wrap gap-x-3 gap-y-1">
                  {step.tags.map((tag) => (
                    <FeatureIndicator key={tag.label} color={tag.color}>
                      {tag.label}
                    </FeatureIndicator>
                  ))}
                </div>
                <h3 className="font-accent font-medium">{step.title}</h3>
                <p className="text-sm text-night-low">{step.text}</p>
              </div>
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${current.key}`}
        className={clsx(
          "relative flex cursor-default flex-col justify-between gap-8 overflow-hidden bg-radial-[at_65%_60%] from-night-raised to-transparent px-4 pt-6 select-none md:min-h-132 md:pt-10 lg:px-10",
          // The scene waits for the reader, on its first frame.
          hasEntered ? null : "**:[animation-play-state:paused]",
        )}
      >
        {/* The page's grid, under the robot's feet. */}
        <Grid className="absolute inset-0 mask-[linear-gradient(transparent,black)] text-night-line/50" />
        {/* All the turns share a cell: the terminal is as tall as the longest
            at any width, and nothing of it moves from one to the next. */}
        <div className="relative grid">
          {STEPS.map((step, stepIndex) => (
            <div
              key={step.key}
              aria-hidden={stepIndex !== index}
              className={clsx(
                "col-start-1 row-start-1 min-w-0",
                stepIndex === index ? null : HIDDEN,
              )}
            >
              <AgentCard
                prompt={PROMPT}
                commands={step.commands}
                className="h-full shadow-xl/10"
              >
                {step.answer}
              </AgentCard>
            </div>
          ))}
        </div>
        {/* The window starts at the robot's hand, and leaves with it. */}
        <div className="relative">
          <Robot
            turn={turn}
            className="absolute bottom-0 -left-3 w-[55%] max-w-72 lg:-left-6 lg:w-[62%]"
          />
          <div className="relative mb-5 ml-[46%] grid items-end md:mb-8 lg:mb-10 lg:ml-[49.5%]">
            {STEPS.map((step, stepIndex) => {
              const isCurrent = stepIndex === index;
              const isLeaving = stepIndex === previous;
              return (
                <div
                  key={step.key}
                  aria-hidden={!isCurrent}
                  className={clsx(
                    "col-start-1 row-start-1 min-w-0 motion-reduce:animate-none",
                    isCurrent && "animate-window-in",
                    isCurrent && turn === 0 && "[animation-delay:330ms]",
                    isLeaving && "animate-window-out motion-reduce:invisible",
                    !isCurrent && !isLeaving && HIDDEN,
                  )}
                >
                  {step.window}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

type Scene = { index: number; previous: number; turn: number };

function goTo(scene: Scene, index: number): Scene {
  return index === scene.index
    ? scene
    : { index, previous: scene.index, turn: scene.turn + 1 };
}
