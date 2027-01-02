import { markdownHeaders } from "@/lib/agents";
import { getArticleBySlug } from "@/lib/api/blog";
import { CI_PROVIDERS } from "@/lib/ci-pricing";
import { argosDefinition } from "@/lib/metadata";
import { PILLARS } from "@/lib/pillars";
import { WEBMCP_TOOLS } from "@/lib/webmcp-tools";

export const dynamic = "force-static";

const pillarBullets = PILLARS.map(
  (pillar) =>
    `- [${pillar.name}](https://argos-ci.com${pillar.href}): ${pillar.description}`,
).join("\n");

const webMcpToolNames = WEBMCP_TOOLS.map((tool) => tool.name).join(", ");

/**
 * llms.txt (https://llmstxt.org/): a curated markdown map of Argos for AI
 * agents. The documentation has its own, exhaustive /docs/llms.txt (served by
 * GitBook); this one covers the whole site and points to the machine-readable
 * surfaces.
 */
/**
 * The guides agents should start from, most general first. Titles come from
 * the articles themselves, so a retitled post never drifts here.
 */
const GUIDE_SLUGS = [
  "what-is-visual-testing",
  "best-visual-regression-testing-tools",
  "screenshot-testing-guide",
  "playwright-visual-regression-testing-ci",
  "storybook-visual-testing-without-chromatic",
  "vitest-visual-testing",
  "cypress-visual-regression-testing",
  "fix-flaky-visual-tests",
  "visual-testing-pricing",
  "percy-alternatives",
  "lost-pixel-alternatives",
  "applitools-alternatives",
  "visual-testing-ai-coding-agents",
];

async function getGuidesSection() {
  const articles = await Promise.all(
    GUIDE_SLUGS.map((slug) => getArticleBySlug(slug)),
  );
  const lines = articles.flatMap((article) =>
    article
      ? [`- [${article.title}](https://argos-ci.com/blog/${article.slug})`]
      : [],
  );
  return [
    "## Guides",
    "",
    ...lines,
    "- [Blog](https://argos-ci.com/blog): every guide and engineering post",
    "",
    "",
  ].join("\n");
}

