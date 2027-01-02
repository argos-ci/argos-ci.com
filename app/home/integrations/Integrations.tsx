import clsx from "clsx";
import Link from "next/link";

import { gitlab, microsoftTeams } from "@/app/assets/brands/library";
import { ArgosEmblem } from "@/components/ArgosEmblem";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Grid } from "@/components/Grid";
import { DiscordIcon } from "@/components/icons/DiscordIcon";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { ThemeImage, type ThemeImageProps } from "@/components/ThemeImage";
import { Tooltip } from "@/components/Tooltip";
import { SectionDescription, SectionTitle } from "@/components/Typography";
import { Viewfinder } from "@/components/Viewfinder";

import githubDark from "./assets/github-dark.svg";
import githubLight from "./assets/github-light.svg";
import slack from "./assets/slack.svg";

/**
 * From Argos to each tool, in cells. Every line goes through the middle of a
 * tile, which is two cells wide: all of it stays on the grid.
 */
const PATHS = ["M2 4H4V3", "M2 4H4V5", "M2 4H6", "M2 4H8V3", "M2 4H8V5"];

export function Integrations() {
  return (
    <section className="separator-b relative bg-subtle px-4">
      <Container
        noGutter
        className="relative flex flex-col border-x lg:h-120 lg:flex-row lg:items-center"
      >
        <SectionHeader className="container-gutter lg:max-w-110 xl:max-w-125">
          <SectionHeaderTexts>
            <SectionTitle>Integrated with your everyday tools</SectionTitle>
            <SectionDescription>
              Results land where your team already works: GitHub, GitLab, Slack,
              Microsoft Teams and Discord.
            </SectionDescription>
          </SectionHeaderTexts>
          <Button variant="outline" asChild>
            <Link href="/docs/learn/integrations">Explore Integrations</Link>
          </Button>
        </SectionHeader>
        {/* Nine cells by eight. On large screens its last line is the page's
            right guide, and the grid of the hero. */}
        <div
          className={clsx(
            "relative h-[calc(var(--cell)*8)] w-[calc(var(--cell)*9)] shrink-0 self-center text-(--border-color-default)",
            "[--cell:36px] sm:[--cell:60px] lg:absolute lg:inset-y-0 lg:-right-px",
          )}
        >
          <div className="h-full mask-[linear-gradient(90deg,transparent,black_35%)] max-lg:mask-[linear-gradient(transparent,black_20%,black_80%,transparent)]">
            <Grid x={-1} y={-1} className="max-sm:hidden" />
            <Grid x={-1} y={-1} size={36} className="sm:hidden" />
          </div>
          <svg
            viewBox="0 0 9 8"
            fill="none"
            aria-hidden
            className="absolute inset-0 size-full"
          >
            {PATHS.map((d, index) => (
              <g key={d}>
                <path
                  d={d}
                  vectorEffect="non-scaling-stroke"
                  className="stroke-(--primary-7)"
                />
                <path
                  d={d}
                  pathLength={1}
                  strokeWidth="0.035"
                  strokeDasharray="0.2 2"
                  className="animate-signal-path stroke-(--primary-9) motion-reduce:hidden"
                  style={{ animationDelay: `${index * 0.7}s` }}
                />
              </g>
            ))}
          </svg>
          <div
            className={clsx(
              TILE,
              "border-(--primary-6) bg-app shadow-[0_0_4rem] shadow-(color:--primary-6) [--x:0] [--y:3]",
            )}
          >
            <ArgosEmblem className="size-full p-[16%]" />
            <Viewfinder className="-inset-px text-base" />
          </div>
          <IntegrationButton
            className="[--x:3] [--y:1]"
            image={{ light: githubLight, dark: githubDark }}
            title="GitHub"
            href="/docs/learn/integrations/github-integration"
          />
          <IntegrationButton
            className="[--x:3] [--y:5]"
            image={slack}
            title="Slack"
            href="/docs/learn/integrations/slack-integration"
          />
          <IntegrationButton
            className="[--x:5] [--y:3]"
            image={microsoftTeams.logo}
            title="Microsoft Teams"
            href="/docs/learn/integrations/microsoft-teams-integration"
          />
          <IntegrationButton
            className="[--x:7] [--y:1]"
            image={gitlab.logo}
            title="GitLab"
            href="/docs/learn/integrations/gitlab-integration"
          />
          <IntegrationButton
            className="[--x:7] [--y:5]"
            icon={
              <span className="flex size-full items-center justify-center text-[#5865F2]">
                <DiscordIcon className="size-[55%]" />
              </span>
            }
            title="Discord"
            href="/docs/learn/integrations/discord-integration"
          />
        </div>
      </Container>
    </section>
  );
}

/** Two cells by two, and the line that closes them. */
const TILE =
  "absolute top-[calc(var(--cell)*var(--y))] left-[calc(var(--cell)*var(--x))] size-[calc(var(--cell)*2+1px)] border";

function IntegrationButton(
  props: {
    title: string;
    className: string;
    href: string;
  } & (
    | { image: ThemeImageProps["src"]; icon?: never }
    | { icon: React.ReactNode; image?: never }
  ),
) {
  const { href, title, className } = props;
  return (
    <Tooltip
      content={<span className="text-xs">Explore {title} integration</span>}
      delayDuration={0}
      side="bottom"
    >
      <a
        className={clsx(
          TILE,
          "group bg-app shadow-xs transition duration-150 hover:bg-(--neutral-3)",
          className,
        )}
        href={href}
      >
        <span className="block size-full transition duration-150 group-hover:scale-110">
          {"image" in props && props.image ? (
            <ThemeImage src={props.image} alt={title} className="size-full" />
          ) : (
            props.icon
          )}
        </span>
      </a>
    </Tooltip>
  );
}
