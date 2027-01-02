import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { createProcessor } from "@mdx-js/mdx";
import * as matter from "gray-matter";
import remarkGfm from "remark-gfm";

import { AI_AGENTS_QUESTIONS } from "@/app/ai-agents/faq";
import { AUTOMATIONS_QUESTIONS } from "@/app/automations/faq";
import { COMPARISONS } from "@/app/compare/comparisons";
import {
  ADDITIONAL_FEATURES_AFTER,
  type CompareSlug,
  type Comparison,
  FEATURE_DEFINITIONS,
} from "@/app/compare/features";
import { DEPLOY_QUESTIONS } from "@/app/deploy/faq";
import { DIFF_QUESTIONS } from "@/app/diff/faq";
import {
  MATRIX_COMPARISONS,
  MATRIX_ROWS,
  PRICE_CAVEATS,
  PRICE_SOURCES,
} from "@/app/home/cost/matrix";
import { getPrices, SCENARIOS } from "@/app/home/cost/prices";
import { INTEGRATIONS } from "@/app/integrations/integrations";
import { OTHER_SDKS } from "@/app/integrations/sdks";
import {
  type IntegrationSlug,
  isIntegrationSlug,
} from "@/app/integrations/types";
import { MEDIA_SHARING_QUESTIONS } from "@/app/media-sharing/faq";
import { PRICING_QUESTIONS } from "@/app/pricing/PricingFaq";
import { REVIEW_QUESTIONS } from "@/app/review/faq";
import { GDPR_FEATURES, GDPR_RIGHTS } from "@/app/security/gdpr-features";
import {
  AUDIT_LOG_HIGHLIGHTS,
  SECURITY_HIGHLIGHTS,
} from "@/app/security/security-controls";
import { SECURITY_QUESTIONS } from "@/app/security/security-faq";
import { STABILIZE_QUESTIONS } from "@/app/stabilize/faq";
import {
  BALANCING_AGENT_COMMANDS,
  BALANCING_CONFIGS,
} from "@/app/test-balancing/configs";
import {
  DEFAULT_RUN_COUNT,
  getCiCosts,
  PRO_BREAK_EVEN,
} from "@/app/test-balancing/cost";
import { TEST_BALANCING_QUESTIONS } from "@/app/test-balancing/faq";
import {
  formatDuration,
  getMachineTime,
  MORE_SHARDS,
  RUNS_IN_PRO,
  SAVED_DURATION,
  SETUP_DURATION,
  SHARD_COUNT,
  SHARD_OPTIONS,
  TEST_FILES,
  TEST_MINUTES_PER_RUN,
  TESTS_PER_FILE,
} from "@/app/test-balancing/suite";
import type { FAQQuestion } from "@/components/FAQAccordion";

import { SITE_URL } from "./agents";
import {
  Categories,
  checkIsCategorySlug,
  getArticleBySlug,
  getArticles,
} from "./api/blog";
import {
  getChangelogFrontmatterBySlug,
  getChangelogSummaries,
} from "./api/changelog";
import { CI_PROVIDERS, describeCiPrice } from "./ci-pricing";
import {
  ARGOS_FREE_BALANCED_RUN_COUNT,
  ARGOS_HOBBY_SCREENSHOT_COUNT,
  ARGOS_HOBBY_TEST_MINUTE_COUNT,
  ARGOS_MEDIA_IMAGE_SCREENSHOT_COUNT,
  ARGOS_MEDIA_VIDEO_SCREENSHOT_COUNT,
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_PRO_FLAT_SCREENSHOT_COUNT,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_SCREENSHOT_PRICE,
  ARGOS_STORYBOOK_SCREENSHOT_PRICE,
  ARGOS_TEST_MINUTES_MIN_GAIN,
  ARGOS_THOUSAND_TEST_MINUTES_PRICE,
  GITHUB_SSO_PRICE,
  SAML_SSO_PRICE,
} from "./constants";
import { findMarkdownPage, type MarkdownPagePath } from "./markdown-pages";
import {
  COMPETITORS,
  formatCheckedAt,
  getArgosProPricing,
  getCompetitorPrice,
  isCompetitorSlug,
} from "./pricing";
import { getRoadmap } from "./roadmap";
import {
  FEEDBACK_SECTION_ID,
  ROADMAP_STATUS_LABELS,
  UPCOMING_STATUSES,
} from "./roadmap-shared";

/**
 * Markdown representations of the site's pages, served when a request prefers
 * `Accept: text/markdown` (see proxy.ts) or hits /md/* directly. Blog articles
 * and changelog entries come from their MDX sources; static marketing pages
 * are curated documents in app/markdown/; the compare and security pages are
 * rendered from the data modules their HTML is built from.
 *
 * Publish scheduling is enforced by reusing getArticleBySlug /
 * getChangelogFrontmatterBySlug, which hide content whose date has not elapsed.
 */

/** Standard document header so every markdown page is self-describing. */
function docHeader(props: {
  title: string;
  description?: string;
  canonical: string;
  date?: string;
  /** Set when the content was revised (and its facts re-checked). */
  updatedAt?: string | null;
}): string {
  const lines = [`# ${props.title}`, ""];
  if (props.description) {
    lines.push(`> ${props.description}`, "");
  }
  if (props.date) {
    lines.push(`Published: ${props.date.split("T")[0]}`);
  }
  if (props.updatedAt && props.updatedAt !== props.date) {
    lines.push(`Updated: ${props.updatedAt.split("T")[0]}`);
  }
  lines.push(`Canonical: ${props.canonical}`, "");
  return lines.join("\n");
}

