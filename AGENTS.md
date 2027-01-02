# argos-ci.com

The Argos marketing website: Next.js (App Router), React, Tailwind CSS v4
(CSS-first — the theme lives in `styles/globals.css`, there is no
`tailwind.config`), MDX content, TypeScript. Deployed on Vercel.

## Commands

Use `corepack pnpm`, not plain `pnpm` (the repo pins the version).

```bash
corepack pnpm dev --port 3100   # port 3000 is the Argos app backend — never take or kill it
corepack pnpm build             # production build; the reliable check for content changes
corepack pnpm check-types       # tsc --noEmit
corepack pnpm exec oxlint       # lint (call the binary; do not go through npm "lint" wrappers)
corepack pnpm exec oxfmt        # format — also sorts Tailwind classes; run before committing
corepack pnpm knip              # unused files/exports; CI fails on new dead code
corepack pnpm test              # Playwright against a build (visual tests upload to Argos)
```

Stale `.next/dev/types` can break `check-types` after deleting a route:
`rm -rf .next` and rebuild. A stale `next start` serves an old build and looks
like a code bug.

## The rule that is easiest to break: markdown twins

Most user-facing copy exists twice — once as HTML/JSX, once as markdown served
to agents and LLMs. **Whenever you change page copy, update the markdown twin
in the same commit.** The twins:

| HTML surface                                                                                  | Markdown twin                                                                                                                                                        |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage (`app/homepage.tsx`, `app/home/**`)                                                  | `app/markdown/home.md` (curated by hand); `getHomeMarkdown()` fills its `<!-- pricing -->` with the tables of `app/home/cost/{prices,matrix}.ts`                     |
| `/pricing` (`app/pricing/**`)                                                                 | `getPricingMarkdown()` in `lib/markdown.ts` (hand-written)                                                                                                           |
| Pillar pages `/deploy`, `/diff`, `/review`, `/stabilize`, plus `/ai-agents`, `/media-sharing` | `app/markdown/<slug>.md` (curated by hand, no FAQ inside) + the page's `faq.tsx` questions, appended by `getCuratedPageMarkdown()`                                   |
| Blog & changelog                                                                              | derived automatically from their MDX, nothing to do                                                                                                                  |
| `/compare/*` (`app/compare/*/page.tsx`)                                                       | derived from `app/compare/*/comparison.ts` + `faq.tsx` by `getCompareMarkdown()` in `lib/markdown.ts`, keep hero copy in the data module                             |
| `/integrations/*` (`app/integrations/**`)                                                     | derived from `app/integrations/data/*.tsx` by `getIntegrationMarkdown()` in `lib/markdown.ts`: setup steps, the comparison table and the FAQ live in the data module |
| `/test-balancing` (`app/test-balancing/**`)                                                   | `getTestBalancingMarkdown()` in `lib/markdown.ts`: prose hand-written, configs, example suite, CI costs and FAQ from the page's `configs.ts`, `suite.ts`, `cost.ts` and `faq.tsx` |
| `/security` (`app/security/page.tsx`)                                                         | `getSecurityMarkdown()` in `lib/markdown.ts`: prose hand-written, lists from the page's data modules                                                                 |
| `/roadmap` (`app/roadmap/**`)                                                                 | `getRoadmapMarkdown()` in `lib/markdown.ts`, from the same data as the page (Linear projects + changelog)                                                            |
| Site overview for agents                                                                      | `app/llms.txt/route.ts` (curated link map)                                                                                                                           |

Three more lockstep spots:

- `app/pricing/PricingFaq.tsx` and every `faq.tsx` store each answer twice:
  `answer` (JSX) and `textAnswer` (string, feeds FAQPage JSON-LD and the
  markdown twin). Edit both.
- Pricing numbers come from `lib/constants.ts`; never hardcode them in copy.
- JSX in articles and changelog entries: `mdxToMarkdown()` in
  `lib/markdown.ts` replaces an element by its content, so a component whose
  content lives in its props (like `<Image>`) needs a markdown renderer in
  `MARKDOWN_COMPONENTS`, or it never reaches the twin.

### Which pages have a markdown variant

`lib/markdown-pages.ts` is the single source of truth (`MARKDOWN_PAGES`). Four
consumers must agree; the file's doc comment explains them. Adding a page:

1. Add the entry to `MARKDOWN_PAGES` (`section: true` covers descendants).
2. Add a resolver in `lib/markdown.ts` — the compiler forces this.
3. If the resolver reads a curated file, put it in `app/markdown/`
   (already shipped via `outputFileTracingIncludes`). Pages with a FAQ use
   `getCuratedPageMarkdown(file, QUESTIONS)` so the FAQ is rendered from the
   same array as the page.

