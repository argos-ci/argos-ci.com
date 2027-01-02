import type { IntegrationSlug, IntegrationStep } from "./types";

/**
 * The first snapshot with each SDK: what to install, and the lines that take
 * it. Shared by the integration pages and the homepage, and kept apart from
 * `integrations.ts`, which brings the illustrations of every page with it.
 */
export const FIRST_SNAPSHOTS: Record<
  IntegrationSlug,
  { install: string } & Pick<IntegrationStep, "filename" | "lang" | "code">
> = {
  playwright: {
    install: "npm i --save-dev @argos-ci/playwright",
    filename: "tests/homepage.spec.ts",
    lang: "ts",
    code: `import { test } from "@playwright/test";
import { argosScreenshot } from "@argos-ci/playwright";

test("homepage", async ({ page }) => {
  await page.goto("http://localhost:3000");
  await argosScreenshot(page, "homepage");
});`,
  },
  storybook: {
    install: "npm i --save-dev @argos-ci/storybook",
    filename: "vitest.config.ts",
    lang: "ts",
    code: `plugins: [
  // Every story is a test…
  storybookTest({ configDir: path.join(dirname, ".storybook") }),
  // …and every test takes a screenshot.
  argosVitestPlugin({
    uploadToArgos: !!process.env.CI,
  }),
],`,
  },
  vitest: {
    install: "npm i --save-dev @argos-ci/vitest",
    filename: "Button.test.tsx",
    lang: "tsx",
    code: `import { argosScreenshot } from "@argos-ci/vitest";
import { render } from "vitest-browser-react";
import { Button } from "./Button";

test("Button", async () => {
  render(<Button>Click me</Button>);
  await argosScreenshot("button");
});`,
  },
  cypress: {
    install: "npm i --save-dev @argos-ci/cypress",
    filename: "cypress/e2e/homepage.cy.js",
    lang: "js",
    code: `it("homepage", () => {
  cy.visit("http://localhost:3000/");
  cy.argosScreenshot("homepage");
});`,
  },
};

/** SDKs documented in the docs, without a page of their own yet. */
export const OTHER_SDKS = [
  {
    name: "Puppeteer",
    href: "/docs/quickstart/puppeteer-quickstart",
    description: "argosScreenshot() for Puppeteer scripts and tests.",
  },
  {
    name: "WebdriverIO",
    href: "/docs/quickstart/webdriverio-quickstart",
    description: "Visual testing in your WebdriverIO suite.",
  },
  {
    name: "Any test framework",
    href: "/docs/quickstart/any-test-framework",
    description: "Upload a folder of screenshots with the Argos CLI.",
  },
];
