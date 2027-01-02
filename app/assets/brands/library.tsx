import cypressSvgDark from "./cypress-dark.svg";
import cypressSvgLight from "./cypress.svg";
import githubSvgDark from "./github-dark.svg";
import githubSvg from "./github.svg";
import gitlabSvg from "./gitlab.svg";
import msteamsSvg from "./msteams.svg";
import playwrightSvg from "./playwright.svg";
import slackSvg from "./slack.svg";
import storybookSvg from "./storybook.svg";
import type { Brand } from "./types";
import vitestSvg from "./vitest.svg";
import wdioSvg from "./wdio.svg";

export const github: Brand = {
  name: "GitHub",
  logo: { light: githubSvg, dark: githubSvgDark },
};

export const gitlab: Brand = {
  name: "GitLab",
  logo: gitlabSvg,
};

export const microsoftTeams: Brand = {
  name: "Microsoft Teams",
  logo: msteamsSvg,
};

export const slack: Brand = {
  name: "Slack",
  logo: slackSvg,
};

export const cypress: Brand = {
  name: "Cypress",
  logo: {
    dark: cypressSvgDark,
    light: cypressSvgLight,
  },
};

export const playwright: Brand = {
  name: "Playwright",
  logo: playwrightSvg,
};

export const storybook: Brand = {
  name: "Storybook",
  logo: storybookSvg,
};

export const vitest: Brand = {
  name: "Vitest",
  logo: vitestSvg,
};

export const wdio: Brand = {
  name: "WebdriverIO",
  logo: wdioSvg,
};