/**
 * The props of a JSX element written as plain strings (`alt="…"`, not
 * `width={416}`): the ones its markdown can use.
 */
type StringProps = Partial<Record<string, string>>;

/**
 * Renders a JSX element of an MDX source as markdown: the markdown
 * counterpart of the component the page renders the element with.
 */
type MarkdownComponent = (props: StringProps) => string;

/**
 * The fields of an mdast node (https://github.com/syntax-tree/mdast) that the
 * conversion reads.
 */
type MdastNode = {
  type: string;
  children?: MdastNode[];
  /** Set by the parser on every node. */
  position: {
    start: { column: number; offset: number };
    end: { offset: number };
  };
  /** JSX elements only. */
  name?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
};

/** Parses MDX the way the pages compile it (see `getDocMdxSource`). */
const mdxProcessor = createProcessor({ remarkPlugins: [remarkGfm] });

/** Escape the characters that would end a link or image label early. */
function escapeLabel(text: string): string {
  return text.replace(/[[\]\\]/g, "\\$&");
}

function markdownImage({ src, alt = "" }: StringProps): string {
  return src ? `![${escapeLabel(alt)}](${absoluteUrl(src)})` : "";
}

/** Media elements; any other element is replaced by its content. */
const MARKDOWN_COMPONENTS: Record<string, MarkdownComponent> = {
  Image: markdownImage,
  img: markdownImage,
  iframe: ({ src, title }) =>
    src ? `[${escapeLabel(title ?? src)}](${absoluteUrl(src)})` : "",
};

/**
 * MDX syntax: JSX elements (`mdxJsxFlowElement`, `mdxJsxTextElement`),
 * import/export (`mdxjsEsm`) and `{expressions}`. Never found inside code.
 */
function isMdxNode(node: MdastNode): boolean {
  return node.type.startsWith("mdx");
}

/** The outermost MDX nodes under `node`, in document order. */
function findMdxNodes(node: MdastNode): MdastNode[] {
  return (node.children ?? []).flatMap((child) =>
    isMdxNode(child) ? [child] : findMdxNodes(child),
  );
}

function getStringProps(node: MdastNode): StringProps {
  const props: StringProps = {};
  for (const attribute of node.attributes ?? []) {
    if (attribute.name && typeof attribute.value === "string") {
      props[attribute.name] = attribute.value;
    }
  }
  return props;
}

/** Remove up to `indent` leading spaces from every line but the first. */
function dedent(text: string, indent: number): string {
  return text.replace(new RegExp(`\n {0,${indent}}`, "g"), "\n");
}

/** The markdown of an MDX node: nothing for import/export and expressions. */
function renderMdxNode(
  content: string,
  node: MdastNode,
  components: Record<string, MarkdownComponent>,
): string {
  if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") {
    return "";
  }
  const component = node.name ? components[node.name] : undefined;
  if (component) {
    return component(getStringProps(node));
  }
  // The content of an element is often indented in the source: dedent each
  // child to its own column so nested code blocks and lists stay intact.
  return (node.children ?? [])
    .map((child) =>
      isMdxNode(child)
        ? renderMdxNode(content, child, components)
        : dedent(
            renderSource(content, child, components),
            child.position.start.column - 1,
          ),
    )
    .filter(Boolean)
    .join(node.type === "mdxJsxFlowElement" ? "\n\n" : "");
}

/**
 * The source of `node`, with the MDX syntax inside it rendered as markdown.
 * Everything else, code included, is kept as written.
 */
function renderSource(
  content: string,
  node: MdastNode,
  components: Record<string, MarkdownComponent>,
): string {
  let output = "";
  let cursor = node.position.start.offset;
  for (const mdxNode of findMdxNodes(node)) {
    output += content.slice(cursor, mdxNode.position.start.offset);
    const markdown = renderMdxNode(content, mdxNode, components);
    const isInline =
      mdxNode.type === "mdxJsxTextElement" ||
      mdxNode.type === "mdxTextExpression";
    if (markdown || isInline) {
      output += markdown;
    } else {
      // A block that renders to nothing takes its blank line along.
      output = output.trimEnd();
    }
    cursor = mdxNode.position.end.offset;
  }
  return output + content.slice(cursor, node.position.end.offset);
}

/**
 * Reduce an MDX source to plain markdown: drop the frontmatter, the
 * import/export statements and the `{expressions}`, and render JSX elements
 * with `components` (media by default) or replace them by their content.
 */
function mdxToMarkdown(
  source: string,
  components: Record<string, MarkdownComponent> = {},
): string {
  const { content } = matter.default(source);
  const tree = mdxProcessor.parse(content) as MdastNode;
  return renderSource(content, tree, {
    ...MARKDOWN_COMPONENTS,
    ...components,
  }).trim();
}

async function readCuratedPage(name: string): Promise<string> {
  const filepath = join(process.cwd(), "app", "markdown", name);
  return readFile(filepath, "utf-8");
}

/**
 * A hand-curated page from `app/markdown/`, followed by the page's FAQ. The
 * curated file must not contain the FAQ itself: the questions are rendered
 * from the same array the page's `FAQAccordion` uses, so they can't drift.
 */
async function getCuratedPageMarkdown(
  name: string,
  questions: FAQQuestion[],
): Promise<string> {
  const page = await readCuratedPage(name);
  return [page.trimEnd(), "", faqMarkdown(questions)].join("\n");
}

function formatCount(value: number): string {
  return value.toLocaleString("en-US");
}

