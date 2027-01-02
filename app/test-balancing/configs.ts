/** The oldest versions that can balance. */
export const MIN_PLAYWRIGHT = "1.65";
export const MIN_VITEST = "4";

/**
 * Where `balancing: true` goes, per framework, as in
 * docs/learn/test-balancing/balance-shards. Shared by the page and its
 * markdown twin.
 */
export const BALANCING_CONFIGS: {
  key: "playwright" | "vitest" | "storybook";
  name: string;
  filename: string;
  code: string;
  command: string;
  requirements: string;
}[] = [
  {
    key: "playwright",
    name: "Playwright",
    filename: "playwright.config.ts",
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
    requirements: `Playwright ${MIN_PLAYWRIGHT} and @argos-ci/playwright 8.3, or later`,
  },
  {
    key: "vitest",
    name: "Vitest",
    filename: "vitest.config.ts",
    code: `plugins: [
  argosVitestPlugin({
    uploadToArgos: !!process.env.CI,
    balancing: true,
  }),
],`,
    command: "npx vitest run --shard=1/4",
    requirements: `Vitest ${MIN_VITEST} and @argos-ci/vitest 0.14, or later`,
  },
  {
    key: "storybook",
    name: "Storybook",
    filename: "vitest.config.ts",
    code: `plugins: [
  storybookTest({ configDir: path.join(dirname, ".storybook") }),
  argosVitestPlugin({
    uploadToArgos: !!process.env.CI,
    balancing: true,
  }),
],`,
    command: "npx vitest run --shard=1/4",
    requirements: `the Storybook Vitest addon with Vitest ${MIN_VITEST} and @argos-ci/storybook 7.2, or later`,
  },
];

/** From docs/reference/argos-command-line-interface-cli#reading-test-insights. */
export const BALANCING_AGENT_COMMANDS = `argos test-insights --suite playwright
argos test-run list --suite playwright --branch main
argos test-case list --ranking slowest-files --suite playwright
argos test-case get <testCaseId> --json`;
