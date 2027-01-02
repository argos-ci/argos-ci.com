import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import {
  cypress,
  playwright,
  storybook,
  vitest,
} from "@/app/assets/brands/library";
import type { Brand } from "@/app/assets/brands/types";
import { FIRST_SNAPSHOTS, OTHER_SDKS } from "@/app/integrations/sdks";
import type { IntegrationSlug } from "@/app/integrations/types";
import { CheckRow } from "@/app/review/features/GitHubChecks";
import { Button } from "@/components/Button";
import { CodeBlock } from "@/components/CodeBlock";
import { Container } from "@/components/Container";
import { CopyCommand } from "@/components/CopyCommand";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { Terminal } from "@/components/Terminal";
import { ThemeImage } from "@/components/ThemeImage";
import { SectionDescription, SectionTitle } from "@/components/Typography";

import { SdkTabs } from "./SdkTabs";

/** The SDKs with a page of their own, in the order the site lists them. */
const SDKS: { slug: IntegrationSlug; brand: Brand }[] = [
  { slug: "playwright", brand: playwright },
  { slug: "storybook", brand: storybook },
  { slug: "vitest", brand: vitest },
  { slug: "cypress", brand: cypress },
];

/** The first snapshot, from the install to the check on the pull request. */
export function GetStarted() {
  return (
    <section className="separator-b relative px-4">
      {/* Six cells for the text, twelve for the steps. */}
      <Container
        noGutter
        className="grid border-x lg:grid-cols-[calc(--spacing(90)-1px)_minmax(0,1fr)]"
      >
        <div className="flex flex-col justify-between max-lg:border-b">
          <SectionHeader className="container-gutter lg:pr-6!">
            <SectionHeaderTexts>
              <SectionTitle>Add your first snapshot in seconds</SectionTitle>
              <SectionDescription>
                Argos plugs into the tests you already have. Install the SDK,
                take a screenshot, and review it on the pull request.
              </SectionDescription>
            </SectionHeaderTexts>
            <Button variant="outline" asChild>
              <Link href="/integrations">Explore all integrations</Link>
            </Button>
          </SectionHeader>
          <ul className="divide-y border-t max-lg:hidden">
            {OTHER_SDKS.map((sdk) => (
              <li key={sdk.href}>
                <Link
                  href={sdk.href}
                  className="group flex h-15 items-center justify-between pr-6 pl-10 text-sm font-medium text-low transition hover:bg-subtle hover:text-default"
                >
                  {sdk.name}
                  <ArrowRightIcon
                    aria-hidden
                    className="size-4 transition group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:border-l">
          <SdkTabs
            tabs={SDKS.map(({ slug, brand }) => ({
              key: slug,
              label: (
                <>
                  <ThemeImage src={brand.logo} alt="" className="size-8" />
                  <span className="text-xs font-semibold sm:text-sm">
                    {brand.name}
                  </span>
                </>
              ),
              panel: <Steps slug={slug} name={brand.name} />,
            }))}
          />
        </div>
      </Container>
    </section>
  );
}

function Steps(props: { slug: IntegrationSlug; name: string }) {
  const { slug, name } = props;
  const { install, filename, lang, code } = FIRST_SNAPSHOTS[slug];
  return (
    <ol className="flex h-full flex-col divide-y">
      <Step index={1} title="Install the SDK">
        <CopyCommand command={install} />
      </Step>
      <Step index={2} title="Take a screenshot" className="grow">
        <Terminal title={filename} className="max-w-none">
          <CodeBlock
            code={highlightCapture(code)}
            lang={lang}
            className="text-xxs sm:text-xs [&_.highlighted]:bg-linear-to-r [&_.highlighted]:from-(--primary-4) [&_.highlighted]:to-transparent [&_pre]:overflow-x-auto"
          />
        </Terminal>
      </Step>
      <Step index={3} title="Open a pull request">
        <CheckRow
          title="argos"
          description="2 changed — waiting for your decision"
          status="fail"
          provider="argos"
        />
        <Link
          href={`/integrations/${slug}`}
          className="group mt-5 inline-flex items-center gap-1 text-sm font-medium text-(--primary-11)"
        >
          Set up Argos with {name}
          <ArrowRightIcon
            aria-hidden
            className="size-4 transition group-hover:translate-x-0.5"
          />
        </Link>
      </Step>
    </ol>
  );
}

/** A step, its number in a cell of its own. */
function Step(props: {
  index: number;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { index, title, className, children } = props;
  return (
    <li className={className}>
      <div className="grid h-full grid-cols-[--spacing(10)_minmax(0,1fr)] sm:grid-cols-[calc(--spacing(15)-1px)_minmax(0,1fr)]">
        <span
          aria-hidden
          className="border-r pt-5 text-center font-mono text-sm text-low"
        >
          {index}
        </span>
        <div className="p-4 pt-5 sm:px-6 sm:pb-6">
          <h3 className="mb-3 text-sm font-semibold">{title}</h3>
          {children}
        </div>
      </div>
    </li>
  );
}

/** Marks the line that takes the screenshots, for the code highlighter. */
function highlightCapture(code: string) {
  return code.replace(
    /^.*(?:argosScreenshot|argosVitestPlugin)\(.*$/m,
    "$& // [!code highlight]",
  );
}