function absoluteUrl(href: string): string {
  return href.startsWith("/") ? `${SITE_URL}${href}` : href;
}

/**
 * The FAQ text answers are written for FAQPage JSON-LD, where a few carry
 * `<a>` tags; render those as markdown links and drop any other tag. Code
 * spans are kept as written: `argos deploy --url <url>` is not a tag.
 */
function htmlToMarkdown(html: string): string {
  return html
    .split(/(`[^`]*`)/)
    .map((part) =>
      part.startsWith("`")
        ? part
        : part
            .replace(
              /<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,
              (_match, href: string, text: string) =>
                `[${text}](${absoluteUrl(href)})`,
            )
            .replace(/<[^>]+>/g, ""),
    )
    .join("");
}

function faqMarkdown(questions: FAQQuestion[]): string {
  const lines = ["## Frequently asked questions", ""];
  for (const question of questions) {
    lines.push(
      `### ${question.name}`,
      "",
      htmlToMarkdown(question.textAnswer),
      "",
    );
  }
  return lines.join("\n");
}

const LEGAL_TITLES = {
  dpa: "Data Processing Agreement",
  privacy: "Privacy policy",
  terms: "Terms of service",
} as const;

async function getLegalMarkdown(
  page: keyof typeof LEGAL_TITLES,
): Promise<string> {
  const source = await readCuratedPage(`${page}.mdx`);
  const title = LEGAL_TITLES[page];
  return [
    docHeader({ title, canonical: `${SITE_URL}/${page}` }),
    mdxToMarkdown(source),
    "",
  ].join("\n");
}

async function getArticleMarkdown(slug: string): Promise<string | null> {
  const article = await getArticleBySlug(slug);
  if (!article) {
    return null;
  }
  const source = await readFile(article.filepath, "utf-8");
  return [
    docHeader({
      title: article.title,
      description: article.description,
      canonical: `${SITE_URL}/blog/${article.slug}`,
      date: article.date,
      updatedAt: article.updatedAt,
    }),
    `Author: ${article.author.name} · Category: ${article.category.title}`,
    "",
    mdxToMarkdown(source, {
      // The hero image from the frontmatter, resolved like the page's.
      MainImage: () =>
        markdownImage({ src: article.image.src, alt: article.imageAlt }),
    }),
    "",
  ].join("\n");
}

async function getChangelogMarkdown(urlSlug: string): Promise<string | null> {
  const entry = getChangelogFrontmatterBySlug(urlSlug);
  if (!entry) {
    return null;
  }
  const source = await readFile(entry.filepath, "utf-8");
  return [
    docHeader({
      title: entry.title,
      description: entry.description,
      canonical: `${SITE_URL}/changelog/${urlSlug}`,
      date: entry.date,
      updatedAt: entry.updatedAt,
    }),
    mdxToMarkdown(source),
    "",
  ].join("\n");
}

async function getBlogIndexMarkdown(category?: string): Promise<string | null> {
  if (category && !checkIsCategorySlug(category)) {
    return null;
  }
  const articles = await getArticles(
    category && checkIsCategorySlug(category) ? { category } : undefined,
  );
  const title = category
    ? Categories[category as keyof typeof Categories].pageTitle
    : "Argos Blog";
  const lines = [
    docHeader({
      title,
      description:
        "Guides, product news, and engineering posts from the Argos team. Every post is available as markdown: request it with `Accept: text/markdown`.",
      canonical: `${SITE_URL}/blog${category ? `/category/${category}` : ""}`,
    }),
  ];
  for (const article of articles) {
    lines.push(
      `- [${article.title}](${SITE_URL}/blog/${article.slug}) — ${article.date.split("T")[0]}`,
      `  ${article.description}`,
    );
  }
  lines.push("");
  return lines.join("\n");
}

/**
 * Changelog entries as a markdown list, newest first: a link and its date,
 * then the entry's summary.
 */
function changelogList(
  entries: { title: string; description: string; slug: string; date: string }[],
): string[] {
  return entries.flatMap((entry) => [
    // The slug already starts with the date: `YYYY-MM-DD-slug`.
    `- [${entry.title}](${SITE_URL}/changelog/${entry.slug}) — ${entry.date.split("T")[0]}`,
    `  ${entry.description}`,
  ]);
}

async function getChangelogIndexMarkdown(): Promise<string> {
  return [
    docHeader({
      title: "Argos Changelog",
      description:
        "New features and improvements shipped in Argos, most recent first. Every entry is available as markdown: request it with `Accept: text/markdown`.",
      canonical: `${SITE_URL}/changelog`,
    }),
    ...changelogList(await getChangelogSummaries()),
    "",
  ].join("\n");
}

/**
 * The roadmap: the upcoming projects from Linear by status, then every
 * shipped changelog entry, built from the same data as the page.
 */
