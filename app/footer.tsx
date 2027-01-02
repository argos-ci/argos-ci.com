import NextLink from "next/link";
import { Suspense } from "react";
import { twc } from "react-twc";

import { ArgosLogo } from "@/components/ArgosLogo";
import { ColorModeSelector } from "@/components/ColorModeSelector";
import { Container } from "@/components/Container";
import { DiscordIcon } from "@/components/icons/DiscordIcon";
import { GdprLogo } from "@/components/icons/GdprLogo";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { Soc2Logo } from "@/components/icons/Soc2Logo";
import { XIcon } from "@/components/icons/XIcon";
import { StatusWidget } from "@/components/StatusWidget";
import { PILLARS } from "@/lib/pillars";

const FooterIconLink = twc.a`text-low transition hover:text-default`;
const FooterIconNextLink = twc(
  NextLink,
)`text-low transition hover:text-default`;

/**
 * A column of links, three cells of the page's grid wide. It draws its top and
 * left line, so two, three and six columns share the same markup.
 */
function FooterSection(props: { title: string; children: React.ReactNode }) {
  const { title, children } = props;
  return (
    <div className="border-t border-l px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-3 font-medium">{title}</div>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

function FooterLink(props: { children: React.ReactNode; href: string }) {
  return (
    <li>
      <NextLink
        className="text-low no-underline transition hover:text-default"
        href={props.href}
      >
        {props.children}
      </NextLink>
    </li>
  );
}

export const AppFooter: React.FC = () => (
  <footer className="border-t px-4 text-sm leading-6">
    <Container noGutter className="border-x">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 px-4 py-10 sm:px-6 lg:h-45 lg:py-0">
        <div className="flex flex-col gap-4">
          <ArgosLogo width="128" />
          <p className="max-w-80 text-low">
            Open-source visual regression testing for Playwright, Storybook,
            Vitest and Cypress.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <FooterIconNextLink href="/security#soc-2">
            <Soc2Logo className="h-10 w-auto" />
          </FooterIconNextLink>
          <FooterIconNextLink href="/security#gdpr">
            <GdprLogo className="h-11 w-auto" />
          </FooterIconNextLink>
        </div>
      </div>
      <nav
        aria-label="Footer"
        className="-ml-px grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
      >
        <FooterSection title="Product">
          {PILLARS.map((pillar) => (
            <FooterLink key={pillar.slug} href={pillar.href}>
              {pillar.name}
            </FooterLink>
          ))}
          <FooterLink href="/automations">Automations</FooterLink>
          <FooterLink href="/test-balancing">Test Balancing</FooterLink>
          <FooterLink href="/ai-agents">For AI Agents</FooterLink>
          <FooterLink href="/media-sharing">Media Sharing</FooterLink>
        </FooterSection>

        <FooterSection title="Integrations">
          <FooterLink href="/integrations/playwright">Playwright</FooterLink>
          <FooterLink href="/integrations/storybook">Storybook</FooterLink>
          <FooterLink href="/integrations/vitest">Vitest</FooterLink>
          <FooterLink href="/integrations/cypress">Cypress</FooterLink>
          <FooterLink href="/integrations">All integrations</FooterLink>
        </FooterSection>

        <FooterSection title="Compare">
          <FooterLink href="/compare/percy">Percy</FooterLink>
          <FooterLink href="/compare/applitools">Applitools</FooterLink>
          <FooterLink href="/compare/chromatic">Chromatic</FooterLink>
          <FooterLink href="/compare/playwright">
            Playwright snapshots
          </FooterLink>
          <FooterLink href="/compare/backstopjs">BackstopJS</FooterLink>
          <FooterLink href="/compare/lost-pixel">Lost Pixel</FooterLink>
          <FooterLink href="/compare/happo">Happo</FooterLink>
        </FooterSection>

        <FooterSection title="Resources">
          <FooterLink href="/docs">Docs</FooterLink>
          <FooterLink href="/pricing">Pricing</FooterLink>
          <FooterLink href="/blog">Blog</FooterLink>
          <FooterLink href="/changelog">Changelog</FooterLink>
          <FooterLink href="/roadmap">Roadmap</FooterLink>
          <FooterLink href="/oss-friends">OSS Friends</FooterLink>
        </FooterSection>

        <FooterSection title="Company">
          <FooterLink href="/about">About</FooterLink>
          <FooterLink href="/customers">Customers</FooterLink>
          <FooterLink href="/community">Community</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
        </FooterSection>

        <FooterSection title="Legal">
          <FooterLink href="/security">Security</FooterLink>
          <FooterLink href="/privacy">Privacy</FooterLink>
          <FooterLink href="/terms">Terms</FooterLink>
          <FooterLink href="/dpa">DPA</FooterLink>
        </FooterSection>
      </nav>
      <div className="flex min-h-15 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t px-4 py-3 sm:px-6">
        <Suspense
          fallback={
            <div aria-busy className="text-sm text-low">
              Loading...
            </div>
          }
        >
          <StatusWidget className="text-sm" />
        </Suspense>
        <div className="flex items-center gap-4">
          <FooterIconLink href="https://github.com/argos-ci/argos">
            <GitHubIcon className="size-4.5" />
          </FooterIconLink>
          <FooterIconLink href="https://twitter.com/argos_ci">
            <XIcon className="size-4.5" />
          </FooterIconLink>
          <FooterIconLink href="https://argos-ci.com/discord">
            <DiscordIcon className="size-4.5" />
          </FooterIconLink>
          <span aria-hidden className="h-4 border-l" />
          <ColorModeSelector />
        </div>
      </div>
    </Container>
  </footer>
);