Verify with `curl -H "Accept: text/markdown" http://localhost:3100/<path>` and
`curl http://localhost:3100/md/<path>`.

## Roadmap and Linear

`/roadmap` lists what is planned and in progress, read from Linear, then
every changelog entry as shipped (`lib/roadmap.ts`). A Linear project shows up
while its status is Planned or In Progress **and** it carries the `Roadmap`
project label (opt-in, so internal projects never leak). Visitors see its
name, its short summary (Linear's `description`, not the long overview), its
target date rounded to a quarter unless set to a month, its progress once
above 0%, its color and its icon. Linear icons map to the lucide names in
`lib/content-icon-names.ts` (emoji through `EMOJI_ICONS` in
`lib/roadmap.ts`), drawn by `components/content-icons.ts`; an unknown one logs
a warning and falls back to sparkles. Changelog entries name their icon in
the `icon` frontmatter, from the same list. Adding an icon takes both files.

`lib/linear.ts` holds the API calls, authenticated with `LINEAR_API_KEY` (a
personal API key with Read and Create issues, set in Vercel). Without it the
page shows the changelog alone and the feedback form answers that it can't
send. The page revalidates hourly, Linear's answers are cached ten minutes,
and a Linear outage leaves the last cached projects in place. The feedback form (`app/roadmap/actions.ts`)
files an issue in team ARG, in the project it is about, with the `Feedback`
label when it exists, behind a honeypot field.

## WebMCP tools for browser agents

`components/WebMcp.tsx` registers the read-only tools defined in
`lib/webmcp-tools.ts` on `document.modelContext` (falling back to the
deprecated `navigator.modelContext`). Tools fetch the markdown twins or the
docs' `.md` pages, so a new tool usually only needs a twin to read.
`tests/webmcp.spec.ts` stubs the API and asserts the tool list — update
`EXPECTED_TOOLS` when adding one. Chrome exposes the API only behind
`chrome://flags/#enable-webmcp-testing` or an origin trial token: set
`WEBMCP_ORIGIN_TRIAL_TOKEN` (rendered as a meta tag by `app/layout.tsx`) from
the registration at developer.chrome.com/origintrials. Inspect registrations in
DevTools → Application → WebMCP.

## The four pillars

Lists (navbar, footer, homepage, `llms.txt`) order the pillars by what
visitors come for: **Diff, Review, Stabilize, Deploy** (`/diff`, `/review`,
`/stabilize`, `/deploy`). The pillar pages still tell the pull-request flow in
its own order (deploy, diff, review, stabilize). `lib/pillars.ts` is
the registry (slug, href, name, one-liners, color) read by the navbar, the
footer, the homepage, `PillarLinks` and `llms.txt`; icons are in
`components/pillar-icons.ts`. Claimed colors: deploy=teal, diff=blue,
review=pink, stabilize=amber, `/ai-agents`=violet (agents everywhere),
`/media-sharing`=plum, `/automations`=orange, `/test-balancing`=cyan, `/integrations/*`=green.

Every pillar page follows the same skeleton, built from shared blocks:
`PillarHero` → `TrustedBy` → feature sections → `AgentSection` (the
"For AI agents" block, anchored `#agents`) → `QuoteBlock` → `FAQSection` →
`PillarLinks` → `CallToActionSection`. `/ai-agents` is a lean hub (no
`TrustedBy`, no `PillarLinks`) that deep-links into each pillar's `#agents`.
The homepage (`app/homepage.tsx`) opens on the hero and `Platform`, an index of
everything Argos does (the pillars, then the pages that cut across them), and
has one `FeatureSection` per pillar (`app/home/<pillar>/`), which shares
illustrations with the pillar's `features/` folder. Diff, what visitors come
for, shows all its features at once (`FeatureCells`); the others pass
`features` and get a carousel. After Review come `Agents`, the one night-blue section, then
Automations. `Cost` prices a month on each tool (`PriceBars`) and compares what
they do (`FeatureMatrix`), all from `lib/pricing.ts` and the compare pages' data:
re-check a competitor there, never in the section.

Old routes (`/visual-testing`, `/deployments`, `/collaborative-reviews`,
`/flaky-management`, `/test-debugging`, `/playwright`) redirect permanently in
`next.config.ts`; never reuse them.

## Adding a page

Registration points, all required unless noted:

1. `app/<slug>/page.tsx` (+ `app/<slug>/features/*.tsx` illustrations).
   Metadata via `getMetadata({ …, pathname })` from `lib/metadata.tsx`.
   It also builds the social image (`app/api/og/route.tsx`): pass `ogTitle`
   (the hero heading, 45 characters or fewer so it fits in two lines; share
   one constant with the hero) and a short `subtitle` (about 100 characters),
   never the meta description. The label, accent color and icon come from
   the path in `app/api/og/theme.ts`: add an entry there for a new section
   (`tests/og-image.spec.ts` fails for a sitemap page without one). Bump
   `OG_IMAGE_VERSION` in `lib/og-image.ts` when the template or an existing
   page's theme changes, or X and LinkedIn keep showing the old image.
2. `app/navbar.tsx`: a `LinkCard` in the right dropdown column (pillars
   render from `lib/pillars.ts`; other pages are hand-listed).
3. `app/footer.tsx`: a `FooterLink` (Product column for feature pages).
4. `tests/screenshot-pages.spec.ts`: add to `FOOTER_LINKS`; the key is the
   route, the value must equal the footer link's visible label (the test
   navigates by clicking it with an exact name match, so footer labels must
   be unique).