async function getRoadmapMarkdown(): Promise<string> {
  const roadmap = await getRoadmap();
  const lines = [
    docHeader({
      title: "Argos Roadmap",
      description:
        "What the Argos team is planning and building next, and every update shipped. Planned and in-progress projects are synced hourly from the team's Linear workspace; dates are estimates and can move.",
      canonical: `${SITE_URL}/roadmap`,
    }),
  ];
  for (const status of UPCOMING_STATUSES) {
    const items = roadmap.upcoming.filter((item) => item.status === status);
    if (items.length === 0) {
      continue;
    }
    lines.push(`## ${ROADMAP_STATUS_LABELS[status]}`, "");
    for (const item of items) {
      const details = [
        item.when ? `target: ${item.when.label}` : "not scheduled yet",
        item.progress ? `${item.progress}% done` : null,
      ].filter(Boolean);
      lines.push(
        `- **${item.title}** (${details.join(", ")}): ${item.description}`,
      );
    }
    lines.push("");
  }
  lines.push(
    `## ${ROADMAP_STATUS_LABELS.shipped}`,
    "",
    ...changelogList(
      roadmap.shipped.map((item) => ({
        ...item,
        slug: item.id,
        date: item.when?.date ?? "",
      })),
    ),
    "",
    "## Share feedback",
    "",
    `Request a feature or tell the team which project matters to you with the form at ${SITE_URL}/roadmap#${FEEDBACK_SECTION_ID}, or email contact@argos-ci.com.`,
    "",
  );
  return lines.join("\n");
}

function getPricingMarkdown(): string {
  return [
    docHeader({
      title: "Argos Pricing",
      description: "Simple pricing that scales with your usage.",
      canonical: `${SITE_URL}/pricing`,
    }),
    `## Hobby — free

For individual developers. Commercial use and private organization repositories are allowed.

- Up to ${formatCount(ARGOS_HOBBY_SCREENSHOT_COUNT)} screenshots per month
- Test balancing (${SITE_URL}/test-balancing): up to ${formatCount(ARGOS_HOBBY_TEST_MINUTE_COUNT)} test minutes per month
- Visual and snapshot testing, GitHub/GitLab integration, community support
- Media sharing (${SITE_URL}/media-sharing): public share pages, 30-day retention, 50 MB per file

## Pro — $${ARGOS_PRO_FLAT_PRICE}/month

For teams. 14-day free trial.

- Includes ${formatCount(ARGOS_PRO_FLAT_SCREENSHOT_COUNT)} screenshots per month
- Extra screenshots: $${ARGOS_SCREENSHOT_PRICE} each ($${ARGOS_STORYBOOK_SCREENSHOT_PRICE} for Storybook screenshots)
- Test balancing: includes ${formatCount(ARGOS_PRO_TEST_MINUTE_COUNT)} test minutes per month
- Extra test minutes: $${ARGOS_THOUSAND_TEST_MINUTES_PRICE.toFixed(2)} per 1,000, only for suites Argos makes at least ${ARGOS_TEST_MINUTES_MIN_GAIN * 100}% faster
- Unlimited team members and projects, team audit log, automations (Slack, Microsoft Teams, Discord, email), priority support
- Media sharing: team-scoped or public share pages, 1-year retention, 500 MB per file
- Add-ons: GitHub Single Sign-On ($${GITHUB_SSO_PRICE}/month), SAML SSO with SCIM provisioning ($${SAML_SSO_PRICE}/month)

Media uploads draw on the screenshot allowance rather than a separate quota:
an uploaded image counts as ${ARGOS_MEDIA_IMAGE_SCREENSHOT_COUNT} screenshot, an uploaded video as ${ARGOS_MEDIA_VIDEO_SCREENSHOT_COUNT}, and
re-uploading identical bytes is free.

## Enterprise — custom

For organizations with specific needs: custom screenshots and test minutes, 99.99% uptime
SLA, SAML SSO with SCIM provisioning, dedicated support, invoicing.
[Contact us](${SITE_URL}/contact/sale).
`,
    faqMarkdown(PRICING_QUESTIONS),
    `Full details: ${SITE_URL}/pricing
`,
  ].join("\n");
}

