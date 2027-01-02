import Link from "next/link";

import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FeatureIndicator } from "@/components/feature-section/FeatureSection";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";
import {
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_PRO_FLAT_SCREENSHOT_COUNT,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_SCREENSHOT_PRICE,
  ARGOS_STORYBOOK_SCREENSHOT_PRICE,
} from "@/lib/constants";
import { formatCheckedAt } from "@/lib/pricing";

import { FeatureMatrix } from "./FeatureMatrix";
import { PRICE_CAVEATS, PRICE_SOURCES } from "./matrix";
import { PriceBars } from "./PriceBars";

/** The price first, then what it buys, against the same three tools. */
export function Cost() {
  return (
    <section id="pricing" className="separator-b relative px-4">
      <Container noGutter className="border-x">
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            <FeatureIndicator color="violet">Pricing</FeatureIndicator>
            <SectionTitle>Costs less. Does more.</SectionTitle>
            <SectionDescription>
              ${ARGOS_PRO_FLAT_PRICE} a month for{" "}
              {ARGOS_PRO_FLAT_SCREENSHOT_COUNT.toLocaleString("en-US")}{" "}
              screenshots and your whole team, then ${ARGOS_SCREENSHOT_PRICE}{" "}
              each, or ${ARGOS_STORYBOOK_SCREENSHOT_PRICE} from Storybook.{" "}
              <Link
                href="/docs/learn/test-balancing"
                className="underline underline-offset-4 hover:text-default"
              >
                Test balancing
              </Link>{" "}
              is included, with{" "}
              {ARGOS_PRO_TEST_MINUTE_COUNT.toLocaleString("en-US")} test minutes
              a month. Free for individual developers.
            </SectionDescription>
          </SectionHeaderTexts>
          <Button variant="outline" asChild>
            <Link href="/pricing">Explore Pricing</Link>
          </Button>
        </SectionHeader>
        <PriceBars />
        <FeatureMatrix />
        <p className="border-t container-gutter py-5 text-xs text-low">
          Published prices:{" "}
          {PRICE_SOURCES.map(({ name, source, checkedAt }, index) => (
            <span key={name}>
              {index > 0 ? ", " : null}
              <a href={source} className="underline underline-offset-2">
                {name}
              </a>{" "}
              ({formatCheckedAt(checkedAt)})
            </span>
          ))}
          . {PRICE_CAVEATS}{" "}
          <Link href="/compare/happo" className="underline underline-offset-2">
            compare with Happo
          </Link>
          .
        </p>
        <div className="h-12 border-t" />
      </Container>
    </section>
  );
}