const getLlmsTxt = (guidesSection: string) => `# Argos

> ${argosDefinition} It does four things for every pull request. Diff: visual regression testing with deterministic diffs of screenshots, at the sensitivity you choose, and of any other file: Markdown, JSON, YAML, HTML, ARIA snapshots. Review: one place for humans and agents to approve what changed, with the verdict on the PR. Stabilize: kill flakes and debug failures with full per-test history. Deploy: free preview URLs for your Storybook or static site on every PR. Everything is reachable from the CLI, the MCP server and the REST API, so AI agents use it end to end.

Pages on argos-ci.com are also available as markdown: send \`Accept: text/markdown\` and the response is \`Content-Type: text/markdown\` (HTML stays the default), or read \`/md/<path>\` directly.

## Product

- [Homepage](https://argos-ci.com/): product overview
${pillarBullets}
- [For AI agents](https://argos-ci.com/ai-agents): MCP server, CLI, agent skills, REST API, and how agents use each pillar
- [Automations](https://argos-ci.com/automations): workflows on a project. On a build, a review, a regressed test or a schedule, post in Slack, Microsoft Teams or Discord, email, request a review, call a webhook, and follow up when nobody reviews in time
- [Test balancing](https://argos-ci.com/test-balancing): splits Playwright and Vitest shards by how long each test takes, so they finish together and CI is faster on fewer machines. One option in the Argos reporter. What it saves on ${CI_PROVIDERS.map((provider) => provider.name).join(", ")}
- [Media sharing](https://argos-ci.com/media-sharing): standalone image and video upload with share links, ready-to-paste Markdown, and automatic pull request comments
- [Pricing](https://argos-ci.com/pricing): Hobby (free) and Pro plans

## Integrations

- [Integrations](https://argos-ci.com/integrations): every framework Argos supports
- [Visual testing for Playwright](https://argos-ci.com/integrations/playwright): \`@argos-ci/playwright\`, \`argosScreenshot()\` and the reporter, vs \`toHaveScreenshot()\`
- [Visual testing for Storybook](https://argos-ci.com/integrations/storybook): every story captured with the Vitest addon, plus Storybook deployments, vs Chromatic
- [Visual testing for Vitest](https://argos-ci.com/integrations/vitest): \`argosScreenshot()\` in browser mode and \`argosSnapshot()\` for any value, vs \`toMatchScreenshot()\`
- [Visual testing for Cypress](https://argos-ci.com/integrations/cypress): \`cy.argosScreenshot()\`, vs image snapshot plugins

## Documentation

- [Documentation](https://argos-ci.com/docs): guides, SDK references, and concepts
- [Documentation for LLMs](https://argos-ci.com/docs/llms.txt): the full docs map in markdown (every docs page also exists as .md)
- [API reference](https://argos-ci.com/docs/api-reference): the Argos REST API at https://api.argos-ci.com/v2
- [OpenAPI description](https://api.argos-ci.com/v2/openapi.yaml): machine-readable API spec
- [Agents](https://argos-ci.com/docs/agents): MCP server, CLI, and agent skills
- [Docs MCP server](https://argos-ci.com/docs/~gitbook/mcp): search and read the documentation from any MCP client

## Agent surfaces

- [Argos for AI agents](https://argos-ci.com/ai-agents): the entry point for agents, with the commands for each pillar
- [MCP server](https://argos-ci.com/docs/agents/mcp-server): official remote MCP server at https://mcp.argos-ci.com (Streamable HTTP, OAuth or personal API key)
- [Storybook MCP](https://argos-ci.com/docs/agents/storybook-mcp): a Storybook deployed on Argos serves its components, props and stories to coding agents at its URL plus \`/mcp\`
- [Agent skills](https://argos-ci.com/docs/agents/agent-skills): \`npx skills add https://argos-ci.com\` installs the argos-cli, argos-pr-review, argos-explain-changes, argos-upload and argos-automation skills
- [Media sharing](https://argos-ci.com/media-sharing): upload screenshots and recordings from the CLI/SDK/API/MCP, get a share link + Markdown, and let Argos post them on the pull request
- [MCP server card](https://argos-ci.com/.well-known/mcp/server-card.json): machine-readable server description
- [API catalog](https://argos-ci.com/.well-known/api-catalog): RFC 9727 linkset of Argos APIs
- [auth.md](https://argos-ci.com/auth.md): how agents register and authenticate
- [OAuth protected resource metadata](https://argos-ci.com/.well-known/oauth-protected-resource): RFC 9728
- WebMCP: every page registers read-only tools for browser agents on \`document.modelContext\`: ${webMcpToolNames}

## Compare

- [Argos vs Applitools](https://argos-ci.com/compare/applitools)
- [Argos vs Percy](https://argos-ci.com/compare/percy)
- [Argos vs Chromatic](https://argos-ci.com/compare/chromatic)
- [Argos vs BackstopJS](https://argos-ci.com/compare/backstopjs)
- [Argos vs Lost Pixel](https://argos-ci.com/compare/lost-pixel): Lost Pixel is being sunset (team joined Figma, April 2026); how to move to Argos
- [Argos vs Happo](https://argos-ci.com/compare/happo)
- [Argos vs Playwright screenshots](https://argos-ci.com/compare/playwright): Playwright's built-in toHaveScreenshot() vs Argos

${guidesSection}## News

- [Changelog](https://argos-ci.com/changelog): product updates
- [Roadmap](https://argos-ci.com/roadmap): what the team is planning and building next, plus everything shipped; send feature requests from it

## Company

- [About](https://argos-ci.com/about)
- [Security](https://argos-ci.com/security): SOC 2, GDPR, team audit log
- [Terms of service](https://argos-ci.com/terms): the agreement governing use of Argos
- [Privacy policy](https://argos-ci.com/privacy): what personal information Argos handles, and its subprocessors
- [Data Processing Agreement](https://argos-ci.com/dpa): GDPR Article 28 terms, subprocessors, international transfers, audit rights
- [Status](https://argos.openstatus.dev): uptime and incidents
`;

export async function GET() {
  const llmsTxt = getLlmsTxt(await getGuidesSection());
  return new Response(llmsTxt, { headers: markdownHeaders(llmsTxt) });
}
