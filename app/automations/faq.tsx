import { Code } from "@/components/Code";
import { FAQQuestion } from "@/components/FAQAccordion";
import { Link } from "@/components/Link";

export const AUTOMATIONS_QUESTIONS: FAQQuestion[] = [
  {
    name: "What are Argos automations?",
    answer: (
      <>
        <p>
          Automations are workflows on an Argos project, built on a canvas. A
          trigger starts them: a build completes or is reviewed, a test
          regresses, or a schedule comes. Their steps post in Slack, Microsoft
          Teams or Discord, send an email, request a review, or call a webhook,
          and they can branch into paths, wait, and follow up when nobody
          reviews in time. Start from a recipe, or from an empty canvas. See{" "}
          <Link href="/docs/learn/automations">Automations</Link>.
        </p>
      </>
    ),
    textAnswer:
      'Automations are workflows on an Argos project, built on a canvas. A trigger starts them: a build completes or is reviewed, a test regresses, or a schedule comes. Their steps post in Slack, Microsoft Teams or Discord, send an email, request a review, or call a webhook, and they can branch into paths, wait, and follow up when nobody reviews in time. Start from a recipe, or from an empty canvas. See <a href="/docs/learn/automations">Automations</a>.',
  },
  {
    name: "What can trigger an automation?",
    answer: (
      <>
        <p>
          Three events: <strong>Build Completed</strong>,{" "}
          <strong>Build Reviewed</strong> and <strong>Test Regressed</strong>.
          Conditions narrow them: the build&apos;s conclusion, type, mode or
          name, its branch (a glob such as <Code>release/*</Code>), the review
          state and the reviewer, screenshot counts (flaky changes included),
          and the test name. Match all of them or any, and negate each one.
        </p>
        <p>
          Or a <strong>Schedule</strong>: every day, every weekday or every
          week, at a time, in your time zone. A scheduled rule sends a summary
          of the project&apos;s activity since the last one. See{" "}
          <Link href="/docs/learn/automations/triggers-and-conditions">
            Triggers and conditions
          </Link>
          .
        </p>
      </>
    ),
    textAnswer:
      "Three events: Build Completed, Build Reviewed and Test Regressed. Conditions narrow them: the build's conclusion, type, mode or name, its branch (a glob such as release/*), the review state and the reviewer, screenshot counts (flaky changes included), and the test name. Match all of them or any, and negate each one. Or a Schedule: every day, every weekday or every week, at a time, in your time zone. A scheduled rule sends a summary of the project's activity since the last one. See <a href=\"/docs/learn/automations/triggers-and-conditions\">Triggers and conditions</a>.",
  },
  {
    name: "How does Wait for review work?",
    answer: (
      <>
        <p>
          <strong>Wait for review</strong> holds a run until the build is
          approved or rejected, or until its timeout. It then goes on with one
          of three paths: <strong>Approved</strong>, <strong>Rejected</strong>{" "}
          or <strong>Timed out</strong>. A comment doesn&apos;t end the wait. A
          newer build of the same pull request cancels it, so nobody gets
          reminded about a build that was replaced.
        </p>
        <p>
          <strong>Delay</strong> holds a run from 1 minute to 30 days, then goes
          on with the next step. See{" "}
          <Link href="/docs/learn/automations/steps#wait-for-review">
            Wait for review
          </Link>
          .
        </p>
      </>
    ),
    textAnswer:
      'Wait for review holds a run until the build is approved or rejected, or until its timeout. It then goes on with one of three paths: Approved, Rejected or Timed out. A comment doesn\'t end the wait. A newer build of the same pull request cancels it, so nobody gets reminded about a build that was replaced. Delay holds a run from 1 minute to 30 days, then goes on with the next step. See <a href="/docs/learn/automations/steps#wait-for-review">Wait for review</a>.',
  },
  {
    name: "Can an automation email people outside my team?",
    answer: (
      <>
        <p>
          Yes, once they confirm. Add an address to a{" "}
          <strong>Send an email</strong> step and Argos emails it once to ask.
          Until the person confirms, steps skip that address. Every automation
          email has an unsubscribe link, and members can turn automation emails
          off in their notification settings. See{" "}
          <Link href="/docs/learn/automations/automation-emails#addresses-outside-the-team">
            Addresses outside the team
          </Link>
          .
        </p>
      </>
    ),
    textAnswer:
      'Yes, once they confirm. Add an address to a Send an email step and Argos emails it once to ask. Until the person confirms, steps skip that address. Every automation email has an unsubscribe link, and members can turn automation emails off in their notification settings. See <a href="/docs/learn/automations/automation-emails#addresses-outside-the-team">Addresses outside the team</a>.',
  },
  {
    name: "Can I test an automation before it runs?",
    answer: (
      <>
        <p>
          Yes. Each Slack, Microsoft Teams, Discord and email step has a test
          button, such as <strong>Send test email</strong>, that sends it once
          on the project&apos;s latest event of the kind. A test email goes to
          you only. Once the rule runs, each run shows on the canvas with the
          path it took, and a failed action says why. See{" "}
          <Link href="/docs/learn/automations/testing-and-runs">
            Testing and runs
          </Link>
          .
        </p>
      </>
    ),
    textAnswer:
      'Yes. Each Slack, Microsoft Teams, Discord and email step has a test button, such as Send test email, that sends it once on the project\'s latest event of the kind. A test email goes to you only. Once the rule runs, each run shows on the canvas with the path it took, and a failed action says why. See <a href="/docs/learn/automations/testing-and-runs">Testing and runs</a>.',
  },
  {
    name: "Can an AI agent build automations?",
    answer: (
      <>
        <p>
          Yes. Every automation operation is in the REST API, the MCP server and
          the <Code>argos automation</Code> commands of the CLI. The{" "}
          <Code>argos-automation</Code> agent skill teaches an agent to turn a
          description into a rule: find the channels and people it can reach,
          send a test, create the rule, then read its runs. See{" "}
          <Link href="/docs/learn/automations/build-automations-with-ai-agents">
            Build automations with AI agents
          </Link>
          .
        </p>
      </>
    ),
    textAnswer:
      'Yes. Every automation operation is in the REST API, the MCP server and the argos automation commands of the CLI. The argos-automation agent skill teaches an agent to turn a description into a rule: find the channels and people it can reach, send a test, create the rule, then read its runs. See <a href="/docs/learn/automations/build-automations-with-ai-agents">Build automations with AI agents</a>.',
  },
  {
    name: "What's the difference between automations and webhooks?",
    answer: (
      <>
        <p>
          A <Link href="/docs/learn/integrations/webhooks">webhook</Link>{" "}
          receives every event it subscribes to, from every project it covers,
          for your code to act on. An automation reacts to the events of one
          project, filters them with conditions, and runs steps. One of those
          steps can call your webhook with the event.
        </p>
      </>
    ),
    textAnswer:
      'A <a href="/docs/learn/integrations/webhooks">webhook</a> receives every event it subscribes to, from every project it covers, for your code to act on. An automation reacts to the events of one project, filters them with conditions, and runs steps. One of those steps can call your webhook with the event.',
  },
  {
    name: "Which plans include automations?",
    answer: (
      <>
        <p>
          Automations run on team projects, on the{" "}
          <Link href="/pricing">Pro and Enterprise plans</Link>. Project
          administrators create, test, pause and delete them. Connecting Slack,
          and adding Microsoft Teams or Discord channels and webhooks, takes a
          team owner first.
        </p>
      </>
    ),
    textAnswer:
      'Automations run on team projects, on the <a href="/pricing">Pro and Enterprise plans</a>. Project administrators create, test, pause and delete them. Connecting Slack, and adding Microsoft Teams or Discord channels and webhooks, takes a team owner first.',
  },
];
