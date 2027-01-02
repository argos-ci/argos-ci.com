/**
 * The pages of /main-sitemap.xml (`app/main-sitemap.xml/route.ts`): every
 * page that no route sitemap lists. Blog posts, changelog entries and
 * customer stories have their own sitemaps, next to their routes.
 *
 * Each page lists its `sources`, the files its content comes from, relative
 * to the repository root (a folder covers everything in it). The sitemap
 * dates the page with the last commit on main that touched one of them
 * (`lib/git-history.ts`), so a page gets a new <lastmod> the day a change to
 * it is merged and keeps it across deploys that leave it alone. That is what
 * the daily IndexNow run submits (`scripts/indexnow.mjs`).
 *
 * List the page's own folder, its markdown twin and the data modules it
 * renders. Leave out shared layout (navbar, footer, call to action, trusted
 * by): a change there would date every page at once. `listing` pages show the
 * latest blog posts or changelog entries, which go live on their date without
 * a commit, so their date counts too.
 *
 * Keep this module dependency-free: tests read it without a build.
 * `tests/main-sitemap.spec.ts` checks that every source exists.
 */

type MainSitemapPage = {
  path: string;
  sources: readonly string[];
  listing?: "blog" | "changelog";
};

/** Argos prices, and the competitor prices quoted next to them. */
const PRICING_DATA = ["lib/constants.ts", "lib/pricing.ts"];

const COMPARE_TEMPLATE = [
  "app/compare/common.tsx",
  "app/compare/comparison-table.tsx",
  "app/compare/features.ts",
  "app/common/PricingSlider.tsx",
  ...PRICING_DATA,
];

const INTEGRATION_TEMPLATE = [
  "app/integrations/[slug]",
  "app/integrations/IntegrationPage.tsx",
  ...PRICING_DATA,
];

function pillarPage(slug: string): MainSitemapPage {
  return {
    path: `/${slug}`,
    sources: [`app/${slug}`, `app/markdown/${slug}.md`],
  };
}

function comparePage(slug: string): MainSitemapPage {
  return {
    path: `/compare/${slug}`,
    sources: [`app/compare/${slug}`, ...COMPARE_TEMPLATE],
  };
}

function integrationPage(slug: string): MainSitemapPage {
  return {
    path: `/integrations/${slug}`,
    sources: [`app/integrations/data/${slug}.tsx`, ...INTEGRATION_TEMPLATE],
  };
}

function legalPage(slug: string): MainSitemapPage {
  return {
    path: `/${slug}`,
    sources: [`app/${slug}`, `app/markdown/${slug}.mdx`],
  };
}

export const MAIN_SITEMAP_PAGES: readonly MainSitemapPage[] = [
  {
    path: "/",
    sources: [
      "app/homepage.tsx",
      "app/home",
      "app/markdown/home.md",
      "app/integrations/sdks.ts",
      // Its pricing section compares the four tools.
      "app/compare/applitools/comparison.ts",
      "app/compare/chromatic/comparison.ts",
      "app/compare/percy/comparison.ts",
      ...PRICING_DATA,
    ],
  },
  pillarPage("deploy"),
  pillarPage("diff"),
  pillarPage("review"),
  pillarPage("stabilize"),
  pillarPage("ai-agents"),
  pillarPage("media-sharing"),
  pillarPage("automations"),
  {
    path: "/test-balancing",
    sources: ["app/test-balancing", "lib/ci-pricing.ts", "lib/constants.ts"],
  },
  {
    path: "/integrations",
    sources: [
      "app/integrations/page.tsx",
      "app/integrations/integrations.ts",
      "app/integrations/sdks.ts",
    ],
  },
  integrationPage("playwright"),
  integrationPage("storybook"),
  integrationPage("vitest"),
  integrationPage("cypress"),
  {
    path: "/pricing",
    sources: ["app/pricing", "app/common/PricingSlider.tsx", ...PRICING_DATA],
  },
  { path: "/customers", sources: ["app/customers/page.tsx"] },
  comparePage("percy"),
  comparePage("applitools"),
  comparePage("chromatic"),
  comparePage("playwright"),
  comparePage("backstopjs"),
  comparePage("lost-pixel"),
  comparePage("happo"),
  {
    path: "/changelog",
    sources: ["app/changelog/page.tsx", "app/changelog/changelogs.tsx"],
    listing: "changelog",
  },
  {
    path: "/roadmap",
    sources: [
      "app/roadmap",
      "components/content-icons.ts",
      "lib/linear.ts",
      "lib/roadmap.ts",
      "lib/roadmap-shared.ts",
    ],
    listing: "changelog",
  },
  { path: "/about", sources: ["app/about"] },
  { path: "/community", sources: ["app/community"] },
  { path: "/contact", sources: ["app/contact"] },
  {
    path: "/blog",
    sources: ["app/blog/page.tsx", "app/blog/PostsList.tsx"],
    listing: "blog",
  },
  legalPage("privacy"),
  legalPage("terms"),
  legalPage("dpa"),
  { path: "/security", sources: ["app/security"] },
  { path: "/oss-friends", sources: ["app/oss-friends"] },
];
