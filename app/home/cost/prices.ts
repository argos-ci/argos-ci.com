import {
  COMPETITORS,
  getArgosProPricing,
  getCompetitorPrice,
  type Usage,
} from "@/lib/pricing";

/** The months the homepage prices, shared with its markdown twin. */
export const SCENARIOS: { label: string; usage: Usage }[] = [
  {
    label: "Small team",
    usage: { screenshots: 25_000, storybookScreenshots: 10_000 },
  },
  {
    label: "Growing team",
    usage: { screenshots: 100_000, storybookScreenshots: 100_000 },
  },
  {
    label: "Large team",
    usage: { screenshots: 300_000, storybookScreenshots: 300_000 },
  },
];

/** Applitools is not one of them: it publishes no price per screenshot. */
const COMPARED = ["chromatic", "percy"] as const;

/** What a month costs on each tool, Argos first. */
export function getPrices(usage: Usage) {
  const argosPrice = getArgosProPricing(usage).price;
  return [
    { name: "Argos", note: "Pro", price: argosPrice, ratio: null },
    ...COMPARED.map((slug) => {
      const price = getCompetitorPrice(slug, usage);
      return {
        name: COMPETITORS[slug].name,
        note: COMPETITORS[slug].subtitle,
        price,
        ratio: formatRatio(price / argosPrice),
      };
    }),
  ];
}

/** "1.8×", "15×". */
function formatRatio(ratio: number) {
  return `${ratio.toFixed(ratio < 10 ? 1 : 0)}×`;
}
