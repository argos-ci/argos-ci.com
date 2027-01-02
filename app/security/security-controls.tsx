import {
  BotIcon,
  DatabaseIcon,
  EyeOffIcon,
  KeyRoundIcon,
  ListChecksIcon,
  LockIcon,
  ScanEyeIcon,
  ShieldCheckIcon,
  TerminalIcon,
  type LucideIcon,
} from "lucide-react";

export type SecurityHighlight = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const SECURITY_HIGHLIGHTS: SecurityHighlight[] = [
  {
    icon: ScanEyeIcon,
    title: "Open source, auditable",
    description:
      "Every line of the platform and the SDKs is public. Read the code, verify our claims, and send a PR.",
  },
  {
    icon: KeyRoundIcon,
    title: "Encrypted access tokens",
    description:
      "Your GitHub and GitLab access tokens are encrypted at rest, never stored in plain text.",
  },
  {
    icon: DatabaseIcon,
    title: "Screenshots on secure S3",
    description:
      "Stored on AWS S3 in the US and replicated to the EU, encrypted at rest and in transit with modern protocols.",
  },
  {
    icon: ShieldCheckIcon,
    title: "SOC 2 Type II",
    description:
      "Independently audited controls across infrastructure, access management, and data protection.",
  },
  {
    icon: EyeOffIcon,
    title: "No source code access",
    description:
      "Argos never needs your source. An optional GitHub mode works without any content permission.",
  },
  {
    icon: LockIcon,
    title: "Least-privilege access",
    description:
      "Access to your data is role-based, logged, and monitored, and deleted when you leave.",
  },
];

export const AUDIT_LOG_HIGHLIGHTS: SecurityHighlight[] = [
  {
    icon: ListChecksIcon,
    title: "Every sensitive change",
    description:
      "Members, invites and roles, SSO, SCIM and sign-in rules, API keys, billing, webhooks and project settings, with the values before and after.",
  },
  {
    icon: BotIcon,
    title: "Humans and agents",
    description:
      "Each entry names who acted and how they signed in, and the CLI, MCP client or coding agent they went through.",
  },
  {
    icon: TerminalIcon,
    title: "In the app, API, CLI and MCP",
    description:
      "Filter by action, person and date in Team Settings, or ask your agent: the same log is in the REST API, the CLI and the MCP server.",
  },
];

export function SecurityHighlights(props: { highlights: SecurityHighlight[] }) {
  const { highlights } = props;
  return (
    <div className="-mb-px grid w-full grid-cols-1 border-t text-left sm:grid-cols-2 lg:grid-cols-3">
      {highlights.map((highlight) => {
        const Icon = highlight.icon;
        return (
          <div
            key={highlight.title}
            className="flex flex-col gap-3 border-r border-b p-6 max-sm:border-r-0 sm:max-lg:nth-[2n]:border-r-0 md:p-10 lg:nth-[3n]:border-r-0"
          >
            <div className="flex size-10 items-center justify-center rounded-lg border bg-app">
              <Icon className="size-5 text-(--violet-9)" strokeWidth={1.5} />
            </div>
            <h4 className="text-lg font-medium">{highlight.title}</h4>
            <p className="text-sm leading-relaxed text-low">
              {highlight.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
