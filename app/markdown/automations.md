# Argos Automations: no build left waiting for review

> Argos automations are workflows for visual testing. On a build, a review, a regressed test or a schedule, they post in Slack, Microsoft Teams or Discord, email the team, request a review, and follow up when nobody reviews in time.

Canonical: https://argos-ci.com/automations
Documentation: https://argos-ci.com/docs/learn/automations

An **automation** is a rule on an Argos project, built on a canvas: a trigger,
then steps that run in order. It is how a team stops watching Argos: the build
that needs a review reaches the right channel, the review that sits for a day
gets a follow-up, and a scheduled summary tells the team how the week went.

## Triggers and conditions

- Events: **Build Completed**, **Build Reviewed** and **Test Regressed** (a
  test marked as resolved changes again).
- Conditions under **Only when** narrow them: build conclusion, type, mode and
  name, branch (glob patterns such as `release/*`), review state and reviewer,
  screenshot counts (flaky changes counted apart), test name. Match all
  conditions or any, and negate each one.
- Or a **Schedule**: every day, every weekday or every week, at a time on the
  hour or half hour, in a chosen time zone. A scheduled rule sends a summary of
  the project's activity since the previous one (builds, approved, rejected,
  snapshots regressed), and sends nothing when the period had no activity.

## Steps

- Actions: **Post in Slack**, **Post in Microsoft Teams**, **Post in
  Discord**, **Call a webhook** (one of your team's webhooks, with the event),
  **Request a review**, **Send an email** (to project members, and to outside
  addresses once they confirm).
- **Paths** split a rule on conditions, with an Otherwise path.
- **Delay** holds a run from 1 minute to 30 days.
- **Wait for review** holds a run until the build is approved or rejected, or
  until its timeout, then goes on with **Approved**, **Rejected** or **Timed
  out**. A comment doesn't end the wait, and a newer build of the same pull
  request cancels it.

## Build, test and follow

- Four recipes to start from: post in Slack when a build needs review, remind
  reviewers after a day, a weekly activity summary by email, an alert when a
  test regresses.
- Each Slack, Microsoft Teams, Discord and email step has a test button that
  sends it once on the project's latest event of the kind. A test email goes
  to the tester only.
- Recent runs show on the canvas: the path each run took, where it waits, and
  why an action failed or a run was cancelled.
- Pause a rule to stop it and keep its history, resume it, or delete it.
- Emails to outside addresses go only to addresses that confirmed. Every
  automation email has an unsubscribe link, and members can turn automation
  emails off in their notification settings.

Automations run on team projects, on the Pro and Enterprise plans. Project
administrators manage them.

## For AI agents

Every automation operation is in the REST API, the MCP server
(`mcp.argos-ci.com`) and the `argos automation` commands of the CLI. The
`argos-automation` agent skill teaches an agent to build a rule from a
description: list what actions can reach, send a test, create the rule, then
read its runs.

```bash
npx skills add https://argos-ci.com
export ARGOS_PROJECT=acme/web
argos automation targets --json
argos automation test --event build.completed \
  --actions-file actions.json
argos automation create --definition-file rule.json
argos automation runs <ruleId> --json
```

## Links

- Automations: https://argos-ci.com/docs/learn/automations
- Triggers and conditions: https://argos-ci.com/docs/learn/automations/triggers-and-conditions
- Steps: https://argos-ci.com/docs/learn/automations/steps
- Scheduled summaries: https://argos-ci.com/docs/learn/automations/scheduled-summaries
- Automation emails: https://argos-ci.com/docs/learn/automations/automation-emails
- Testing and runs: https://argos-ci.com/docs/learn/automations/testing-and-runs
- Build automations with AI agents: https://argos-ci.com/docs/learn/automations/build-automations-with-ai-agents
- Review: https://argos-ci.com/review
- For AI agents: https://argos-ci.com/ai-agents
