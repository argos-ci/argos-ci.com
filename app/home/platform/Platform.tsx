import clsx from "clsx";
import {
  ArrowUpRightIcon,
  BotIcon,
  ImageUpIcon,
  type LucideIcon,
  PlugIcon,
  WorkflowIcon,
} from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/Container";
import {
  type FeatureColor,
  TEXT_COLORS,
} from "@/components/feature-section/colors";
import { PILLAR_ICONS } from "@/components/pillar-icons";
import { PILLARS } from "@/lib/pillars";

type Item = {
  name: string;
  short: string;
  href: string;
  icon: LucideIcon;
  color: FeatureColor;
};

/** What works across the four pillars, each with its page's own color. */
const ACROSS: Item[] = [
  {
    name: "AI agents",
    short: "Skills, MCP server, CLI and API",
    href: "/ai-agents",
    icon: BotIcon,
    color: "violet",
  },
  {
    name: "Automations",
    short: "Reviews that follow up on their own",
    href: "/automations",
    icon: WorkflowIcon,
    color: "orange",
  },
  {
    name: "Media sharing",
    short: "Screenshots and videos on the PR",
    href: "/media-sharing",
    icon: ImageUpIcon,
    color: "plum",
  },
  {
    name: "Integrations",
    short: "Playwright, Storybook, GitHub, Slack",
    href: "/integrations",
    icon: PlugIcon,
    color: "green",
  },
];

/** Everything Argos does, before the page goes through it. */
export function Platform() {
  const items: Item[] = [
    ...PILLARS.map((pillar) => ({
      ...pillar,
      icon: PILLAR_ICONS[pillar.slug],
    })),
    ...ACROSS,
  ];
  return (
    <section className="separator-b relative px-4">
      <Container noGutter className="border-x">
        <h2 className="sr-only">Everything Argos does</h2>
        {/* Each cell draws its top and left line, and the grid is pulled over
            the guides, so two columns and four share the same markup. */}
        <ul className="-mt-px -ml-px grid grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.name} className="border-t border-l">
              <Link
                href={item.href}
                className="group relative flex h-full flex-col gap-3 p-4 transition-colors duration-200 hover:bg-subtle sm:px-6 sm:py-5"
              >
                <item.icon
                  aria-hidden
                  strokeWidth={1.5}
                  className={clsx("size-5", TEXT_COLORS[item.color])}
                />
                <div>
                  <div className="text-sm font-semibold">{item.name}</div>
                  <div className="text-xs font-[450] text-balance text-low sm:text-sm">
                    {item.short}
                  </div>
                </div>
                <ArrowUpRightIcon
                  aria-hidden
                  className="absolute top-4 right-4 size-4 text-low opacity-0 transition group-hover:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
