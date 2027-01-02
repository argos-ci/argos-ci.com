import { comparison as applitools } from "@/app/compare/applitools/comparison";
import { comparison as chromatic } from "@/app/compare/chromatic/comparison";
import { FEATURE_DEFINITIONS, type Features } from "@/app/compare/features";
import { comparison as percy } from "@/app/compare/percy/comparison";
import { ARGOS_SCREENSHOT_PRICE } from "@/lib/constants";
import { COMPETITORS, isCompetitorSlug, TURBO_SNAP_SHARE } from "@/lib/pricing";

/** The tools the homepage compares Argos with, in column order. */
export const MATRIX_COMPARISONS = [chromatic, percy, applitools];

/** The pages the prices were read from, and when. */
export const PRICE_SOURCES = MATRIX_COMPARISONS.map(
  ({ slug, name, sources, checkedAt }) =>
    isCompetitorSlug(slug)
      ? COMPETITORS[slug]
      : { name, source: sources[0]?.href, checkedAt },
);

/** What the estimates assume, and who can be cheaper: Happo, linked after it. */
export const PRICE_CAVEATS = `Chromatic assumes ${TURBO_SNAP_SHARE * 100}% of Storybook snapshots are TurboSnap copies, Percy its Desktop plan billed yearly. Happo, not shown here, can cost less under 30,000 screenshots a month or over 200,000:`;

/** The rows of the compare pages that tell the four tools apart. */
const FEATURES: (keyof Features)[] = [
  "collaborativeReviews",
  "agentReady",
  "snapshotTesting",
  "deployments",
  "playwrightDebugging",
  "spendManagement",
  "openSource",
];

const NOT_PUBLISHED = "Not published";

type MatrixRow = {
  title: string;
  description: string;
  href?: string;
  /** Argos, then `MATRIX_COMPARISONS`. */
  cells: string[];
};

function getFeatureRow(key: keyof Features): MatrixRow {
  const definition = FEATURE_DEFINITIONS.find((item) => item.key === key);
  if (!definition) {
    throw new Error(`Unknown feature ${key}`);
  }
  return {
    title: definition.title,
    description: definition.description,
    href: definition.href,
    cells: [
      // Argos's own answer is the same on every compare page.
      chromatic.features[key]?.argos,
      ...MATRIX_COMPARISONS.map(
        (comparison) => comparison.features[key]?.competitor,
      ),
    ].map((cell) => cell ?? NOT_PUBLISHED),
  };
}

/**
 * What each tool costs and does, from the same data as the compare pages.
 * Shared by the homepage's table and its markdown twin.
 */
export const MATRIX_ROWS: MatrixRow[] = [
  getFeatureRow("pricing"),
  {
    title: "Extra screenshot",
    description: "Past what the plan includes",
    cells: [
      `$${ARGOS_SCREENSHOT_PRICE}`,
      ...MATRIX_COMPARISONS.map(({ slug }) =>
        isCompetitorSlug(slug)
          ? `$${COMPETITORS[slug].rates[0].price}`
          : NOT_PUBLISHED,
      ),
    ],
  },
  ...FEATURES.map(getFeatureRow),
];
