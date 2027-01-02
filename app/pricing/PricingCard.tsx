import clsx from "clsx";
import {
  ActivityIcon,
  BellIcon,
  BotIcon,
  GaugeIcon,
  GitGraphIcon,
  GlobeIcon,
  HandFistIcon,
  HeadsetIcon,
  HeartHandshakeIcon,
  ImagePlusIcon,
  ImagesIcon,
  ImageUpIcon,
  LockKeyholeIcon,
  type LucideIcon,
  RocketIcon,
  ScaleIcon,
  ScanEyeIcon,
  ScrollTextIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  TimerIcon,
  UserCheckIcon,
} from "lucide-react";
import NextLink from "next/link";
import * as React from "react";
import { twc } from "react-twc";

import { Button, ButtonProps } from "@/components/Button";
import { Container } from "@/components/Container";
import {
  LocalDollar,
  LocalPercentage,
  LocalString,
} from "@/components/IntlFormat";
import {
  ARGOS_HOBBY_SCREENSHOT_COUNT,
  ARGOS_HOBBY_TEST_MINUTE_COUNT,
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_PRO_FLAT_SCREENSHOT_COUNT,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_SCREENSHOT_PRICE,
  ARGOS_STORYBOOK_SCREENSHOT_PRICE,
  ARGOS_TEST_MINUTES_MIN_GAIN,
  ARGOS_THOUSAND_TEST_MINUTES_PRICE,
  GITHUB_SSO_PRICE,
  SAML_SSO_PRICE,
} from "@/lib/constants";

import { trackSignupClick } from "../google-ads";

const PricingCardBody = twc.div`p-6 text-left text-low`;
const Title = twc.h3`text-xl font-semibold text-default font-accent`;
const Description = twc.div`my-2 md:h-12 last-of-type:mb-0`;
const PriceBadge = twc.div`text-(--violet-11) ml-auto w-fit rounded-sm border border-dashed border-(--violet-6) px-2.5 py-0.5 text-xs`;
const Paragraph = twc.p`block text-sm md:min-h-5`;

const Features = twc.ul`mt-4 mb-6 flex flex-col gap-4`;
const FeaturesCaption = twc(Paragraph)``;

function Feature(props: {
  children: React.ReactNode;
  icon: LucideIcon;
  className?: string;
}) {
  const { icon: Icon, className, children } = props;
  return (
    <li className={clsx("flex items-start gap-2 leading-tight", className)}>
      <Icon className="mt-0.5 size-4 shrink-0 text-(--primary-11)" />
      {children}
    </li>
  );
}

function PricingCard(props: { children: React.ReactNode; emphasis?: boolean }) {
  const { children, emphasis } = props;
  return (
    <div
      className={clsx(
        "flex-1 shrink-0 border-x max-md:not-last:border-b md:first:border-r-transparent md:nth-[2]:border-r-transparent",
        emphasis && "bg-linear-to-b from-(--primary-2)",
      )}
    >
      {children}
    </div>
  );
}

function Price(props: {
  price: number;
  recurring: boolean;
  fixedPrice: boolean;
}) {
  const { price, recurring, fixedPrice } = props;
  return (
    <div className="flex flex-col gap-1 pt-6">
      <Paragraph>{fixedPrice ? null : "Starting at"}</Paragraph>
      <div className="flex items-baseline">
        <span className="text-3xl font-semibold tracking-tight text-default">
          <LocalDollar value={price} />
        </span>
        {recurring && <span className="ml-1 text-lg text-low">/mo</span>}
      </div>
      <Paragraph>
        {fixedPrice ? "forever" : "Billed monthly based on usage"}
      </Paragraph>
    </div>
  );
}

function CTA(
  props: ButtonProps & {
    children: React.ReactNode;
    href: string;
  },
) {
  const { children, href, ...rest } = props;
  return (
    <Button
      className="mt-10 mb-6 w-full justify-center"
      size="large"
      asChild
      {...rest}
    >
      <NextLink href={href} passHref>
        {children}
      </NextLink>
    </Button>
  );
}

