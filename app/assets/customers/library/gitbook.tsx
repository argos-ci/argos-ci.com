import gitbookLogo140x48Dark from "../140x48/gitbook-dark.svg";
import gitbookLogo140x48 from "../140x48/gitbook.svg";
import gitbookLogoAdjustedDark from "../adjusted/gitbook-dark.svg";
import gitbookLogoAdjusted from "../adjusted/gitbook.svg";
import gitbookEmblem from "../emblem/gitbook.svg";
import samyPesseAvatar from "../people/samy-pesse.jpg";
import type { CustomerCompany, CustomerQuote, CustomerUser } from "../types";

export const gitbook = {
  logo: {
    adjusted: { light: gitbookLogoAdjusted, dark: gitbookLogoAdjustedDark },
    "140x48": { light: gitbookLogo140x48, dark: gitbookLogo140x48Dark },
    emblem: gitbookEmblem,
  },
  name: "GitBook",
  url: "https://gitbook.com",
  storyUrl: "/customers/gitbook",
  about: "GitBook is the docs platform for technical teams and AI agents.",
  industry: "Documentation Tools, SaaS",
  size: "10-50",
  founded: "2014",
  argosPlan: "Enterprise",
} satisfies CustomerCompany;

const samyPesse: CustomerUser = {
  avatar: samyPesseAvatar,
  name: "Samy Pessé",
  title: "CTO of GitBook",
};

export const gitbookQuote: CustomerQuote = {
  company: gitbook,
  text: (
    <>
      Argos has become a cornerstone of our testing process. Its ability to
      catch visual issues early has{" "}
      <strong>saved us countless hours of manual QA</strong> and protected the
      integrity of our product for millions of users.
    </>
  ),
  author: samyPesse,
};

export const gitbookAgentQuote: CustomerQuote = {
  company: gitbook,
  text: (
    <>
      Our agents open pull requests all day. Argos shows us{" "}
      <strong>exactly what each one changed</strong>, so reviewing AI-written
      code went from <strong>stressful to routine</strong>.
    </>
  ),
  author: samyPesse,
};

export const gitbookPreviewQuote: CustomerQuote = {
  company: gitbook,
  text: (
    <>
      Every pull request now comes with{" "}
      <strong>a link to the real thing</strong>. When Argos flags a screenshot,
      we open the preview it came from and{" "}
      <strong>see the change in context in seconds</strong>.
    </>
  ),
  author: samyPesse,
};

export const gitbookGrowthQuote: CustomerQuote = {
  company: gitbook,
  text: (
    <>
      We run <strong>ten times more visual tests than in 2024</strong>, and
      reviewing them takes less of our time, not more. Argos clears out the
      flaky noise, our agents do a first review, and{" "}
      <strong>our engineers focus on the changes that matter</strong>.
    </>
  ),
  author: samyPesse,
};
