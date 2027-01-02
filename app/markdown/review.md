# Argos Review: one place for humans and agents to approve what changed

> Baseline and changes side by side, comments pinned to the exact pixel, approve or reject with a keystroke. Every reviewer's verdict counts on its own, including the agent reviewing from the CLI, and the result lands on the pull request as a check.

Canonical: https://argos-ci.com/review
Documentation: https://argos-ci.com/docs/learn/review-workflow/review-a-build

**Review** is the third of Argos' four steps for a pull request: deploy it,
diff what changed, review it together, and stabilize the tests behind it. The
build page is where a team, and the agents working with it, decide what to do
with the changes a build detected.

## Review diffs at full speed

- The build page shows each snapshot's **baseline** next to its **changes**
  and highlights the visual diff. **Split view** (the default), **single view**
  switching between baseline and changes, a **changes overlay** whose color and
  opacity you pick from the toolbar, a highlighter that flashes the changed
  regions, and fit-or-expand with zoom and pan kept in sync between the panes.
- **Layout shifts, lined up.** When a banner or a taller element pushes the
  page down, the baseline and the changes are lined up, with a blank where one
  has rows the other lacks, so content that moved sits side by side. The
  overlay shows only what changed: content that only moved is left out of it,
  out of the highlighter and out of `J` / `K`. Blocks that moved sideways, and
  those no cut can line up, are outlined in both panes. `⇧ D` switches back to
  the screenshots as captured. See
  [layout shifts](https://argos-ci.com/docs/learn/platform-fundamentals/how-argos-detects-visual-differences#layout-shifts).
- Keyboard shortcuts: `↑` / `↓` previous or next snapshot, `←` / `→` show only
  the baseline or the changes, `S` side-by-side, `D` overlay, `⇧ D` layout
  shift view, `H` highlight,
  `J` / `K` previous or next change, `Space` fit to screen, `Y` / `N` accept or
  reject a change, `I` ignore a flaky change, `C` comment tool, `↵` review
  popover, `?` the full list.
- Submit a review as **Comment**, **Reject**, or **Approve**, with an optional
  Markdown summary (required for a Comment review). A progress chip such as
  `2 / 3 reviewed` tracks how many changes you have reviewed. Every review stays
  in the build's history.
- Reference a screenshot from either pane: copy a direct link, copy an embed as
  Markdown, or download the screenshot, its diff mask, or the composed changes.
- The snapshot list groups snapshots by status (the default) or **by test**:
  one section per test, its screenshots in the order the test took them, the
  tests with a change first, and a status on every snapshot. Show the list as
  screenshots or as a compact list of names; your choice is kept for every
  build.

## Review from your phone

On a phone (under 768px wide, or a phone held in landscape), the build page
switches to a review screen of its own. Your verdict counts the same as one
given from a computer.

- The screenshot takes the screen, with a strip on its left locating the
  changes. One row of buttons below it follows the order a change is checked:
  comment, **Next change**, the changes overlay, the other side, reject,
  accept.
- **Next change** says how many changes there are, then zooms to each one in
  turn (`2 / 3`). Tap either edge of the screenshot for the previous or next
  snapshot; pinch to zoom, double tap to fit.
- Hold the switch button to see the other side until you let go. The side
  menu picks **Baseline**, **Changes**, **Swipe**, or **Onion skin**.
- Accept and reject fill solid once given. Accepting moves straight to the
  next snapshot, so a stamp flashes over the screenshot to confirm it landed.
- Tap the snapshot's name for the list: search, status chips, review progress
  per group, and **Submit review** at the bottom. **Details** has the
  Snapshot, Build, and Activity tabs, with the metadata, the comments, and
  **Ignore change**. Both sheets drag up to the full screen.
- Builds, analytics, settings, and team pages are laid out for phones too:
  menus with larger rows, tables that scroll inside their box, and fields
  Safari does not zoom into.
- Left to a computer: side by side, the overlay color and opacity, and the
  screenshot's copy, embed, and download actions.

## Every reviewer's verdict counts

- Request one or more project members as reviewers. Each reviewer's verdict is
  tracked individually (**Approved**, **Rejected**, **Commented**,
  **Pending**, or **Dismissed**), and a new review never overwrites someone
  else's.
- Only each reviewer's latest review counts, dismissed reviews are ignored, and
  two rules decide the build: **one rejection blocks** (the build is rejected
  even if others approved); **otherwise, one approval passes**. Comment reviews
  and pending requests do not affect the outcome. To unblock a rejected build,
  the rejecting reviewer submits a new review or an administrator dismisses the
  rejection.
- A review submitted from the CLI or the API is attributed to the token's
  user, so an agent's verdict appears under the person who ran it.
- Comments pin to a point or an area of a screenshot, or to a line range in a
  text snapshot (Markdown, JSON, and other non-image files). They are written in Markdown
  with `/` slash commands and @mentions; reply in threads, react with emoji,
  resolve and reopen.
- Draft reviews: comments gather into a pending review only you can see until
  you submit, then everyone is notified at once. Hold Alt to post a single
  comment immediately. In-progress comments are saved locally.
- Real time: comments, reactions, resolutions, and decisions update live.
  Presence dots show who is on the build; user cards show role and local time.
  Notifications arrive as one digest per build, with a subscribe toggle in the
  Activity section.
- Who can review: team Owners and Members, or Contributors holding the Project
  Reviewer or Project Administrator role (Enterprise). Dismissing another
  person's review requires an administrator-level role.

## Know why it changed

A diff shows what changed, not why. The coding agent that wrote the code can
attach an **explanation** to the snapshots, one for each cause, and reviewers
read it next to the diff.

- Each explanation covers every change with the same cause and has a verdict
  (**Expected**, **Unexpected** or **Unsure**), a reason in plain text, and its
  author: the user whose API key or session wrote it, with the agent that did
  it for them.
- On the build's overview, the **Explanations** card lists the unexpected and
  unsure ones first. **Approve** accepts every change of an expected
  explanation at once; the others only offer a closer look.
- An explanation approves nothing and doesn't change the build's status. The
  changes the agent left out are counted and listed under **No explanation**.
- An explanation follows its changes to the next builds of the branch, while
  they stay identical.
- Ask for them with the skill: `Use $argos-explain-changes to explain the
  snapshot changes of this branch.` Without skills, agents use
  `argos explanation create` or the MCP server. A personal API key or
  `argos login` is required, since an explanation is attributed to a user.
- Guide: https://argos-ci.com/docs/learn/review-workflow/explain-changes-with-ai-agents

## The verdict lands on your pull request

- GitHub commit statuses, posted on the pull request's head commit: `argos`
  (default), `argos/<build-name>` (named build), `argos/<project-name>` and
  `argos/<project-name>/<build-name>` (several projects on one repository), and
  `argos/summary`, the summary check combining all builds on a commit. Use
  these exact names as required status checks in branch protection.
- While changes await review, a status reports failure by default. A project
  can report it as pending instead (running on GitLab), so visual changes do
  not read as a broken build.
- Summary check options: add it only when a commit has more than one build
  (default), always, or never. It never replaces the individual statuses.
- One pull request comment, edited in place on every update: each build's
  status, an Inspect link, and a **Details** column such as `2 added` or
  `4 changed, 3 ignored`; deployments are listed with their preview URLs,
  whether Argos hosts them or Vercel, Netlify or Cloudflare does. The comment can be disabled in the project settings.
- GitLab: commit statuses on merge requests through a bot user, with baseline
  selection from your commit history. No comment on GitLab.
- Auto-approved branches (`main` by default, or any pattern you configure) are
  approved automatically so they can serve as baselines without a manual
  review. Turn auto-approval off and every build needs a review, base branch
  included. A build with an active rejection can never be a baseline.
- Automations: workflows on a project, built on a canvas. A trigger starts
  them: Build Completed, Build Reviewed or Test Regressed, narrowed by
  conditions (build conclusion, type, mode, name, branch glob, review state,
  reviewer, screenshot counts including flaky changes, test name; all or any,
  each negatable), or a Schedule (every day, weekday or week, at a time, in a
  time zone) that sends a summary of the project's activity. Steps: post in
  Slack, Microsoft Teams or Discord, call a webhook, request a review, send an
  email (to members, and to outside addresses once they confirm); **Paths**
  that branch on conditions, with Otherwise; **Delay** (1 minute to 30 days);
  **Wait for review**, which goes on with Approved, Rejected or Timed out.
  Four recipes to start from, a test send on Slack, Teams, Discord and email
  steps, recent runs drawn on the canvas, pause, resume and delete. Pro and
  Enterprise plans, managed by project administrators. Agents build rules
  through the REST API, the MCP tools, `argos automation` CLI commands and
  the `argos-automation` skill.
- Webhooks: Argos posts a signed request to your endpoint when a build
  completes or is reviewed, a deployment is created or ready, a test
  regresses, or a scheduled automation sums up the project's activity. Set
  them up in your account settings, for every project or only some.

## Agents show their work

With Argos media sharing, an agent uploads a screenshot or a screen recording
from the terminal (`argos media upload <file> --branch <branch>`), the file is
staged on its branch, and Argos posts it on the pull request the moment it
opens, in one managed comment. Reviewers pin comments on the exact spot; the
agent reads them back, fixes the code and updates the same link. Details:
https://argos-ci.com/media-sharing

## For AI agents

An agent reads a build with a project API key and decides with a personal API
key; the review is attributed to that user and checked against their project
permissions. Argos still performs the deterministic comparison: agents use
build data as review evidence and do not replace your team's ownership of
review decisions.

```bash
npx skills add https://argos-ci.com

# Read: a project API key is enough
argos build get <build>
argos build snapshots <build> --needs-review --json

# Decide: needs a personal API key
argos review create <build> --event approve \
  --body "Matches the PR intent."
argos comment list <build> --json
```

- **Skills**: `argos-pr-review` runs the whole workflow: find the build from
  the pull request, inspect the snapshots that need review, summarize the
  changes, approve or request changes. Prompt: `Use $argos-pr-review to review
  this pull request with its Argos build.` The `argos-cli` skill covers the
  commands, flags, authentication, and output formats.
  https://argos-ci.com/docs/agents/agent-skills
- **CLI**: `argos review create <build> --event approve|reject|comment
  [--body]`, `argos review list`, `argos review dismiss`, `argos review reviewer
  list|add|remove`, `argos comment list|create|resolve|react …`. Read-only
  commands (`build get`, `build snapshots --needs-review`) accept a project
  API key; everything attributed to a user needs a personal API key or
  `argos login`. https://argos-ci.com/docs/reference/argos-command-line-interface-cli#reviewing-and-commenting
- **MCP**: https://mcp.argos-ci.com exposes every review and comment operation
  as a tool. Scopes: `projects:read` to inspect builds, `reviews:write` for
  reviews and review requests, `comments:write` for comments. Project API keys
  are not accepted; authenticate with OAuth or a personal API key.
  https://argos-ci.com/docs/agents/mcp-server
- **REST API**: submit, list, and dismiss reviews; create, read, update, and
  delete comments and replies; add and remove reactions; resolve or reopen
  threads. https://argos-ci.com/docs/api-reference
- Guide: https://argos-ci.com/docs/learn/review-workflow/review-builds-with-ai-agents

## Related

- Deploy: free preview URLs for your Storybook or static site on every PR:
  https://argos-ci.com/deploy
- Diff: any file, not just pixels: screenshots, Markdown, JSON, and more:
  https://argos-ci.com/diff
- Stabilize: kill flakes and debug failures with full per-test history:
  https://argos-ci.com/stabilize
- Argos for AI agents: https://argos-ci.com/ai-agents
- Media sharing: https://argos-ci.com/media-sharing
- Pull request comments: https://argos-ci.com/docs/learn/review-workflow/pull-request-comments
- Summary checks: https://argos-ci.com/docs/learn/review-workflow/summary-checks
- Automations: https://argos-ci.com/automations
- Automations documentation: https://argos-ci.com/docs/learn/automations
- Build automations with AI agents: https://argos-ci.com/docs/learn/automations/build-automations-with-ai-agents
- Webhooks: https://argos-ci.com/docs/learn/integrations/webhooks
- GitHub integration: https://argos-ci.com/docs/learn/integrations/github-integration
- GitLab integration: https://argos-ci.com/docs/learn/integrations/gitlab-integration
- Team members & roles: https://argos-ci.com/docs/learn/account-and-access/team-members-and-roles
