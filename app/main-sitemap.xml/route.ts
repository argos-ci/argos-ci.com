import { getArticles } from "@/lib/api/blog";
import { getChangelogEntries, getChangelogFiles } from "@/lib/api/changelog";
import { checkIsPublished } from "@/lib/api/schedule";
import { getLastCommitDate } from "@/lib/git-history";
import { MAIN_SITEMAP_PAGES } from "@/lib/main-sitemap";

// Rendered once at build time, where the git history is available.
export const dynamic = "force-static";

const BASE_URL = "https://argos-ci.com";

/** Publish date of the newest blog post or changelog entry that is live. */
async function getLatestPublishedDates() {
  const [articles, changelogs] = await Promise.all([
    getArticles(),
    getChangelogFiles().then(getChangelogEntries),
  ]);
  const latest = (items: { date: string }[]) =>
    items.find((item) => checkIsPublished(item.date))?.date ?? null;
  return { blog: latest(articles), changelog: latest(changelogs) };
}

/** The most recent of the dates that are known. */
function getLatest(dates: (string | null)[]): string | null {
  return dates.reduce<string | null>(
    (latest, date) =>
      date && (!latest || new Date(date) > new Date(latest)) ? date : latest,
    null,
  );
}

/**
 * The marketing pages (lib/main-sitemap.ts), each dated by the last merge that
 * changed it. A page the git history can't date (a shallow clone that doesn't
 * reach its last change) has no <lastmod> rather than a made-up one.
 */
export async function GET() {
  const publishedDates = await getLatestPublishedDates();
  const urls = MAIN_SITEMAP_PAGES.map((page) => {
    const lastmod = getLatest([
      getLastCommitDate(page.sources),
      page.listing ? publishedDates[page.listing] : null,
    ]);
    const loc = `<loc>${BASE_URL}${page.path}</loc>`;
    const date = lastmod
      ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>`
      : "";
    return `<url>${loc}${date}</url>`;
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
