import clsx from "clsx";
import { ArrowRightIcon } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/Button";
import { CallToActionSection } from "@/components/CallToActionSection";
import { Container } from "@/components/Container";
import { FullPageGrid } from "@/components/FullPageGrid";
import {
  Hero,
  HeroActions,
  HeroDescription,
  HeroHeading,
} from "@/components/Hero";
import { ThemeImage } from "@/components/ThemeImage";
import { getMetadata } from "@/lib/metadata";

import { apify } from "../assets/customers/library/apify";
import { attio } from "../assets/customers/library/attio";
import { brilliant } from "../assets/customers/library/brilliant";
import { businessInsider } from "../assets/customers/library/business-insider";
import { clickhouse } from "../assets/customers/library/clickhouse";
import { customInk } from "../assets/customers/library/custom-ink";
import { doctolib } from "../assets/customers/library/doctolib";
import { finvizGintnerQuote } from "../assets/customers/library/finviz";
import { furtherAi } from "../assets/customers/library/further-ai";
import { gitbookQuote } from "../assets/customers/library/gitbook";
import { google } from "../assets/customers/library/google";
import { khanAcademy } from "../assets/customers/library/khan-academy";
import { leMondeQuote } from "../assets/customers/library/le-monde";
import { loancrate } from "../assets/customers/library/loancrate";
import { mermaidQuote } from "../assets/customers/library/mermaid";
import { meta } from "../assets/customers/library/meta";
import { muiQuote } from "../assets/customers/library/mui";
import { nabla } from "../assets/customers/library/nabla";
import { pivotQuote } from "../assets/customers/library/pivot";
import { planable } from "../assets/customers/library/planable";
import { pydantic } from "../assets/customers/library/pydantic";
import { qonto } from "../assets/customers/library/qonto";
import { redBull } from "../assets/customers/library/red-bull";
import { redVentures } from "../assets/customers/library/red-ventures";
import { redis } from "../assets/customers/library/redis";
import { stepful } from "../assets/customers/library/stepful";
import { theEconomist } from "../assets/customers/library/the-economist";
import { whimsical } from "../assets/customers/library/whimsical";
import { xing } from "../assets/customers/library/xing";
import { yotpo } from "../assets/customers/library/yotpo";
import type { CustomerCompany, CustomerQuote } from "../assets/customers/types";
import { trackDemoClick, trackSignupClick } from "../google-ads";

export const metadata: Metadata = getMetadata({
  title: "Customers",
  ogTitle: "Teams that trust Argos",
  subtitle: "Meet the teams that trust Argos for their frontend testing.",
  description: "Meet the teams that trust Argos for their frontend testing.",
  pathname: "/customers",
});

type Cell =
  | { type: "logo"; company: CustomerCompany }
  | { type: "quote"; quote: CustomerQuote };

// Four columns on desktop, two on mobile; a quote spans two. Keep the cell
// count a multiple of four (a quote counts twice) so no row is left with holes.
const CELLS: Cell[] = [
  { type: "logo", company: google },
  { type: "logo", company: meta },
  { type: "quote", quote: gitbookQuote },
  { type: "quote", quote: muiQuote },
  { type: "logo", company: qonto },
  { type: "logo", company: redBull },
  { type: "logo", company: theEconomist },
  { type: "logo", company: khanAcademy },
  { type: "logo", company: clickhouse },
  { type: "logo", company: attio },
  { type: "quote", quote: mermaidQuote },
  { type: "quote", quote: leMondeQuote },
  { type: "logo", company: doctolib },
  { type: "logo", company: xing },
  { type: "logo", company: pydantic },
  { type: "logo", company: redVentures },
  { type: "quote", quote: pivotQuote },
  { type: "logo", company: businessInsider },
  { type: "logo", company: planable },
  { type: "logo", company: loancrate },
  { type: "logo", company: stepful },
  { type: "quote", quote: finvizGintnerQuote },
  { type: "logo", company: furtherAi },
  { type: "logo", company: brilliant },
  { type: "logo", company: whimsical },
  { type: "logo", company: apify },
  { type: "logo", company: customInk },
  { type: "logo", company: yotpo },
  { type: "logo", company: redis },
  { type: "logo", company: nabla },
];

export default function Page() {
  return (
    <>
      <div className="overflow-hidden border-b px-4">
        <Container className="relative py-16 md:h-90 md:py-24">
          <FullPageGrid height="h-200 md:h-90" />
          <Hero className="relative">
            <HeroHeading>Meet our customers</HeroHeading>
            <HeroDescription>
              From fast-moving startups to large enterprises, teams use Argos to
              catch every change and ship UI with confidence.
            </HeroDescription>
            <HeroActions>
              <Button size="large" asChild>
                <Link
                  href="https://app.argos-ci.com/signup"
                  onClick={trackSignupClick}
                >
                  Make the switch
                </Link>
              </Button>
              <Button size="large" variant="outline" asChild>
                <Link href="https://cal.com/gregberge" onClick={trackDemoClick}>
                  Get a demo
                </Link>
              </Button>
            </HeroActions>
          </Hero>
        </Container>
      </div>
      <section className="border-b px-4">
        <Container noGutter className="border-x">
          <div className="grid grid-flow-row-dense grid-cols-2 gap-px bg-(--neutral-6) md:grid-cols-4">
            {CELLS.map((cell, index) =>
              cell.type === "logo" ? (
                <LogoCell key={index} company={cell.company} />
              ) : (
                <QuoteCell key={index} quote={cell.quote} />
              ),
            )}
          </div>
        </Container>
      </section>
      <CallToActionSection />
    </>
  );
}

function CellLink(props: {
  company: CustomerCompany;
  className: string;
  children: React.ReactNode;
}) {
  const { company, className, children } = props;
  const href = company.storyUrl ?? company.url;
  if (!href) {
    // A customer without a URL or story renders as a plain cell.
    return <div className={className}>{children}</div>;
  }
  return (
    <Link
      href={href}
      target={company.storyUrl ? undefined : "_blank"}
      className={clsx(
        className,
        "transition duration-200 hover:bg-(--neutral-3)",
      )}
    >
      {children}
    </Link>
  );
}

function LogoCell(props: { company: CustomerCompany }) {
  const { company } = props;
  return (
    <CellLink
      company={company}
      className="flex items-center justify-center bg-app p-8"
    >
      <ThemeImage
        src={company.logo["140x48"]}
        alt={company.name}
        className="h-9 w-auto md:h-11"
      />
    </CellLink>
  );
}

function QuoteCell(props: { quote: CustomerQuote }) {
  const { quote } = props;
  return (
    <CellLink
      company={quote.company}
      className="group col-span-2 flex flex-col gap-6 bg-app p-6 md:p-8"
    >
      <ThemeImage
        src={quote.company.logo.adjusted}
        alt={quote.company.name}
        className="h-6 w-auto self-start"
      />
      <p className="[&_strong]:font-semibold">{quote.text}</p>
      <div className="mt-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ThemeImage
            src={quote.author.avatar}
            className="size-8 rounded-full border"
            alt=""
          />
          <div>
            <div className="text-sm font-medium">{quote.author.name}</div>
            <div className="text-xs font-medium text-low">
              {quote.author.title}
            </div>
          </div>
        </div>
        <div
          className={clsx(
            "rounded-full border p-2 transition duration-200",
            "group-hover:translate-x-1 group-hover:scale-105",
          )}
        >
          <ArrowRightIcon className="size-4" strokeWidth={1.25} />
        </div>
      </div>
    </CellLink>
  );
}
