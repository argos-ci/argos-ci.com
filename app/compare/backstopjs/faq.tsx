import { Code } from "@/components/Code";
import { FAQAccordion, FAQQuestion } from "@/components/FAQAccordion";
import { faq } from "@/components/InlineMarkdown";
import { Link } from "@/components/Link";
import { formatCheckedAt } from "@/lib/pricing";

import { comparison } from "./comparison";

export const BACKSTOPJS_QUESTIONS: FAQQuestion[] = [
  {
    name: "What is the difference between BackstopJS and Argos?",
    answer: (
      <>
        <p>
          <strong>BackstopJS</strong> is a self-hosted tool: you describe
          scenarios in <Code>backstop.json</Code>, capture baselines to a local
          folder, and diff them on your machine or CI.
        </p>
        <p>
          <strong>Argos</strong> keeps the same idea, visit a page, screenshot
          it, diff it, but selects baselines from your Git history in the cloud,
          runs the comparison consistently across machines, and turns every
          change into a reviewable pull request check.
        </p>
      </>
    ),
    textAnswer:
      "BackstopJS is a self-hosted tool: you describe scenarios in backstop.json, capture baselines to a local folder, and diff them on your machine or CI. Argos keeps the same idea but selects baselines from your Git history in the cloud, runs the comparison consistently across machines, and turns every change into a reviewable pull request check.",
  },
  {
    name: "Do I have to rewrite my backstop.json scenarios?",
    answer: (
      <>
        <p>
          You translate them into a small Playwright test: scenario URLs and
          selectors become <strong>argosScreenshot()</strong> calls, and{" "}
          <Code>viewports</Code> become responsive viewports. The{" "}
          <Link href="/docs/learn/how-to-guides/migrate-to-argos/from-backstopjs">
            migration guide
          </Link>{" "}
          maps every BackstopJS concept to its Argos equivalent.
        </p>
      </>
    ),
    textAnswer:
      "You translate them into a small Playwright test: scenario URLs and selectors become argosScreenshot() calls, and viewports become responsive viewports. The migration guide maps every BackstopJS concept to its Argos equivalent.",
  },
  {
    name: "Where do baselines and approvals live?",
    answer: (
      <p>
        In the cloud. BackstopJS stores baselines in a local{" "}
        <Code>bitmaps_reference/</Code> folder and approves with{" "}
        <Code>backstop approve</Code> on one machine. Argos stores baselines
        from your Git history and lets your whole team review and approve
        changes on the pull request, with full history.
      </p>
    ),
    textAnswer:
      "In the cloud. BackstopJS stores baselines in a local bitmaps_reference/ folder and approves with backstop approve on one machine. Argos stores baselines from your Git history and lets your whole team review and approve changes on the pull request, with full history.",
  },
  {
    name: "Is Argos also open source?",
    answer: (
      <p>
        Yes, under the MIT license. The difference is what you maintain: your
        tests still take the screenshots in CI, and Argos handles storage,
        comparison, parallel builds and the pull request integration.
      </p>
    ),
    textAnswer:
      "Yes, under the MIT license. The difference is what you maintain: your tests still take the screenshots in CI, and Argos handles storage, comparison, parallel builds and the pull request integration.",
  },
  faq(
    "Is BackstopJS still maintained?",
    `Its last release, 6.3.25, came out in September 2024. In September 2026 its creator posted that the project needs a new maintainer, and in October 2026 added one on GitHub and npm; no new version had shipped by ${formatCheckedAt(comparison.checkedAt)}. It still works for what it does, but until releases resume, if your stack moves to newer Playwright or Node versions, you are the one keeping it running.`,
  ),
];

export function FAQ() {
  return <FAQAccordion questions={BACKSTOPJS_QUESTIONS} />;
}