5. `lib/main-sitemap.ts`: add the page with its `sources` (its folder, its
   markdown twin, the data modules it renders; no shared layout).
   `/main-sitemap.xml` sets `<lastmod>` to the last merge that touched them,
   which is what the daily IndexNow run submits. Nothing to bump by hand.
   Vercel clones about 10 commits deep, so a page no recent merge touched
   has no `<lastmod>`; `VERCEL_DEEP_CLONE=true` on the project dates them all.
6. `app/llms.txt/route.ts`: add a bullet so agents can discover the page.
7. `app/markdown/home.md`: mention it if the homepage copy does.
8. Cross-link it: pillar pages close on `PillarLinks`; other pages hand-roll
   a 3-up grid of `FeatureGridFeatureSmall`. A product page also gets a cell in
   the homepage's index (`app/home/platform/Platform.tsx`).
9. Pages own a `FeatureColor` (`components/feature-section/colors.tsx`);
   pick one not already claimed (see the list above).
10. Markdown variant: see the section above. Product pages should have one.

## Content: blog, changelog, social

Authoring conventions live in skills — follow them, don't improvise:

- `.claude/skills/changelog/SKILL.md` — entry structure, frontmatter, voice,
  and the Typefully hand-off. Images via `.claude/skills/changelog-image/`.
