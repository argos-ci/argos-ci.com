import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FeatureIndicator } from "@/components/feature-section/FeatureSection";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";

import { AgentShowcase } from "./AgentShowcase";

/** The four ways in, and what to type for each. */
const ENTRY_POINTS = [
  {
    name: "Skills",
    text: "One install teaches your agent Argos.",
    value: "npx skills add https://argos-ci.com",
    href: "/docs/agents/agent-skills",
  },
  {
    name: "MCP server",
    text: "Nothing to install, sign in with OAuth.",
    value: "mcp.argos-ci.com",
    href: "/docs/agents/mcp-server",
  },
  {
    name: "CLI",
    text: "Wherever the agent has a terminal.",
    value: "argos build snapshots",
    href: "/docs/reference/argos-command-line-interface-cli",
  },
  {
    name: "REST API",
    text: "Everything else, for your own agents.",
    value: "api.argos-ci.com/v2",
    href: "/docs/api-reference",
  },
];

/**
 * The one section painted like the blog artwork: night, and the robot. The
 * page's guides and hairlines run through it, in the night's own color.
 *
 * Right after Review, because that is who the reviewer shares the work with.
 */
export function Agents() {
  return (
    <section className="relative bg-night px-4 text-night-text">
      <Container noGutter className="border-x border-night-line">
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            {/* The same eyebrow as the "For AI agents" section on every pillar
                page: agents are one thread through the pillars, not a fifth
                one, and the label says so. */}
            <FeatureIndicator color="violet">For AI agents</FeatureIndicator>
            <SectionTitle>Your agents check their own work</SectionTitle>
            {/* "Read what their change did" is the premise of the first step;
                the three verbs after it are one per step, in order. */}
            <SectionDescription className="max-w-2xl text-night-low">
              They read what their change did, fix what they broke, show their
              work, and only bring you what’s left.
            </SectionDescription>
          </SectionHeaderTexts>
          <Button variant="outline" className="text-default" asChild>
            <Link href="/ai-agents">Explore Argos for AI Agents</Link>
          </Button>
        </SectionHeader>
        <AgentShowcase />
        <ul className="grid border-t border-night-line sm:grid-cols-2 lg:grid-cols-4">
          {ENTRY_POINTS.map((entry) => (
            <li
              key={entry.name}
              className="border-night-line max-sm:not-first:border-t sm:even:border-l sm:max-lg:nth-[n+3]:border-t lg:not-first:border-l"
            >
              <Link
                href={entry.href}
                className="group relative flex h-full flex-col p-6 transition-colors duration-200 hover:bg-night-raised"
              >
                <span className="font-accent font-medium">{entry.name}</span>
                <span className="text-sm text-night-low">{entry.text}</span>
                <code className="mt-3 truncate font-mono text-[0.65rem] text-night-lilac">
                  {entry.value}
                </code>
                <ArrowUpRightIcon
                  aria-hidden
                  className="absolute top-5 right-5 size-4 text-night-low opacity-0 transition group-hover:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
