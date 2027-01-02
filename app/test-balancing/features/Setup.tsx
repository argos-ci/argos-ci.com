import { playwright, storybook, vitest } from "@/app/assets/brands/library";
import { Button } from "@/components/Button";
import { Code } from "@/components/Code";
import { CodeBlock } from "@/components/CodeBlock";
import { Container } from "@/components/Container";
import { CopyCommand } from "@/components/CopyCommand";
import { FrameworkTabs } from "@/components/FrameworkTabs";
import { Link } from "@/components/Link";
import { NumberedStep } from "@/components/NumberedStep";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { Terminal } from "@/components/Terminal";
import { ThemeImage } from "@/components/ThemeImage";
import { SectionDescription, SectionTitle } from "@/components/Typography";

import { BALANCING_CONFIGS } from "../configs";

const BRANDS = { playwright, vitest, storybook };

/** From the option to the first balanced run, per framework. */
export function Setup() {
  return (
    <section className="border-b px-4">
      {/* Six cells for the text, twelve for the steps. */}
      <Container
        noGutter
        className="grid border-x lg:grid-cols-[calc(--spacing(90)-1px)_minmax(0,1fr)]"
      >
        <SectionHeader className="container-gutter max-lg:border-b lg:pr-6!">
          <SectionHeaderTexts>
            <SectionTitle>One option, and your CI stays as it is</SectionTitle>
            <SectionDescription>
              Same jobs, same number of shards, same commands. It works for any
              test these frameworks run, with or without screenshots.
            </SectionDescription>
          </SectionHeaderTexts>
          <Button variant="outline" asChild>
            <Link href="/docs/learn/test-balancing/balance-shards">
              Read the guide
            </Link>
          </Button>
        </SectionHeader>
        <div className="min-w-0 lg:border-l">
          <FrameworkTabs
            label="Test framework"
            tabs={BALANCING_CONFIGS.map((config) => ({
              key: config.key,
              label: (
                <>
                  <ThemeImage
                    src={BRANDS[config.key].logo}
                    alt=""
                    className="size-8"
                  />
                  <span className="text-xs font-semibold sm:text-sm">
                    {config.name}
                  </span>
                </>
              ),
              panel: (
                <ol className="flex h-full flex-col divide-y">
                  <NumberedStep
                    index={1}
                    title="Turn on balancing"
                    className="grow"
                  >
                    <Terminal title={config.filename} className="max-w-none">
                      <CodeBlock
                        code={config.code.replace(
                          "balancing: true,",
                          "$& // [!code highlight]",
                        )}
                        lang={config.lang}
                        className="text-xxs sm:text-xs [&_.highlighted]:bg-linear-to-r [&_.highlighted]:from-(--primary-4) [&_.highlighted]:to-transparent [&_pre]:overflow-x-auto"
                      />
                    </Terminal>
                    <p className="mt-3 text-xs text-low">
                      Needs {config.requirements}.
                    </p>
                  </NumberedStep>
                  <NumberedStep index={2} title="Keep your shards">
                    <CopyCommand command={config.command} />
                  </NumberedStep>
                  <NumberedStep index={3} title="Push twice">
                    <p className="max-w-lg text-sm text-low">
                      The first run tells Argos how long each test takes, and{" "}
                      <Code>--shard</Code> still splits by count. From the next
                      commit, your shards finish together.
                    </p>
                  </NumberedStep>
                </ol>
              ),
            }))}
          />
        </div>
      </Container>
    </section>
  );
}
