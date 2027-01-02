import Link from "next/link";

import { mermaidSnapshotQuote } from "@/app/assets/customers/library/mermaid";
import { Stabilization } from "@/app/diff/features/Stabilization";
import { Button } from "@/components/Button";
import {
  FeatureCell,
  FeatureCells,
} from "@/components/feature-section/FeatureCells";
import { FeatureSection } from "@/components/feature-section/FeatureSection";

import { ChangedWords } from "./features/ChangedWords";
import { FileDiff } from "./features/FileDiff";
import { IrisEngine, LayoutShift } from "./features/Iris";

/** The anchors of the docs page that explains the diff, iris included. */
const DIFF_DOCS =
  "/docs/learn/platform-fundamentals/how-argos-detects-visual-differences";

/**
 * What most visitors come for, so nothing is behind a tab: iris and the two
 * things only it does, then what it compares.
 */
export function Diff() {
  return (
    <FeatureSection
      color="blue"
      featureName="Diff"
      title="See exactly what changed"
      description={`Every pull request against its baseline, pixel for pixel or line by line.\niris, our open-source diff engine, lines up what only moved and points at the words that differ.`}
      story={{
        quote: mermaidSnapshotQuote,
        href: "/customers/mermaid",
      }}
      cta={
        <Button variant="outline" asChild>
          <Link href="/diff">Explore Diff</Link>
        </Button>
      }
    >
      <FeatureCells cols={3}>
        <FeatureCell
          color="blue"
          title="Powered by iris"
          text="The same two screenshots always give the same diff. iris compares pixels, as sensitively as you set it: no AI decides what counts as a change."
          href="/diff#screenshots"
        >
          <IrisEngine />
        </FeatureCell>
        <FeatureCell
          color="blue"
          title="Layout shifts, lined up"
          text="A new banner pushes the whole page down. iris finds what only moved and lines the two screenshots up, so the banner is the one change you see."
          href={`${DIFF_DOCS}#layout-shifts`}
        >
          <LayoutShift />
        </FeatureCell>
        <FeatureCell
          color="blue"
          title="Changed words, highlighted"
          text="When a text changes, iris picks out the words: red for the ones that are gone, green for the new ones. You read a new price without looking for it."
          href={`${DIFF_DOCS}#changed-words`}
        >
          <ChangedWords />
        </FeatureCell>
      </FeatureCells>
      <FeatureCells cols={2}>
        <FeatureCell
          color="blue"
          title="No noise to sort through"
          text="Before it captures, the SDK waits for fonts and images, hides carets and scrollbars and pauses GIFs. What reaches your review is a real change."
          href="/diff#screenshots"
        >
          <Stabilization />
        </FeatureCell>
        <FeatureCell
          color="blue"
          title="Any file, not just pixels"
          text="Markdown, JSON, YAML, HTML, CSS, JavaScript and ARIA snapshots, diffed line by line in the same build as your screenshots."
          href="/diff#any-file"
        >
          <FileDiff />
        </FeatureCell>
      </FeatureCells>
    </FeatureSection>
  );
}
