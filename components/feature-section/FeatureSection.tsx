import clsx from "clsx";

import type { CustomerQuote } from "@/app/assets/customers/types";
import { Container } from "@/components/Container";

import { SectionHeader, SectionHeaderTexts } from "../SectionHeader";
import { SectionDescription, SectionTitle } from "../Typography";
import { type FeatureColor, INDICATOR_BG_COLORS } from "./colors";
import { CustomerStory } from "./CustomerStory";
import { type Feature, FeaturesCarousel } from "./FeaturesCarousel";

export function FeatureIndicator(props: {
  color: FeatureColor;
  children: React.ReactNode;
}) {
  const { color, children } = props;
  return (
    <div className="flex items-center gap-2 text-xs font-medium">
      <span className={clsx("h-1.5 w-3 rounded", INDICATOR_BG_COLORS[color])} />
      {children}
    </div>
  );
}

type FeatureSectionProps = {
  color: FeatureColor;
  featureName: string;
  title: string;
  description: string;
  cta: React.ReactNode;
  story?: {
    quote: CustomerQuote;
    href?: string;
  };
} & (
  | {
      /** One at a time, in a carousel. */
      features: Feature[];
      children?: never;
    }
  | {
      /** All at once, as `FeatureCells`. */
      children: React.ReactNode;
      features?: never;
    }
);

export function FeatureSection(props: FeatureSectionProps) {
  const { color, featureName, cta, title, description, story } = props;
  const [firstLine, ...rest] = description.split("\n");
  return (
    <section className="separator-b relative px-4">
      <Container className="border-x" noGutter>
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            <FeatureIndicator color={color}>{featureName}</FeatureIndicator>
            <SectionTitle>{title}</SectionTitle>
            <SectionDescription>
              <span className="after:content-['_'] md:block">{firstLine}</span>
              {...rest}
            </SectionDescription>
          </SectionHeaderTexts>
          {cta}
        </SectionHeader>
        {props.features ? (
          <FeaturesCarousel color={color} features={props.features} />
        ) : (
          <div className="border-b">{props.children}</div>
        )}
        <CustomerStory color={color} story={story} />
        <div className={clsx("h-12", story && "border-t")} />
      </Container>
    </section>
  );
}