/** `/test-balancing`, with the page's example computed from the same suite. */
function getTestBalancingMarkdown(): string {
  const docs = `${SITE_URL}/docs/learn/test-balancing`;
  return [
    docHeader({
      title: "Argos test balancing: run your tests faster, pay less for CI",
      description:
        "Argos splits Playwright and Vitest shards by how long each test takes, not by how many there are, so they finish together. CI is done sooner on the machines you have, and you don't pay for more of them to go fast.",
      canonical: `${SITE_URL}/test-balancing`,
    }),
    `Documentation: ${docs}

With \`--shard\`, Playwright gives each shard the same number of tests and Vitest
the same number of files, however long they take. One shard gets the slow ones,
and CI waits for it. Argos measures the tests in CI and gives every shard the
same amount of work instead.

## Example

${TEST_FILES.length} files of ${TESTS_PER_FILE} tests, on machines that each take ${formatDuration(SETUP_DURATION)} to install the project:

| Shards | Each shard finishes after | CI is done after | Machine time |
| --- | --- | --- | --- |
${SHARD_OPTIONS.map(({ note, split }) => `| ${split.ends.length} shards, ${note.toLowerCase()} | ${split.ends.map(formatDuration).join(", ")} | ${formatDuration(split.duration)} | ${formatDuration(getMachineTime(split))} |`).join("\n")}

Balancing saves ${formatDuration(SAVED_DURATION)} a run here, for the same CI time. Without it, it takes
${MORE_SHARDS.ends.length} shards to be as fast: each one is another machine that installs the project
before its first test, and the slow files still end up together.

## What it saves on your CI bill

CI providers bill every minute of every machine. A month of this suite at
${formatCount(DEFAULT_RUN_COUNT)} runs, as fast in both cases, on Linux x64 machines with 4 vCPU:

| CI provider | Price a minute | ${MORE_SHARDS.ends.length} machines, split by count | ${SHARD_COUNT} machines, balanced | Argos test minutes | Saved |
| --- | --- | --- | --- | --- | --- |
${getCiCosts(DEFAULT_RUN_COUNT)
  .map(
    ({ provider, moreShards, balanced, testMinutes, saving, savingShare }) =>
      `| ${provider.name} | $${provider.minutePrice} | $${formatCount(moreShards)} | $${formatCount(balanced)} | $${testMinutes} | $${saving} (${Math.round(savingShare * 100)}%) |`,
  )
  .join("\n")}

- Argos test minutes are the ones past those Pro includes. The Pro plan itself
  ($${ARGOS_PRO_FLAT_PRICE} a month, with visual testing and deployments) isn't in the table: on
  ${PRO_BREAK_EVEN.provider}, the saving alone pays for it from about ${formatCount(PRO_BREAK_EVEN.runCount)} runs a month.
- With the machines you already have, the tests finish sooner and the CI bill
  stays the same. The cheaper the machines and the faster they install, the more
  the gain is in time rather than in money.
- GitHub Actions rounds each job up to the minute, the others are counted by the
  second. Published prices, before the minutes a plan includes:
  ${CI_PROVIDERS.map((provider) => `[${provider.name}](${provider.source}) (${describeCiPrice(provider)})`).join(", ")}.

## Set it up

1. Add \`balancing: true\` to the Argos reporter.
2. Keep the same CI jobs and the same \`--shard\` flags.
3. Run the tests in CI. The first run tells Argos how long each test takes. From
   the next commit, the shards finish together.

It works for any test these frameworks run, with or without screenshots. Guide:
${docs}/balance-shards
`,
    ...BALANCING_CONFIGS.map(
      (config) => `### ${config.name}

Needs ${config.requirements}.

\`\`\`ts
// ${config.filename}
${config.code}
\`\`\`

\`\`\`bash
${config.command}
\`\`\`
`,
    ),
    `## How it behaves

- **Every test runs, once.** All the shards of a commit get the same durations
  and compute the same split. A failed job that runs again gets the same tests.
- **It keeps up with the suite.** Each file counts for its mean over the last 14
  days, from the runs that passed on their first attempt. A new one counts as the
  median.
- **The time it saves is visible.** Test insights compares each suite with the
  same run without balancing, ranks the slowest files and tests, and says what
  balancing would save before you turn it on: ${docs}/test-insights
- **It never guesses.** Without durations, the test runner splits the tests
  itself and the run goes on. A shard that can't reach Argos fails instead: its
  own split could skip tests while CI passes.

## Pricing

Balanced runs use test minutes, and only for suites Argos makes at least ${ARGOS_TEST_MINUTES_MIN_GAIN * 100}%
faster. The first ${ARGOS_FREE_BALANCED_RUN_COUNT} balanced runs of a suite are free.

- **Hobby**: ${formatCount(ARGOS_HOBBY_TEST_MINUTE_COUNT)} test minutes a month, free. Past them, the test runner
  splits the tests itself and CI keeps passing.
- **Pro**: ${formatCount(ARGOS_PRO_TEST_MINUTE_COUNT)} test minutes a month, then $${ARGOS_THOUSAND_TEST_MINUTES_PRICE.toFixed(2)} per 1,000, which
  count toward the spend limit.
- **Enterprise**: custom, for your needs.

A test minute is one minute of a test running in CI, added up across shards and
workers. The suite above uses ${TEST_MINUTES_PER_RUN} a run, so Pro covers about ${RUNS_IN_PRO} runs a
month. All plans: ${SITE_URL}/pricing

## For AI agents

The same figures are in the CLI, the MCP server (\`getTestInsights\`,
\`listTestRuns\`, \`listTestCases\`) and the REST API:

\`\`\`bash
${BALANCING_AGENT_COMMANDS}
\`\`\`
`,
    faqMarkdown(TEST_BALANCING_QUESTIONS),
  ].join("\n");
}

function formatFeatureCell(value: string): string {
  if (value === "✔️") {
    return "Yes";
  }
  if (value === "❌") {
    return "No";
  }
  return value;
}

function featureRowMarkdown(row: {
  title: string;
  description: string;
  href?: string;
  /** Argos first. */
  cells: string[];
}): string {
  const title = row.href
    ? `**[${row.title}](${absoluteUrl(row.href)})**`
    : `**${row.title}**`;
  return `| ${title} — ${row.description} | ${row.cells.map(formatFeatureCell).join(" | ")} |`;
}

/** Volumes at which the pricing section quotes both tools. */
const PRICING_SAMPLE_VOLUMES = [10_000, 50_000, 100_000];

/** Where `home.md` leaves room for the tables of the pricing section. */
const HOME_PRICING_PLACEHOLDER = "<!-- pricing -->";

/**
 * The homepage: curated, except for the tables of its pricing section, from
 * the same data as the page.
 */
async function getHomeMarkdown(): Promise<string> {
  const page = await readCuratedPage("home.md");
  if (!page.includes(HOME_PRICING_PLACEHOLDER)) {
    throw new Error(`home.md has no ${HOME_PRICING_PLACEHOLDER}`);
  }
  return page.replace(HOME_PRICING_PLACEHOLDER, () => getHomePricingMarkdown());
}

