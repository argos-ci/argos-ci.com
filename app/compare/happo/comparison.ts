import {
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_SCREENSHOT_PRICE,
  ARGOS_STORYBOOK_SCREENSHOT_PRICE,
} from "@/lib/constants";
import { COMPETITORS, formatCheckedAt } from "@/lib/pricing";

import type { Comparison } from "../features";

export const comparison: Comparison = {
  slug: "happo",
  name: "Happo",
  fullName: "Happo",
  title: "Happo vs Argos",
  description:
    "Choose Argos if you want the diff to show what your test rendered, text diffs and previews next to it, and open-source code for the whole platform. Choose Happo if you need every component rendered in several browsers on each run, without running them yourself.",
  features: {
    pricing: {
      argos: `$${ARGOS_PRO_FLAT_PRICE}/mo`,
      competitor: "Pay as you go, or $199/mo",
    },
    snapshotTesting: { argos: "✔️", competitor: "❌" },
    openSource: { argos: "✔️", competitor: "Client only (MIT)" },
  },
  additionalFeatures: [
    {
      title: "Where screenshots are rendered",
      description: "The browser that produces the image",
      argos: "Your CI browser, during the test",
      competitor: "Happo's servers, in each target browser",
    },
    {
      title: "Browsers",
      description: "Which browsers the plan covers",
      argos: "The ones your tests run in",
      competitor: "Chrome, Firefox, Safari and Edge, on every plan",
    },
    {
      title: "Integrations",
      description: "What you can capture from",
      href: "/integrations",
      argos: "Playwright, Storybook, Vitest, Cypress, CLI",
      competitor: "Storybook, Playwright, Vitest, Cypress, pages",
    },
    {
      title: "Extra snapshot",
      description: "Price beyond the plan",
      href: "/pricing",
      argos: `$${ARGOS_SCREENSHOT_PRICE} ($${ARGOS_STORYBOOK_SCREENSHOT_PRICE} Storybook)`,
      competitor: "$0.004, $0.003 past 66,000, $0.002 past 300,000",
    },
  ],
  pricingNote: `Happo prices from happo.io/pricing (checked ${formatCheckedAt(COMPETITORS.happo.checkedAt)}): 5,000 free snapshots a month then pay as you go, or Team at $199/month for 66,000, Pro at $599 for 300,000 and Enterprise from $1,499, billed monthly. The estimate takes the cheapest. Happo counts one snapshot per component variant and browser; the estimate assumes one browser.`,
  chooseArgos: [
    "You want the diff to show exactly what your test rendered, captured in your own CI browser.",
    `Your screenshots come from Storybook: an extra one costs $${ARGOS_STORYBOOK_SCREENSHOT_PRICE}, against $0.002 to $0.004 on Happo up to a million a month.`,
    "You want text diffs of JSON, Markdown or HTML next to your screenshots.",
    "You want preview deployments of your Storybook or static site.",
    "You want open-source code for the whole platform, not only the client.",
  ],
  chooseCompetitor: [
    "You need Safari or Edge renders on every run without running those browsers in CI.",
    "You take fewer than 30,000 screenshots a month in one browser, where paying as you go costs less, or more than 200,000 outside Storybook, where its plans do.",
    "You want accessibility testing in the same tool.",
    "You want one snapshot rendered in several browsers from a single upload.",
  ],
  sources: [
    { label: "Happo pricing", href: "https://happo.io/pricing" },
    {
      label: "Happo getting started",
      href: "https://docs.happo.io/docs/getting-started",
    },
    { label: "happo on npm", href: "https://www.npmjs.com/package/happo" },
  ],
  checkedAt: "2027-01-02",
};