export function PricingCards() {
  return (
    <Container
      noGutter
      className="grid grid-cols-1 justify-center max-md:container-gutter md:grid-cols-3"
    >
      <PricingCard>
        <PricingCardBody>
          <Title>Hobby Plan</Title>
          <Description>For individual developers.</Description>
          <Price price={0} recurring={false} fixedPrice={true} />
          <CTA href="https://app.argos-ci.com/login" variant="outline">
            Start Hobby Plan
          </CTA>

          <Features>
            <FeaturesCaption />
            <Feature icon={ImagesIcon}>
              Up to <LocalString value={ARGOS_HOBBY_SCREENSHOT_COUNT} />{" "}
              screenshots
            </Feature>
            <Feature icon={ScaleIcon}>
              <span>
                Test balancing, up to{" "}
                <LocalString value={ARGOS_HOBBY_TEST_MINUTE_COUNT} /> test
                minutes
              </span>
            </Feature>
            <Feature icon={ScanEyeIcon}>
              Visual & snapshot testing for any file
            </Feature>
            <Feature icon={RocketIcon}>Storybook & static deployments</Feature>
            <Feature icon={BotIcon}>Agent-ready CLI & REST API</Feature>
            <Feature icon={ImageUpIcon}>
              Media sharing: public links, 30-day retention
            </Feature>
            <Feature icon={ActivityIcon}>Flaky detection & debugging</Feature>
            <Feature icon={GitGraphIcon}>GitHub & GitLab integration</Feature>
            <Feature icon={HandFistIcon}>Community support</Feature>
          </Features>
        </PricingCardBody>
      </PricingCard>

      <PricingCard emphasis>
        <PricingCardBody>
          <div className="flex items-center gap-2">
            <Title>Pro Plan</Title>
            <div className="rounded-full border border-(--primary-6) px-2.5 py-0.5 text-xs font-medium text-(--violet-11)">
              Popular
            </div>
          </div>
          <Description>
            Unlimited screenshots and team collaboration.
          </Description>
          <Price
            price={ARGOS_PRO_FLAT_PRICE}
            recurring={true}
            fixedPrice={false}
          />
          <CTA
            href="https://app.argos-ci.com/signup?plan=pro"
            onClick={trackSignupClick}
          >
            Start Free Trial
          </CTA>

          <Features>
            <FeaturesCaption>Everything in Hobby, plus:</FeaturesCaption>
            <Feature icon={ImagesIcon}>
              Includes <LocalString value={ARGOS_PRO_FLAT_SCREENSHOT_COUNT} />{" "}
              screenshots
            </Feature>
            <Feature icon={ImagePlusIcon}>
              Extra screenshots <LocalDollar value={ARGOS_SCREENSHOT_PRICE} />
              <br />
              for Storybook{" "}
              <LocalDollar value={ARGOS_STORYBOOK_SCREENSHOT_PRICE} />
            </Feature>
            <Feature icon={ScaleIcon}>
              <span>
                Test balancing, includes{" "}
                <LocalString value={ARGOS_PRO_TEST_MINUTE_COUNT} /> test minutes
              </span>
            </Feature>
            <Feature icon={TimerIcon}>
              <span>
                Extra test minutes{" "}
                <LocalDollar value={ARGOS_THOUSAND_TEST_MINUTES_PRICE} cents />{" "}
                per 1,000, only for suites Argos makes at least{" "}
                <LocalPercentage value={ARGOS_TEST_MINUTES_MIN_GAIN} /> faster
              </span>
            </Feature>
            <Feature icon={HeartHandshakeIcon}>
              Team collaboration & reviews
            </Feature>
            <Feature icon={ScrollTextIcon}>Team audit log</Feature>
            <Feature icon={ImageUpIcon}>
              Media sharing: team-scoped links, 1-year retention
            </Feature>
            <Feature icon={ShieldIcon}>Private deployment protection</Feature>
            <Feature icon={GlobeIcon}>Custom domains for deployments</Feature>
            <Feature icon={BellIcon}>
              Automations: Slack, Teams, Discord & email
            </Feature>
            <Feature icon={HeadsetIcon}>Pro support</Feature>
            <div className="mt-4 text-sm font-medium">Optional</div>
            <Feature icon={LockKeyholeIcon}>
              GitHub SSO
              <PriceBadge>
                <LocalDollar value={GITHUB_SSO_PRICE} /> /mo
              </PriceBadge>
            </Feature>
            <Feature icon={LockKeyholeIcon}>
              SAML SSO & SCIM
              <PriceBadge>
                <LocalDollar value={SAML_SSO_PRICE} /> /mo
              </PriceBadge>
            </Feature>
          </Features>
        </PricingCardBody>
      </PricingCard>

      <PricingCard>
        <PricingCardBody>
          <Title>Enterprise</Title>
          <Description>Tailored solutions with premium features.</Description>
          <div className="my-6 flex items-baseline pt-2 text-3xl font-semibold text-default md:mt-12">
            Custom
          </div>
          <CTA href="mailto:contact@argos-ci.com" variant="outline">
            Contact Sales
          </CTA>

          <Features>
            <FeaturesCaption>Everything in Pro, plus:</FeaturesCaption>
            <Feature icon={ImagesIcon}>
              Custom screenshots & test minutes
            </Feature>
            <Feature icon={LockKeyholeIcon}>SAML SSO & SCIM included</Feature>
            <Feature icon={SlidersHorizontalIcon}>
              Fine-grained access control
            </Feature>
            <Feature icon={UserCheckIcon}>Dedicated support</Feature>
            <Feature icon={GaugeIcon}>
              <LocalPercentage value={0.9999} /> uptime SLA
            </Feature>
          </Features>
        </PricingCardBody>
      </PricingCard>
    </Container>
  );
}
