import { Container } from "@/components/Container";
import { LocalDollar, LocalString } from "@/components/IntlFormat";
import { SectionHeader, SectionHeaderTexts } from "@/components/SectionHeader";
import { SectionDescription, SectionTitle } from "@/components/Typography";
import { CI_PROVIDERS, describeCiPrice } from "@/lib/ci-pricing";
import { ARGOS_PRO_FLAT_PRICE } from "@/lib/constants";

import { PRO_BREAK_EVEN } from "../cost";
import { MORE_SHARD_COUNT, SHARD_COUNT } from "../suite";
import { CiCostBars } from "./CiCostBars";

/** What the speed of balanced shards saves, on the CI the reader pays for. */
export function CiCost() {
  return (
    <section id="ci-cost" className="scroll-mt-24 border-b px-4">
      <Container noGutter className="border-x">
        <SectionHeader className="container-gutter">
          <SectionHeaderTexts>
            <SectionTitle>
              Pay for {SHARD_COUNT} machines, not {MORE_SHARD_COUNT}
            </SectionTitle>
            <SectionDescription className="max-w-2xl">
              Your CI provider bills every minute of every machine, and each one
              installs the project before its first test. Here is a month of
              this suite, as fast in both cases, on machines with 4 vCPU.
            </SectionDescription>
          </SectionHeaderTexts>
        </SectionHeader>
        <CiCostBars />
        <div className="grid border-t text-sm font-[450] text-low max-md:divide-y md:grid-cols-2 md:divide-x">
          <p className="px-4 py-6 sm:px-10">
            <strong className="font-semibold text-default">
              What isn&apos;t in these bars:
            </strong>{" "}
            the Pro plan, <LocalDollar value={ARGOS_PRO_FLAT_PRICE} /> a month
            with visual testing and deployments. On {PRO_BREAK_EVEN.provider},
            the saving alone pays for it from about{" "}
            <LocalString value={PRO_BREAK_EVEN.runCount} /> runs a month.
          </p>
          <p className="px-4 py-6 sm:px-10">
            <strong className="font-semibold text-default">
              Already on {SHARD_COUNT} machines?
            </strong>{" "}
            Keep them: your tests finish sooner, and your CI bill stays the
            same. The cheaper your machines and the faster they install, the
            more you gain in time rather than in money.
          </p>
        </div>
        <p className="border-t px-4 py-5 text-xs text-low sm:px-10">
          Published prices of Linux x64 machines with 4 vCPU, before the minutes
          your plan includes:{" "}
          {CI_PROVIDERS.map((provider, index) => (
            <span key={provider.name}>
              {index > 0 ? ", " : null}
              <a
                href={provider.source}
                className="underline underline-offset-2"
              >
                {provider.name}
              </a>{" "}
              ({describeCiPrice(provider)})
            </span>
          ))}
          . Jobs are counted by the second, unless the price says otherwise.
        </p>
      </Container>
    </section>
  );
}
