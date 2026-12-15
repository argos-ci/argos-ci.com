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

const FooterSection = twc.div`my-2 flex flex-1 grow basis-36 flex-col gap-2 whitespace-nowrap`;
const FooterSectionTitle = twc.div`mb-1 font-medium`;
const FooterIconLink = twc.a`text-(--neutral-10) transition hover:text-default`;
const FooterIconNextLink = twc(
  NextLink,
)`text-(--neutral-10) transition hover:text-default`;

function FooterLink(props: { children: React.ReactNode; href: string }) {
  return (
    <div>
      <NextLink
        className="text-low no-underline transition hover:text-default"
        href={props.href}
      >
        {props.children}
      </NextLink>
    </div>
  );
}

export const AppFooter: React.FC = () => (
  <footer className="border-t pt-10 pb-10 text-sm leading-6">
    <Container className="flex flex-col gap-8">
      <div className="flex gap-8 max-sm:flex-col">
        <FooterSection className="flex-1 justify-between">
          <div className="flex flex-col gap-4">
            <ArgosLogo width="128" />
            <p className="max-w-60 text-sm whitespace-normal text-low">
              Open-source visual regression testing for Playwright, Storybook,
              Vitest and Cypress.
            </p>
            <div className="flex items-center gap-3 text-low">
              <FooterIconNextLink href="/security#soc-2">
                <Soc2Logo className="h-7 w-auto" />
              </FooterIconNextLink>
              <FooterIconNextLink href="/security#gdpr">
                <GdprLogo className="h-8 w-auto" />
              </FooterIconNextLink>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FooterIconLink href="https://github.com/argos-ci/argos">
              <GitHubIcon className="size-5" />
            </FooterIconLink>
            <FooterIconLink
              href="https://twitter.com/argos_ci"
              className="text-low transition hover:text-default"
            >
              <XIcon className="size-5" />
            </FooterIconLink>
            <FooterIconLink href="https://argos-ci.com/discord">
              <DiscordIcon className="size-5" />
            </FooterIconLink>
          </div>
        </FooterSection>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-3 lg:grid-cols-5">
          <FooterSection>
            <FooterSectionTitle>Product</FooterSectionTitle>
            {PILLARS.map((pillar) => (
              <FooterLink key={pillar.slug} href={pillar.href}>
                {pillar.name}
              </FooterLink>
            ))}
            <FooterLink href="/automations">Automations</FooterLink>
            <FooterLink href="/ai-agents">For AI Agents</FooterLink>
            <FooterLink href="/media-sharing">Media Sharing</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterSectionTitle>Integrations</FooterSectionTitle>
            <FooterLink href="/integrations/playwright">Playwright</FooterLink>
            <FooterLink href="/integrations/storybook">Storybook</FooterLink>
            <FooterLink href="/integrations/vitest">Vitest</FooterLink>
            <FooterLink href="/integrations/cypress">Cypress</FooterLink>
            <FooterLink href="/integrations">All integrations</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterSectionTitle>Resources</FooterSectionTitle>
            <FooterLink href="/docs">Docs</FooterLink>
            <FooterLink href="/pricing">Pricing</FooterLink>
            <FooterLink href="/oss-friends">OSS Friends</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterSectionTitle>Company</FooterSectionTitle>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/community">Community</FooterLink>
            <FooterLink href="/changelog">Changelog</FooterLink>
            <FooterLink href="/roadmap">Roadmap</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/security">Security</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/privacy">Privacy</FooterLink>
            <FooterLink href="/terms">Terms</FooterLink>
            <FooterLink href="/dpa">DPA</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterSectionTitle>Compare</FooterSectionTitle>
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
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <Suspense
          fallback={
            <div aria-busy className="text-sm text-low">
              Loading...
            </div>
          }
        >
          <StatusWidget className="text-sm" />
        </Suspense>
        <ColorModeSelector />
      </div>
    </Container>
  </footer>
);
