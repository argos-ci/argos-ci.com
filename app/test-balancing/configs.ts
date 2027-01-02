import type { BundledLanguage } from "@/lib/shiki";

/**
 * Where `balancing: true` goes, per framework, as in
 * docs/learn/test-balancing/balance-shards. Shared by the page and its
 * markdown twin.
 */
export const BALANCING_CONFIGS: {
  key: "playwright" | "vitest" | "storybook";
  name: string;
  filename: string;
  lang: BundledLanguage;
  code: string;
  command: string;
  requirements: string;
}[] = [
  {
    key: "playwright",
    name: "Playwright",
    filename: "playwright.config.ts",
    lang: "ts",
    code: `reporter: [
  [
    "@argos-ci/playwright/reporter",
    createArgosReporterOptions({
      uploadToArgos: !!process.env.CI,
      balancing: true,
    }),
  ],
],`,
    command: "npx playwright test --shard=1/4",
    requirements: "Playwright 1.65 and @argos-ci/playwright 8.3, or later",
  },
  {
    key: "vitest",
    name: "Vitest",
    filename: "vitest.config.ts",
    lang: "ts",
    code: `plugins: [
  argosVitestPlugin({
    uploadToArgos: !!process.env.CI,
    balancing: true,
  }),
],`,
    command: "npx vitest run --shard=1/4",
    requirements: "Vitest 4 and @argos-ci/vitest 0.14, or later",
  },
  {
    key: "storybook",
    name: "Storybook",
    filename: "vitest.config.ts",
    lang: "ts",
    code: `plugins: [
  storybookTest({ configDir: path.join(dirname, ".storybook") }),
  argosVitestPlugin({
    uploadToArgos: !!process.env.CI,
    balancing: true,
  }),
],`,
    command: "npx vitest run --shard=1/4",
    requirements:
      "the Storybook Vitest addon with Vitest 4 and @argos-ci/storybook 7.2, or later",
  },
];

/** From docs/reference/argos-command-line-interface-cli#reading-test-insights. */
export const BALANCING_AGENT_COMMANDS = `argos test-insights --suite playwright
argos test-run list --suite playwright --branch main
argos test-case list --ranking slowest-files --suite playwright
argos test-case get <testCaseId> --json`;
