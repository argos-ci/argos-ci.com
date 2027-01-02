# Argos: open-source visual testing for Playwright, Storybook and Vitest

> Argos is an open-source visual regression testing platform for Playwright, Storybook, Vitest and Cypress, and an alternative to Chromatic and Percy. It makes visual changes obvious to your team and your AI agents, so you spot regressions, request fixes, and merge with confidence. Everything is reachable from the CLI, the MCP server and the REST API, so AI agents use it end to end.

Canonical: https://argos-ci.com/
Machine-readable map: https://argos-ci.com/llms.txt

## What Argos does

### 1. Diff: visual regression testing, pixels or any file

- Deterministic pixel diffing with iris, Argos's open-source diff engine (not AI), with
  capture defaults that wait for fonts and images, hide carets and scrollbars
  and pause GIFs, so a diff is a real change.
- Layout shifts, lined up: when a banner pushes the page down, iris finds what
  only moved and lines the two screenshots up, so the banner is the one change
  you see
  ([how it works](https://argos-ci.com/docs/learn/platform-fundamentals/how-argos-detects-visual-differences#layout-shifts)).
- Changed words, highlighted: when a text changes, iris picks out the words,
  red for the ones that are gone and green for the new ones
  ([how it works](https://argos-ci.com/docs/learn/platform-fundamentals/how-argos-detects-visual-differences#changed-words)).
- Diff sensitivity you choose: five presets from `strict` to `relaxed`
  (`standard` by default), or your own detectors, for the project or per
  screenshot with the SDK's `diff` option.
- Text diffs for Markdown, JSON, YAML, XML, HTML, CSS, JavaScript and plain
  text uploaded with the CLI or snapshotted from Vitest, and ARIA snapshots
  from Playwright, diffed line by line.
- SDKs for Playwright, Storybook, Vitest, Cypress, Puppeteer and WebdriverIO,
  or the CLI for any screenshot folder. Baselines come from your Git history.
  Setup per framework: https://argos-ci.com/integrations/playwright,
  https://argos-ci.com/integrations/storybook,
  https://argos-ci.com/integrations/vitest,
  https://argos-ci.com/integrations/cypress
- Learn more: https://argos-ci.com/diff

### 2. Review: one place for humans and agents to approve what changed

- Side-by-side or overlay views, keyboard shortcuts (`Y`/`N` to accept or
  reject), comments pinned to the exact pixel, an area or a text line,
  threads with mentions, reactions and resolve, all in real time.
- Your agent says why: the coding agent that wrote the change explains it next
  to the diff, one reason per cause, as expected, unexpected or unsure. You
  check it and approve the expected changes together; an explanation approves
  nothing by itself
  ([how it works](https://argos-ci.com/docs/learn/review-workflow/explain-changes-with-ai-agents)).
- Ask the people you need and follow each verdict: one rejection blocks the
  build, and without one a single approval passes it. Agents review too, from the CLI
  (`argos review create`), the MCP server or the REST API, with a personal
  API key so every verdict is attributed to a user.
- The result lands on the pull request as a check you can require and one
  comment Argos keeps up to date, and [automations](https://argos-ci.com/automations)
  tell the right people and follow up when a review stalls.
- Review from your phone: on a phone, the build page switches to a review
  screen made for touch (step through the changes, hold to see the baseline,
  accept or reject), and the rest of the app is laid out for phones too.
- Learn more: https://argos-ci.com/review

### 3. Stabilize: kill flakes and debug failures with full per-test history

- A flakiness score (0–100) and a flaky badge for every test, computed from
  your auto-approved builds, with the history of each recurring change and
  project and account-wide tests dashboards.
- Ignore a change once: Argos recognizes the same diff by its fingerprint and
  stays quiet, while new diffs still surface. Recurring flakes can be ignored
  automatically.
- Failure screenshots and Playwright traces upload with the build, every
  attempt kept, so you or your agent can debug from Argos.
- Learn more: https://argos-ci.com/stabilize

### 4. Deploy: free preview URLs for your Storybook or static site on every PR

- `argos deploy ./storybook-static` uploads any static build (Storybook, Vite,
  Next.js export, plain HTML) to an immutable preview URL. Each branch also
  gets a URL that follows its latest build, and production gets
  `<slug>.argos-ci.live` or your own custom domain (one CNAME, automatic TLS).
- Standard protection keeps previews behind Argos sign-in and production
  public; Pro can lock every deployment.
- The URL lands in the Argos pull request comment next to the visual build,
  with an `argos-deploy/<project>` status you can require in branch
  protection. Deployments never expire and don't count toward the screenshot
  quota.
- Learn more: https://argos-ci.com/deploy

## Automations: keep every review moving

- Workflows on a project, built on a canvas. A trigger starts them (Build
  Completed, Build Reviewed, Test Regressed, or a schedule every day, weekday
  or week), narrowed by conditions such as the branch, the review state or the
  screenshot counts.
- Steps post in Slack, Microsoft Teams or Discord, send an email, request a
  review or call a webhook. Paths branch on conditions, Delay holds a run up
  to 30 days, and Wait for review goes on with Approved, Rejected or Timed
  out, so a review that sits for a day gets a follow-up.
- A schedule sends a summary of the project's activity: builds, approvals,
  rejections and regressed tests.
- Agents build rules through the MCP server, the REST API, `argos automation`
  and the argos-automation skill.
- Learn more: https://argos-ci.com/automations

## Test balancing: run your tests faster, pay less for CI

- Argos splits Playwright and Vitest shards by how long each test takes, not by
  how many there are, so CI stops waiting for the slowest one. A few balanced
  machines are as fast as many split by count, and cost less. Add
  `balancing: true` to the Argos reporter and keep `--shard` as it is.
- Works with any test of these frameworks, with or without screenshots.
- Learn more: https://argos-ci.com/test-balancing

## For AI agents: your agents check their own work

They read what their change did, fix what they broke, show their work, and
explain what's left for you to approve.

- Agents fix what they broke: when Argos surfaces a change nobody asked for,
  the agent reads the build (`argos build snapshots <build> --needs-review`),
  corrects it and pushes again.
- Agents explain what's left: for each change that stays, the agent says why
  next to the diff (`argos explanation create`, or the
  `argos-explain-changes` skill). You check the reason and approve.
- Every pillar is reachable from the CLI (`@argos-ci/cli`), the
  [MCP server](https://argos-ci.com/docs/agents/mcp-server) at
  https://mcp.argos-ci.com (OAuth or personal API key) and the REST API
  at https://api.argos-ci.com/v2.
- `npx skills add https://argos-ci.com` installs the argos-cli,
  argos-pr-review, argos-explain-changes, argos-upload and argos-automation
  skills for Claude Code, Codex, Grok Build (formerly Cursor) and other
  skill-compatible agents.
- Agents show their work: `argos deploy` puts a live preview on the pull
  request, and `argos media upload` a screenshot or a recording
  ([media sharing](https://argos-ci.com/media-sharing)).
- Learn more: https://argos-ci.com/ai-agents

## Integrations and SDKs

GitHub, GitLab, Slack, Microsoft Teams and Discord. SDKs for Playwright,
Storybook, Cypress, Vitest and Puppeteer, plus a CLI for any framework.
Trusted by teams like Google, Meta, The Economist, Red Bull, Qonto,
ClickHouse, GitBook, Pydantic, Attio and Doctolib
([customers](https://argos-ci.com/customers)).

## Pricing: costs less, does more

<!-- pricing -->

Every Argos plan includes Storybook and static deployments. All plans:
[pricing](https://argos-ci.com/pricing).

## For agents

- Docs: https://argos-ci.com/docs (markdown map: https://argos-ci.com/docs/llms.txt)
- REST API: https://api.argos-ci.com/v2 (OpenAPI: https://api.argos-ci.com/v2/openapi.yaml)
- MCP server: https://mcp.argos-ci.com
- How to authenticate: https://argos-ci.com/auth.md
- API catalog: https://argos-ci.com/.well-known/api-catalog
- Every page on this site as markdown: send `Accept: text/markdown`, or read `/md/<path>` (e.g. https://argos-ci.com/md/deploy)

## Get started

Ask your coding agent (Claude Code, Codex, Grok Build) to do it, at the root of
your repository:

```
Set up Argos visual testing in this repository. Read https://argos-ci.com/docs/quickstart.md and follow "Install with an AI agent".
```

It finds your test framework, installs the SDK, takes the first screenshots in
your tests and passes `ARGOS_TOKEN` in your CI workflow. What's left for you is
to create the project, add its API key to your CI secrets and open a pull
request.

Or do it yourself:

1. Sign up at https://app.argos-ci.com/signup (GitHub, GitLab, or Google).
2. Install the SDK of the test framework you already use: `npm i --save-dev @argos-ci/playwright` (or `@argos-ci/storybook`, `@argos-ci/vitest`, `@argos-ci/cypress`, `@argos-ci/puppeteer`, `@argos-ci/webdriverio`, or `@argos-ci/cli` for any screenshot folder).
3. Take a screenshot in a test. With Playwright: `await argosScreenshot(page, "homepage")`.
4. Open a pull request: Argos compares the screenshots and posts a check that waits for your decision.

Quickstart: https://argos-ci.com/docs/quickstart
