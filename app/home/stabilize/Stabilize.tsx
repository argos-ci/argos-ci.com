import { BugPlayIcon, FlagOffIcon, WavesIcon } from "lucide-react";
import Link from "next/link";

import { pivotAlexQuote } from "@/app/assets/customers/library/pivot";
import { Button } from "@/components/Button";
import { FeatureSection } from "@/components/feature-section/FeatureSection";

import { FlakyIndicator } from "./features/FlakyIndicator";
import { IgnoreChanges } from "./features/IgnoreChanges";
import { PlaywrightTrace } from "./features/PlaywrightTrace";

export function Stabilize() {
  return (
    <FeatureSection
      features={[
        {
          key: "flaky-indicator",
          icon: <WavesIcon />,
          title: "A flaky badge on every change",
          text: "A real change, or a test that flakes again? Every changed test shows how flaky it has been on your auto-approved builds, and links to its full history.",
          main: <FlakyIndicator />,
          hint: "Select a test",
          href: "/stabilize",
        },
        {
          key: "ignore-changes",
          icon: <FlagOffIcon />,
          title: "Ignore noise, keep signal",
          text: "Ignore a recurring change in one click, or let Argos do it once it has come back enough times. Only that exact change is ignored: a new regression still shows up.",
          main: <IgnoreChanges />,
          hint: "Ignore the change, or bring it back",
          href: "/stabilize",
        },
        {
          key: "trace",
          icon: <BugPlayIcon />,
          title: "Debug from the trace",
          text: "When a Playwright test fails, its trace and its screenshot are in the build, for every attempt. Replay the failure in Argos, with no artifact to download.",
          main: <PlaywrightTrace />,
          hint: "Move along the film strip",
          href: "/stabilize#debug",
        },
      ]}
      color="amber"
      featureName="Stabilize"
      title="Kill flakes and debug failures"
      description={`Argos scores how flaky each test is, and stays quiet about changes that keep coming back.\nWhen a test fails, you have what you need to find out why.`}
      story={{
        quote: pivotAlexQuote,
      }}
      cta={
        <Button variant="outline" asChild>
          <Link href="/stabilize">Explore Stabilize</Link>
        </Button>
      }
    />
  );
}
