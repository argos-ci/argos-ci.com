import { cypressIntegration } from "./data/cypress";
import { playwrightIntegration } from "./data/playwright";
import { storybookIntegration } from "./data/storybook";
import { vitestIntegration } from "./data/vitest";
import type { Integration, IntegrationSlug } from "./types";

/** Every integration page, by slug, in the order the hub lists them. */
export const INTEGRATIONS: Record<IntegrationSlug, Integration> = {
  playwright: playwrightIntegration,
  storybook: storybookIntegration,
  vitest: vitestIntegration,
  cypress: cypressIntegration,
};