- Blog frontmatter is validated by `FrontmatterSchema` in `lib/api/blog.tsx`
  (`author: greg|jeremy`, `category: company|guides|engineering`, `image:
  ./main.jpg` + `imageAlt`). When you revise an article's facts, set `updatedAt:
  YYYY-MM-DD`: it shows as "Updated" on the page and feeds the markdown twin,
  the sitemap and the JSON-LD `dateModified`. Only bump it after re-checking
  the facts; a fake fresh date is worse than an old one. Hero images: `.claude/skills/social-image/`
  (2048×1024 JPEG, committed next to `index.mdx`).
- Social posts: `.claude/skills/typefully-post/` (drafts only — publishing is
  a human decision). Code screenshots: `.claude/skills/code-card/`.

**Scheduling:** content is published by dating it. Future-dated changelog
folders (`YYYY-MM-DD__slug/`) and articles are hidden from production builds
and go live automatically once the date passes (a cron redeploys four times
a day).
Preview scheduled content with `SHOW_SCHEDULED_ARTICLES=true corepack pnpm
build`. Note: `/changelog` 500s in the dev server (known bug) — check
changelog work against the production build.

Cross-linking scheduled content is safe: links to not-yet-published pages
render as plain text until they exist (`createMdxAnchor` in
`lib/api/common.tsx`).

## Writing for search and AI assistants

ChatGPT, Claude, Perplexity and Google's AI answers decide whether to cite a
page from its visible text, and they cross-check vendors. What earns citations
here:

- **Say what Argos is, in category words.** "Open-source visual regression
  testing for Playwright, Storybook, Vitest and Cypress" (`argosDefinition` in
  `lib/metadata.tsx`). Put the answer in the title and the first sentences
  after the H1; ChatGPT's index keeps roughly 200 characters from there.
- **Head terms get pages, not posts.** Framework queries land on
  `/integrations/*`, "X alternative" and "Argos vs X" on `/compare/*`. Improve
  those before writing a new article.
- **Source every competitor fact** with its URL and the date checked
  (`sources`/`checkedAt` in compare and integration data, `lib/pricing.ts` for
  prices, `lib/ci-pricing.ts` for CI machines). A price only our own site states is a price an assistant can't
  trust. If a vendor stops publishing a number, remove it.
- **Say when the other tool wins.** Every comparison has a "Choose X if" list.
  No new self-ranked "best X" or "alternatives" posts; Google's spam policies
  now cover manipulating AI answers. Keep the existing ones accurate instead.
- **Keep facts in visible HTML.** Nothing only in JSON-LD, FAQ answers
  rendered closed but present (`components/FAQAccordion.tsx`), icons with text
  alternatives.
- **Refresh, then date it.** Re-check an article's facts every quarter and set
  `updatedAt`; never bump the date without re-checking.
- **Voice.** Plain and specific. No em dashes, and none of the tics that read
  as generated ("honest", "genuinely", "let's be honest", "no fluff").

## Design conventions

- Copy an existing pillar page (`app/deploy/page.tsx` is the cleanest)
  rather than inventing a new layout. Shared blocks live in `components/`.
- Illustrations are hand-built React components in the page's `features/`
  folder — `Card` + `Badge`/`Chip` + Radix step tokens (`text-(--violet-11)`,
  `bg-(--danger-2)`), `border-[0.5px]` inside illustrations, `text-xxs`/
  `text-xxxs` type, `mask-b-from-70%` bottom fades. No static illustration
  images, no framer-motion (CSS + SVG SMIL only).
- The lines are the layout: a 60px grid (`components/Grid.tsx`), 18 cells
  between the two guides of `Container`. Whatever is drawn on it (signals,
  logo tiles, columns, the corners of a `Viewfinder`) starts and ends on a line,
  and nothing is tilted or straddles a guide.
- The identity comes from the blog artwork, in small doses: the `Viewfinder`
  around what Argos looks at, violet signals along the grid, and the night
  (`--color-night*` in `styles/globals.css`) for the agents section and the
  closing call to action only.
- One story runs through the illustrations: pull request #4 of SNKR.shop
  enlarges the product picture and loses the price. Draw it with `ProductShot`
  (`state`, `mask`) rather than a new mock page.
- The homepage's illustrations can be played with. Each one runs a short script
  once in view (`useScript`), and the reader's first choice ends it: real
  `<button>`s (`aria-pressed` only when the label stays the same), a `hint` on
  the carousel's feature, and nothing that only works with a mouse. Carousel
  illustrations share one frame, `SceneCard` (14 cells by 6) split with
  `ScenePane`, so none looks small beside the next. `FollowPointer` is for
  eyes only.
- Dark mode is automatic when you use semantic/Radix tokens — avoid `dark:`
  branches except for raster images (`ThemeImage`).
- Entry animation: `animate-slide-up-fade animate-duration-500 fill-mode-both
  motion-reduce:animate-fade-in`, staggered with `animate-delay-*`. Don't
  swap content with a fade: type it, move it, or let something carry it. Keep
  looping motion light and add `motion-reduce:animate-none`; the base style is the
  finished state, which is what the visual tests capture.
- Check every change at mobile (375px) and desktop widths, in light and dark.

## AI visibility tracking

`scripts/ai-visibility/` measures how often AI assistants mention and cite
Argos when developers ask about visual testing. `run.mjs` asks every question
in `prompts.json` (tagged by topic) to Claude and OpenAI, with web search
(`search`) and without (`memory`, training data only). Request shapes,
default models and the docs they were checked against live in `providers.mjs`.

```bash
node scripts/ai-visibility/run.mjs --dry-run   # planned requests, no API call
RUNS=3 node scripts/ai-visibility/run.mjs --provider anthropic --mode search --limit 5
```

Keys: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`; a provider without one is
skipped with a notice. `.github/workflows/ai-visibility.yml` runs Mondays at
07:00 UTC with the same names as repository secrets, posts the summary on the
run page, uploads the raw JSON as an artifact (locally both land in
`ai-visibility-results/`, gitignored) and emails the summary to
contact@argos-ci.com. `email.mjs` sends it through Resend only when
`RESEND_API_KEY` and `AI_VISIBILITY_EMAIL_TO` are both set, so a local run
never emails anyone; the sender is `AI_VISIBILITY_EMAIL_FROM`, by default
`Argos <contact@argos-ci.com>` like the app's emails. Answers vary from run
to run: compare mention rates across prompts and weeks, not single answers,
and keep `prompts.json` stable so weeks stay comparable. Rank is Argos's
position among the tracked tools by first mention; "cited" URLs are linked
from the answer, "retrieved" ones only came back in its web search results.

## Facts and fact-checking

Never invent product capabilities, limits, or prices. Ground truth:

- Docs: https://argos-ci.com/docs (repo: `argos-ci/docs`)
- App & API: `argos-ci/argos` · CLI & SDKs: `argos-ci/argos-javascript`
- Machine-readable facts (OAuth, MCP, API URLs) are owned by the backend and
  proxied here — `/.well-known/*` redirects and `/auth.md` rewrites to
  app.argos-ci.com. Keep it that way; this repo owns only its own content.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
