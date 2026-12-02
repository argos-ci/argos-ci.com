import { execFileSync } from "node:child_process";

/**
 * Run git in the current directory, or return null when it fails (no git, or
 * not a checkout, as in a deploy uploaded without its `.git`). Pathspecs are
 * literal, so a folder like `app/integrations/[slug]` is not a glob.
 */
function git(args: string[]): string | null {
  try {
    return execFileSync("git", ["--literal-pathspecs", ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

let isShallow: boolean | undefined;

/**
 * Whether the checkout holds only the latest commits. Vercel clones about 10
 * commits deep (unless the project sets `VERCEL_DEEP_CLONE=true`), and
 * actions/checkout a single one.
 */
function isShallowClone(): boolean {
  isShallow ??= git(["rev-parse", "--is-shallow-repository"]) === "true";
  return isShallow;
}

/**
 * When the files at `paths` last changed, as an ISO date: the committer date
 * of the last commit on the first-parent chain of HEAD that touched one of
 * them. On main that chain is made of the pull request merges, so a change is
 * dated when it was merged and deployed, not when it was written on its
 * branch.
 *
 * Returns null when the history can't tell: outside a git checkout, for files
 * no commit touched, or when the last commit found is the one a shallow clone
 * stops at. That commit shows no parent, so it looks like it added every file
 * and dates none of them.
 */
export function getLastCommitDate(paths: readonly string[]): string | null {
  const output = git([
    "log",
    "--first-parent",
    "-1",
    "--format=%cI %P",
    "--",
    ...paths,
  ]);
  if (!output) {
    return null;
  }
  const [date, ...parents] = output.split(" ");
  if (!date || (parents.length === 0 && isShallowClone())) {
    return null;
  }
  return new Date(date).toISOString();
}
