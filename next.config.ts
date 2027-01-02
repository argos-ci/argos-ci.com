import createMDX from "@next/mdx";
import type { NextConfig } from "next";

import { MARKDOWN_ROUTES } from "./lib/markdown-pages";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  allowedDevOrigins: ["127.0.0.1"],
  // Takumi, which draws the social images, is a native addon: load it from
  // node_modules at runtime instead of bundling it.
  serverExternalPackages: ["@takumi-rs/core"],
  // The markdown-for-agents route reads MDX sources and curated markdown from
  // disk at request time; make sure they ship with the serverless function.
  // So does the social image route with its font and logos. Keys are
  // picomatch globs: escape the brackets of a dynamic segment, or they read
  // as a character class and match nothing.
  outputFileTracingIncludes: {
    "/md/\\[\\[\\.\\.\\.slug\\]\\]": [
      "./articles/**/*.mdx",
      "./changelogs/**/*.mdx",
      "./app/markdown/**",
    ],
    "/api/og": ["./app/api/og/assets/**", "./app/assets/brands/*.svg"],
    // The roadmap revalidates hourly and lists the changelog entries.
    "/roadmap": ["./changelogs/**/*.mdx"],
  },
  headers: async () => {
    const markdownAlternate = (path: string) =>
      `<${path}>; rel="alternate"; type="text/markdown"`;
    // Pages that support markdown content negotiation (see proxy.ts): their
    // response varies on Accept, and advertises the markdown representation.
    // A `Link` header set from the proxy would replace these rather than add
    // to them, so both live here.
    const markdownPages = MARKDOWN_ROUTES.map(({ source, markdown }) => ({
      source,
      headers: [
        { key: "Vary", value: "Accept" },
        { key: "Link", value: markdownAlternate(markdown) },
      ],
    }));
    return markdownPages.map((page) =>
      page.source === "/"
        ? {
            // Agent discovery (RFC 8288 + RFC 9727 §3): the homepage also
            // advertises the API catalog and the machine-readable
            // descriptions of the site.
            source: "/",
            headers: [
              { key: "Vary", value: "Accept" },
              {
                key: "Link",
                value: [
                  '</.well-known/api-catalog>; rel="api-catalog"',
                  '<https://api.argos-ci.com/v2/openapi.yaml>; rel="service-desc"; type="application/yaml"',
                  '<https://argos-ci.com/docs/api-reference>; rel="service-doc"',
                  '</llms.txt>; rel="describedby"; type="text/markdown"',
                  markdownAlternate("/md"),
                ].join(", "),
              },
            ],
          }
        : page,
    );
  },
  redirects: async () => {
    return [
      {
        source: "/.well-known/:path*",
        destination: "https://app.argos-ci.com/.well-known/:path*",
        permanent: false,
      },
      {
        source: "/:organization/:repository/builds/:path*",
        destination:
          "https://app.argos-ci.com/:organization/:repository/builds/:path*",
        permanent: false,
      },
      {
        source: "/discord",
        destination: "https://discord.gg/WjzGrQGS4A",
        permanent: false,
      },
      {
        source: "/trust-center",
        destination:
          "https://app.eu.vanta.com/argos/trust/8z3w834xz9a4snga4obms",
        permanent: false,
      },
      // The page an agent reads to set up Argos, linked from prompts. Browsers
      // get the page, everything else its markdown: GitBook answers a request
      // that accepts anything, like curl's, with 600 kB of HTML.
      {
        source: "/setup",
        has: [{ type: "header", key: "accept", value: ".*text/html.*" }],
        missing: [
          { type: "header", key: "accept", value: ".*text/markdown.*" },
        ],
        destination: "/docs/quickstart/ai-agent-setup",
        permanent: false,
      },
      {
        source: "/setup",
        destination: "/docs/quickstart/ai-agent-setup.md",
        permanent: false,
      },
      {
        source: "/changelog/2025-08-20-ignore-changes",
        destination: "/changelog/2025-07-20-ignore-changes",
        permanent: false,
      },
      // The 2026 information-architecture rework: the old feature pages
      // became the four pillars. Destinations are final (308s are cached by
      // browsers) and never chain (/playwright goes straight to /diff).
      {
        source: "/playwright",
        destination: "/diff",
        permanent: true,
      },
      {
        source: "/visual-testing",
        destination: "/diff",
        permanent: true,
      },
      // Blog posts folded into a newer, more complete article on the same topic.
      {
        source: "/blog/visual-testing",
        destination: "/blog/what-is-visual-testing",
        permanent: true,
      },
      {
        source: "/blog/playwright",
        destination: "/blog/playwright-visual-regression-testing-ci",
        permanent: true,
      },
      {
        source: "/deployments",
        destination: "/deploy",
        permanent: true,
      },
      {
        source: "/collaborative-reviews",
        destination: "/review",
        permanent: true,
      },
      {
        source: "/flaky-management",
        destination: "/stabilize",
        permanent: true,
      },
      {
        source: "/test-debugging",
        destination: "/stabilize#debug",
        permanent: true,
      },
      {
        source: "/security/soc-2",
        destination: "/security#soc-2",
        permanent: true,
      },
      {
        source: "/security/gdpr",
        destination: "/security#gdpr",
        permanent: true,
      },
      {
        source: "/mui-org/material-ui",
        destination: "/customers/mui",
        permanent: true,
      },
      {
        source: "/callemall/material-ui",
        destination: "/customers/mui",
        permanent: true,
      },
      // GitBook nests the REST API reference under the tag groups of the
      // OpenAPI spec (apps/backend/src/api/schema.ts in argos-ci/argos). Each
      // tag had its own top-level page before the groups existed.
      {
        source:
          "/docs/api-reference/reference/:tag(builds|reviews|tests|comments)",
        destination: "/docs/api-reference/reference/visual-testing/:tag",
        permanent: true,
      },
      {
        source:
          "/docs/api-reference/reference/:tag(projects|accounts|members|analytics)",
        destination: "/docs/api-reference/reference/projects-and-teams/:tag",
        permanent: true,
      },
      // The "Tokens" tag became "API keys".
      {
        source: "/docs/api-reference/reference/tokens",
        destination:
          "/docs/api-reference/reference/projects-and-teams/api-keys",
        permanent: true,
      },
      {
        source: "/docs/api-reference/reference/projects-and-teams/tokens",
        destination:
          "/docs/api-reference/reference/projects-and-teams/api-keys",
        permanent: true,
      },
      {
        source:
          "/docs/api-reference/reference/:tag(events|webhooks|automations)",
        destination: "/docs/api-reference/reference/integrations/:tag",
        permanent: true,
      },
    ];
  },
  rewrites: async () => {
    return [
      {
        // auth.md is generated by the backend from the OAuth metadata it
        // enforces, and streamed from here so the public URL agents are
        // pointed at (agent_auth.skill) stays on the apex domain.
        source: "/auth.md",
        destination: "https://app.argos-ci.com/auth.md",
      },
      {
        source: "/docs",
        destination: "https://proxy.gitbook.site/sites/site_S9wzD",
      },
      {
        source: "/docs/:path*",
        destination: "https://proxy.gitbook.site/sites/site_S9wzD/:path*",
      },
    ];
  },
  transpilePackages: ["next-mdx-remote", "geist"],
};

const withMDX = createMDX();

export default withMDX(nextConfig);