function getHomePricingMarkdown(): string {
  const scenarios = SCENARIOS.map(({ label, usage }) => ({
    label: `${label}: ${formatCount(usage.screenshots)} screenshots and ${formatCount(usage.storybookScreenshots)} from Storybook`,
    prices: getPrices(usage),
  }));
  const tools = scenarios[0]?.prices ?? [];
  return [
    `Pro is $${ARGOS_PRO_FLAT_PRICE} a month for ${formatCount(ARGOS_PRO_FLAT_SCREENSHOT_COUNT)} screenshots and your whole team, then $${ARGOS_SCREENSHOT_PRICE} per screenshot, or $${ARGOS_STORYBOOK_SCREENSHOT_PRICE} from Storybook. [Test balancing](${SITE_URL}/test-balancing), which splits Playwright and Vitest shards by time so they finish together, is included with ${formatCount(ARGOS_PRO_TEST_MINUTE_COUNT)} test minutes a month. Hobby is free for individual developers: ${formatCount(ARGOS_HOBBY_SCREENSHOT_COUNT)} screenshots and ${formatCount(ARGOS_HOBBY_TEST_MINUTE_COUNT)} test minutes a month.`,
    "",
    `| A month | ${tools.map((tool) => `${tool.name} (${tool.note})`).join(" | ")} |`,
    `| --- |${" --- |".repeat(tools.length)}`,
    ...scenarios.map(
      ({ label, prices }) =>
        `| ${label} | ${prices.map(({ price, ratio }) => `$${formatCount(price)}${ratio ? ` (${ratio})` : ""}`).join(" | ")} |`,
    ),
    "",
    `| Feature | Argos | ${MATRIX_COMPARISONS.map(({ slug, name }) => `[${name}](${SITE_URL}/compare/${slug})`).join(" | ")} |`,
    `| --- | --- |${" --- |".repeat(MATRIX_COMPARISONS.length)}`,
    ...MATRIX_ROWS.map(featureRowMarkdown),
    "",
    `Published prices: ${PRICE_SOURCES.map(({ name, source, checkedAt }) => `[${name}](${source}) (${formatCheckedAt(checkedAt)})`).join(", ")}. ${PRICE_CAVEATS} [compare with Happo](${SITE_URL}/compare/happo).`,
  ].join("\n");
}

/**
 * The pricing estimate of a compare page, for the competitors whose public
 * prices the page's calculator knows. States the assumptions the calculator
 * makes so the numbers can be checked.
 */
function getComparePricingMarkdown(comparison: Comparison): string | null {
  if (!isCompetitorSlug(comparison.slug)) {
    // No published per-screenshot prices to estimate against (Applitools):
    // state Argos's prices and the sourced note about theirs.
    if (!comparison.pricingNote) {
      return null;
    }
    return [
      "## Pricing",
      "",
      `Argos Pro is $${ARGOS_PRO_FLAT_PRICE}/month including ${formatCount(ARGOS_PRO_FLAT_SCREENSHOT_COUNT)} screenshots, then $${ARGOS_SCREENSHOT_PRICE} per extra screenshot ($${ARGOS_STORYBOOK_SCREENSHOT_PRICE} for Storybook screenshots).`,
      "",
      comparison.pricingNote,
      "",
      `Argos pricing in full: ${SITE_URL}/pricing`,
      "",
    ].join("\n");
  }
  const slug = comparison.slug;
  const competitor = COMPETITORS[slug];
  const tiers = competitor.tiers
    .map(
      (tier) =>
        `$${formatCount(tier.price)}/month for ${formatCount(tier.screenshots)} screenshots`,
    )
    .join(", ");
  const rates = competitor.rates
    .map(({ upTo, price }) =>
      upTo === Infinity ? `$${price}` : `$${price} up to ${formatCount(upTo)}`,
    )
    .join(", then ");
  const lines = [
    "## Pricing",
    "",
    `Argos Pro is $${ARGOS_PRO_FLAT_PRICE}/month including ${formatCount(ARGOS_PRO_FLAT_SCREENSHOT_COUNT)} screenshots, then $${ARGOS_SCREENSHOT_PRICE} per extra screenshot ($${ARGOS_STORYBOOK_SCREENSHOT_PRICE} for Storybook screenshots). The estimate uses the same assumptions as the calculator on the page: ${competitor.name} at the cheapest of ${tiers}, and ${rates} per additional screenshot.`,
    "",
    `| Screenshots per month | Argos | ${comparison.name} |`,
    "| --- | --- | --- |",
    ...PRICING_SAMPLE_VOLUMES.map((volume) => {
      const usage = { screenshots: volume, storybookScreenshots: 0 };
      return `| ${formatCount(volume)} | $${formatCount(getArgosProPricing(usage).price)} | $${formatCount(getCompetitorPrice(slug, usage))} |`;
    }),
    "",
  ];
  if (comparison.pricingNote) {
    lines.push(comparison.pricingNote, "");
  }
  lines.push(`Argos pricing in full: ${SITE_URL}/pricing`, "");
  return lines.join("\n");
}

/** Integration copy links to site paths; the twin needs absolute URLs. */
function absolutizeLinks(text: string): string {
  return text.replace(/\]\((\/[^)\s]*)\)/g, `](${SITE_URL}$1)`);
}

function tableCell(text: string): string {
  return absolutizeLinks(text).replace(/\|/g, "\\|");
}

/**
 * The markdown twin of an integration page, from the same data module as the
 * HTML (`app/integrations/data/*`), so setup code and answers can't drift.
 */
