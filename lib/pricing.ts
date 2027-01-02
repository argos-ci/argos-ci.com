import {
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_PRO_FLAT_SCREENSHOT_COUNT,
  ARGOS_SCREENSHOT_PRICE,
  ARGOS_STORYBOOK_SCREENSHOT_PRICE,
} from "./constants";

/**
 * Pricing arithmetic, shared by the pricing sliders, the homepage's cost
 * comparison, the compare pages' markdown and the WebMCP cost estimator so
 * every surface quotes the same number for the same usage.
 */

export type Usage = {
  /** Screenshots per month, Storybook excluded (media uploads included). */
  screenshots: number;
  /** Storybook screenshots per month, billed at their own rate. */
  storybookScreenshots: number;
};

/**
 * Screenshots billed above the allowance, by rate. The allowance absorbs
 * regular screenshots first, then Storybook ones.
 */
function computeAdditionalScreenshots(screenshots: {
  neutral: number;
  storybook: number;
  included: number;
}) {
  const storybookOverhead = Math.max(
    Math.min(screenshots.storybook, screenshots.included - screenshots.neutral),
    0,
  );
  return {
    neutral: Math.max(
      0,
      screenshots.neutral + storybookOverhead - screenshots.included,
    ),
    storybook: screenshots.storybook - storybookOverhead,
  };
}

/**
 * What the Pro plan costs for a usage, rounded down to the dollar, with the
 * extras it bills.
 */
export function getArgosProPricing(usage: Usage) {
  const extra = computeAdditionalScreenshots({
    neutral: usage.screenshots,
    storybook: usage.storybookScreenshots,
    included: ARGOS_PRO_FLAT_SCREENSHOT_COUNT,
  });
  return {
    price: Math.floor(
      extra.neutral * ARGOS_SCREENSHOT_PRICE +
        extra.storybook * ARGOS_STORYBOOK_SCREENSHOT_PRICE +
        ARGOS_PRO_FLAT_PRICE,
    ),
    extraScreenshots: extra.neutral,
    extraStorybookScreenshots: extra.storybook,
  };
}

/**
 * From this volume on, the sliders stop quoting a price and point to sales
 * for a custom plan.
 */
export const CUSTOM_PLAN_SCREENSHOT_COUNT = 1_000_000;

/** The share of Storybook snapshots we assume TurboSnap copies. */
export const TURBO_SNAP_SHARE = 0.8;
/** What Chromatic bills for a copied snapshot (chromatic.com/docs/billing). */
const TURBO_SNAP_WEIGHT = 0.2;

type Competitor = {
  name: string;
  /** The assumption behind the estimate, shown next to the name. */
  subtitle?: string;
  /** The pricing page the numbers were read from. */
  source: string;
  /** When they were last checked (YYYY-MM-DD). */
  checkedAt: string;
  /** Published tiers: a flat price with an included volume. */
  tiers: { screenshots: number; price: number }[];
  /**
   * Price of a screenshot past the included volume, by total volume: `upTo`
   * is the last screenshot of the month billed at that price.
   */
  rates: { upTo: number; price: number }[];
  /** How many billed screenshots a Storybook screenshot counts as. */
  storybookWeight: number;
};

/**
 * The competitors whose published prices the homepage and compare pages
 * estimate against, as read on `source` at `checkedAt`. Re-check them before
 * changing anything here, and say where they come from wherever they show.
 */
export const COMPETITORS = {
  percy: {
    name: "Percy",
    subtitle: "Desktop, yearly",
    // The plans are on BrowserStack's main pricing page, not the old
    // browserstack.com/percy/pricing (a 404): grep the raw HTML for
    // "screenshots/month", summaries of that page drop the plan cards.
    source: "https://www.browserstack.com/pricing?product=percy",
    checkedAt: "2027-01-02",
    // The Desktop plan billed annually ($249 and $549 month to month).
    tiers: [
      { screenshots: 10_000, price: 199 },
      { screenshots: 25_000, price: 449 },
    ],
    rates: [{ upTo: Infinity, price: 0.036 }],
    // Percy counts each browser × width a snapshot renders in as one
    // screenshot, Storybook included.
    storybookWeight: 1,
  },
  chromatic: {
    name: "Chromatic",
    subtitle: `${TURBO_SNAP_SHARE * 100}% TurboSnap`,
    source: "https://www.chromatic.com/pricing",
    checkedAt: "2027-01-02",
    tiers: [
      { screenshots: 35_000, price: 179 },
      { screenshots: 85_000, price: 399 },
    ],
    rates: [{ upTo: Infinity, price: 0.008 }],
    // The allowance is in billed snapshots, and a copied one counts as 0.2.
    storybookWeight:
      1 - TURBO_SNAP_SHARE + TURBO_SNAP_SHARE * TURBO_SNAP_WEIGHT,
  },
  happo: {
    name: "Happo",
    subtitle: "One browser",
    source: "https://happo.io/pricing",
    checkedAt: "2027-01-02",
    // Pay as you go (no monthly fee, 5,000 free), Team, Pro and Enterprise,
    // billed monthly. An extra snapshot costs the same on every plan.
    tiers: [
      { screenshots: 5_000, price: 0 },
      { screenshots: 66_000, price: 199 },
      { screenshots: 300_000, price: 599 },
      { screenshots: 1_000_000, price: 1499 },
    ],
    rates: [
      { upTo: 66_000, price: 0.004 },
      { upTo: 300_000, price: 0.003 },
      { upTo: 1_000_000, price: 0.002 },
      { upTo: Infinity, price: 0.0015 },
    ],
    storybookWeight: 1,
  },
} satisfies Record<string, Competitor>;

/** "January 2027", the same on the server and in every browser. */
export function formatCheckedAt(checkedAt: string) {
  return new Date(`${checkedAt}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export type CompetitorSlug = keyof typeof COMPETITORS;

export function isCompetitorSlug(slug: string): slug is CompetitorSlug {
  return slug in COMPETITORS;
}

/** The price of the screenshots between `included` and `billed`. */
function getExtraPrice(
  rates: Competitor["rates"],
  included: number,
  billed: number,
) {
  let from = included;
  let price = 0;
  for (const rate of rates) {
    const to = Math.min(rate.upTo, billed);
    if (to > from) {
      price += (to - from) * rate.price;
      from = to;
    }
  }
  return price;
}

/**
 * The cheapest of a competitor's tiers for a usage, rounded down to the
 * dollar.
 */
export function getCompetitorPrice(slug: CompetitorSlug, usage: Usage) {
  const competitor: Competitor = COMPETITORS[slug];
  // Rounded: the weight is a fraction, and a snapshot is billed whole.
  const billed = Math.round(
    usage.screenshots + usage.storybookScreenshots * competitor.storybookWeight,
  );
  return Math.min(
    ...competitor.tiers.map((tier) => {
      const price =
        tier.price + getExtraPrice(competitor.rates, tier.screenshots, billed);
      // To the cent first: 175,000 × 0.036 is 6,299.999… in floating point.
      return Math.floor(Math.round(price * 100) / 100);
    }),
  );
}
