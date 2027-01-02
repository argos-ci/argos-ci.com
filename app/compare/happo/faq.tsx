import { FAQAccordion, FAQQuestion } from "@/components/FAQAccordion";
import { faq } from "@/components/InlineMarkdown";
import {
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_PRO_FLAT_SCREENSHOT_COUNT,
  ARGOS_SCREENSHOT_PRICE,
  ARGOS_STORYBOOK_SCREENSHOT_PRICE,
} from "@/lib/constants";
import { COMPETITORS, formatCheckedAt } from "@/lib/pricing";

const included = ARGOS_PRO_FLAT_SCREENSHOT_COUNT.toLocaleString("en-US");

export const HAPPO_QUESTIONS: FAQQuestion[] = [
  faq(
    "Is Argos a good Happo alternative?",
    "If your tests already run in one browser and you want the review on the pull request, yes: Argos takes the screenshot in your test, picks the baseline from your Git history, and adds text diffs, preview deployments and Playwright traces. If you need the same component rendered in Chrome, Firefox, Safari and Edge on every run, Happo's cloud rendering is built for that.",
  ),
  faq(
    "How does Happo render screenshots?",
    "Happo's CLI uploads your suite, and Happo renders every snapshot in each target browser on its own servers. A snapshot is one component variant in one browser, so testing in three browsers counts three snapshots. Argos uses the screenshot your test took in CI.",
  ),
  faq(
    "How do Happo and Argos prices compare?",
    `As of ${formatCheckedAt(COMPETITORS.happo.checkedAt)}, Happo is free up to 5,000 snapshots a month, then $0.004 per snapshot up to 66,000, $0.003 up to 300,000 and $0.002 up to a million. Its Team plan is $199/month for 66,000 snapshots and Pro $599/month for 300,000. Argos Pro is $${ARGOS_PRO_FLAT_PRICE}/month for ${included} screenshots, then $${ARGOS_SCREENSHOT_PRICE} per screenshot, or $${ARGOS_STORYBOOK_SCREENSHOT_PRICE} for Storybook screenshots, and its free plan of 5,000 a month is for individual developers. In one browser, Argos costs less between 30,000 and 200,000 screenshots a month, and up to about 970,000 when they come from Storybook; Happo costs less outside that range. Each extra browser on Happo counts as another snapshot.`,
  ),
  faq(
    "Is Happo open source?",
    "Its `happo` client is MIT-licensed; the rendering service is commercial. Argos is open source end to end, the platform included.",
  ),
  faq(
    "How do I move from Happo to Argos?",
    "Capture your stories or pages with the Argos SDK for your framework instead of uploading them to Happo, then run your tests in CI with `ARGOS_TOKEN` set. Start from [Storybook](/integrations/storybook), [Playwright](/integrations/playwright) or [Cypress](/integrations/cypress).",
  ),
];

export function FAQ() {
  return <FAQAccordion questions={HAPPO_QUESTIONS} />;
}