function getIntegrationMarkdown(slug: IntegrationSlug): string {
  const integration = INTEGRATIONS[slug];
  const name = integration.brand.name;
  const { alternative } = integration;
  const lines = [
    docHeader({
      title: integration.title,
      description: absolutizeLinks(integration.summary),
      canonical: `${SITE_URL}/integrations/${slug}`,
    }),
    `Quickstart: ${absoluteUrl(integration.quickstartHref)}`,
    `SDK reference: ${absoluteUrl(integration.referenceHref)}`,
    "",
    `## Set up Argos with ${name}`,
    "",
  ];
  integration.steps.forEach((step, index) => {
    lines.push(
      `### ${index + 1}. ${step.title}`,
      "",
      absolutizeLinks(step.description),
      "",
      ...(step.filename === "Terminal" ? [] : [`\`${step.filename}\`:`, ""]),
      `\`\`\`${step.lang}`,
      step.code,
      "```",
      "",
    );
  });
  lines.push(
    `## ${alternative.title}`,
    "",
    absolutizeLinks(alternative.description),
    "",
    `| | ${alternative.name} | Argos |`,
    "| --- | --- | --- |",
    ...alternative.rows.map(
      (row) =>
        `| ${tableCell(row.topic)} | ${tableCell(row.alternative)} | ${tableCell(row.argos)} |`,
    ),
    "",
    `Sources: ${alternative.sources.map((source) => `[${source.label}](${source.href})`).join(", ")} (checked ${alternative.checkedAt}).`,
    "",
    `## Why ${name} teams use Argos`,
    "",
    ...[...integration.features, ...integration.smallFeatures].map(
      (feature) =>
        `- **${feature.title}**: ${absolutizeLinks(feature.description)} (${absoluteUrl(feature.href)})`,
    ),
    "",
    faqMarkdown(integration.questions),
    "## Keep reading",
    "",
    ...integration.readNext.map(
      (item) =>
        `- [${item.title}](${absoluteUrl(item.href)}): ${item.description}`,
    ),
    "",
  );
  return lines.join("\n");
}

function getIntegrationsIndexMarkdown(): string {
  return [
    docHeader({
      title: "Argos integrations",
      description:
        "Argos adds visual regression testing to the tests you already run: Playwright, Storybook, Vitest and Cypress through open-source SDKs, and any other framework through the CLI.",
      canonical: `${SITE_URL}/integrations`,
    }),
    ...Object.values(INTEGRATIONS).flatMap((integration) => [
      `## [${integration.title}](${SITE_URL}/integrations/${integration.slug})`,
      "",
      absolutizeLinks(integration.summary),
      "",
    ]),
    "## Other frameworks",
    "",
    ...OTHER_SDKS.map(
      (sdk) => `- [${sdk.name}](${absoluteUrl(sdk.href)}): ${sdk.description}`,
    ),
    "",
  ].join("\n");
}

function getCompareMarkdown(slug: CompareSlug): string {
  const { comparison, questions } = COMPARISONS[slug];
  const lines = [
    docHeader({
      title: comparison.title,
      description: comparison.description,
      canonical: `${SITE_URL}/compare/${slug}`,
    }),
    ...(comparison.migrationHref
      ? [`Migration guide: ${SITE_URL}${comparison.migrationHref}`, ""]
      : []),
    "## Verdict",
    "",
    "Choose Argos if:",
    "",
    ...comparison.chooseArgos.map((item) => `- ${absolutizeLinks(item)}`),
    "",
    `${comparison.chooseCompetitorTitle ?? `Choose ${comparison.name} if`}:`,
    "",
    ...comparison.chooseCompetitor.map((item) => `- ${absolutizeLinks(item)}`),
    "",
    "## Feature comparison",
    "",
    `| Feature | Argos | ${comparison.name} |`,
    "| --- | --- | --- |",
  ];
  for (const definition of FEATURE_DEFINITIONS) {
    const feature = comparison.features[definition.key];
    if (!feature) {
      continue;
    }
    lines.push(
      featureRowMarkdown({
        title: definition.title,
        description: definition.description,
        href: definition.href,
        cells: [feature.argos, feature.competitor],
      }),
    );
    if (definition.key === ADDITIONAL_FEATURES_AFTER) {
      for (const additional of comparison.additionalFeatures ?? []) {
        lines.push(
          featureRowMarkdown({
            ...additional,
            cells: [additional.argos, additional.competitor],
          }),
        );
      }
    }
  }
  lines.push(
    "",
    `Sources for ${comparison.name}: ${comparison.sources.map((source) => `[${source.label}](${source.href})`).join(", ")} (checked ${comparison.checkedAt}).`,
    "",
  );
  const pricing = getComparePricingMarkdown(comparison);
  if (pricing) {
    lines.push(pricing);
  }
  lines.push(
    faqMarkdown(questions),
    `Ready to switch to Argos? Get started for free, no credit card required: https://app.argos-ci.com/signup`,
    "",
  );
  return lines.join("\n");
}

/**
 * The security page. Its prose is hand-written here (keep it in step with
 * app/security/page.tsx); the lists come from the page's data modules.
 */
function getSecurityMarkdown(): string {
  return [
    docHeader({
      title: "Security you can audit",
      description:
        "SOC 2 Type II, GDPR compliant, and fully open source. We protect your data with strong controls, and let you verify every one of them.",
      canonical: `${SITE_URL}/security`,
    }),
    "## Compliance",
    "",
    `- SOC 2 Type II — independently audited security controls. Request the report from the trust center: ${SITE_URL}/trust-center`,
    "- GDPR compliant — privacy and data protection for the EU.",
    "",
    "## How we keep your data safe",
    "",
    "The essentials, without the security-theater checklist. Every claim below is enforced in code you can read.",
    "",
    ...SECURITY_HIGHLIGHTS.map(
      (highlight) => `- **${highlight.title}** — ${highlight.description}`,
    ),
    "",
    "## Audit log",
    "",
    "Team owners see every sensitive change in their team, who made it and how they signed in, including the changes coding agents make through the Argos CLI and MCP server.",
    "",
    ...AUDIT_LOG_HIGHLIGHTS.map(
      (highlight) => `- **${highlight.title}** — ${highlight.description}`,
    ),
    "",
    `Documentation: ${SITE_URL}/docs/learn/account-and-access/audit-log`,
    "",
    "## SOC 2 Type II",
    "",
    "SOC 2 is the AICPA framework for how organizations manage customer data across security, availability, processing integrity, confidentiality, and privacy. Type II verifies our controls work over time, not just on paper. This is a long-term security investment, not a short-term growth play.",
    "",
    "- Framework: AICPA SOC 2 Type II",
    "- Auditor: Prescient Security (https://prescientassurance.com)",
    "- Continuous monitoring: Vanta (https://vanta.com)",
    `- Report: ${SITE_URL}/trust-center`,
    "",
    "## GDPR",
    "",
    "Many of our customers are based in Europe or serve European users. We align our operations with GDPR, from how we handle data to how we design our systems. Data is stored in the US and replicated to the EU, with Standard Contractual Clauses covering lawful transfers.",
    "",
    "GDPR gives individuals the right to:",
    "",
    ...GDPR_RIGHTS.map((right) => `- ${right}`),
    "",
    ...GDPR_FEATURES.map(
      (feature) => `- **${feature.title}** — ${feature.description}`,
    ),
    "",
    `Privacy policy: ${SITE_URL}/privacy · Data Processing Agreement: ${SITE_URL}/dpa`,
    "",
    "## Responsible disclosure",
    "",
    "We value input from the community to help us detect vulnerabilities. If you believe you have found a security issue, please follow our disclosure policy to report it: https://github.com/argos-ci/argos/security/policy",
    "",
    faqMarkdown(SECURITY_QUESTIONS),
  ].join("\n");
}

/**
 * How each markdown page renders itself, from the path segments below it.
 * Typed by `MarkdownPagePath`, so adding a page to `MARKDOWN_PAGES` doesn't
 * compile until it has a resolver here.
 */
const resolvers: Record<
  MarkdownPagePath,
  (rest: string[]) => Promise<string | null> | string | null
> = {
  "/": () => getHomeMarkdown(),
  "/deploy": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("deploy.md", DEPLOY_QUESTIONS)
      : null,
  "/diff": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("diff.md", DIFF_QUESTIONS)
      : null,
  "/review": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("review.md", REVIEW_QUESTIONS)
      : null,
  "/stabilize": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("stabilize.md", STABILIZE_QUESTIONS)
      : null,
  "/ai-agents": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("ai-agents.md", AI_AGENTS_QUESTIONS)
      : null,
  "/media-sharing": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("media-sharing.md", MEDIA_SHARING_QUESTIONS)
      : null,
  "/automations": (rest) =>
    rest.length === 0
      ? getCuratedPageMarkdown("automations.md", AUTOMATIONS_QUESTIONS)
      : null,
  "/test-balancing": (rest) =>
    rest.length === 0 ? getTestBalancingMarkdown() : null,
  "/pricing": (rest) => (rest.length === 0 ? getPricingMarkdown() : null),
  "/security": (rest) => (rest.length === 0 ? getSecurityMarkdown() : null),
  "/compare/applitools": (rest) =>
    rest.length === 0 ? getCompareMarkdown("applitools") : null,
  "/compare/backstopjs": (rest) =>
    rest.length === 0 ? getCompareMarkdown("backstopjs") : null,
  "/compare/chromatic": (rest) =>
    rest.length === 0 ? getCompareMarkdown("chromatic") : null,
  "/compare/happo": (rest) =>
    rest.length === 0 ? getCompareMarkdown("happo") : null,
  "/compare/lost-pixel": (rest) =>
    rest.length === 0 ? getCompareMarkdown("lost-pixel") : null,
  "/compare/percy": (rest) =>
    rest.length === 0 ? getCompareMarkdown("percy") : null,
  "/compare/playwright": (rest) =>
    rest.length === 0 ? getCompareMarkdown("playwright") : null,
  "/integrations": (rest) => {
    if (rest.length === 0) {
      return getIntegrationsIndexMarkdown();
    }
    return rest.length === 1 && isIntegrationSlug(rest[0])
      ? getIntegrationMarkdown(rest[0])
      : null;
  },
  "/dpa": (rest) => (rest.length === 0 ? getLegalMarkdown("dpa") : null),
  "/privacy": (rest) =>
    rest.length === 0 ? getLegalMarkdown("privacy") : null,
  "/terms": (rest) => (rest.length === 0 ? getLegalMarkdown("terms") : null),
  "/blog": (rest) => {
    if (rest.length === 0 || rest[0] === "page") {
      return getBlogIndexMarkdown();
    }
    if (rest[0] === "category" && rest[1]) {
      return getBlogIndexMarkdown(rest[1]);
    }
    return getArticleMarkdown(rest.join("/"));
  },
  "/changelog": (rest) => {
    if (rest.length === 0 || rest[0] === "page") {
      return getChangelogIndexMarkdown();
    }
    return getChangelogMarkdown(rest.join("/"));
  },
  "/roadmap": (rest) => (rest.length === 0 ? getRoadmapMarkdown() : null),
};

/**
 * Resolve the markdown representation of a site pathname (without the leading
 * slash). Returns null when the page has no markdown representation.
 */
export async function getPageMarkdown(path: string): Promise<string | null> {
  const page = findMarkdownPage(`/${path}`);
  return page ? resolvers[page.path](page.rest) : null;
}
