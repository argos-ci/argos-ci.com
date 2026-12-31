import fg from "fast-glob";
import Image from "next/image";
import * as React from "react";
import { z } from "zod";

import { Zoom } from "@/components/Zoom";
import { CONTENT_ICON_NAMES } from "@/lib/content-icon-names";

import { assertAllItems, getDocMdxSource, readMatterData } from "./common";
import { checkIsPublished, showScheduledContent } from "./schedule";

const PAGE_SIZE = 10;

const FrontmatterSchema = z.object({
  homeTitle: z.string().optional(),
  title: z.string(),
  description: z.string(),
  slug: z.string(),
  date: z.date().transform((d) => d.toISOString()),
  /**
   * Set when the entry was revised after its release (its facts re-checked
   * against the current product). Shown as "Updated" and sent as the
   * modified date to search engines.
   */
  updatedAt: z
    .date()
    .optional()
    .transform((d) => d?.toISOString() ?? null),
  image: z.string(),
  /**
   * A lucide.dev icon name from `lib/content-icon-names.ts`, shown next to
   * the entry on the roadmap.
   */
  icon: z.enum(CONTENT_ICON_NAMES).optional(),
});

export type Frontmatter = z.infer<typeof FrontmatterSchema>;

/** The metadata the changelog index shares with its paginated pages. */
export const CHANGELOG_METADATA = {
  ogTitle: "What's new in Argos",
  subtitle: "New updates and improvements to Argos.",
  description: "New updates and improvements to Argos.",
};

export type ChangelogEntry = Frontmatter & {
  filepath: string;
  source: React.ReactNode;
};

async function getChangelogFromPath(
  filepath: string,
): Promise<ChangelogEntry | null> {
  const frontmatter = readMatterData(filepath, FrontmatterSchema);
  if (!frontmatter) {
    return null;
  }
  const source = await getDocMdxSource(filepath, {
    components: {
      img: ({ src, height, width, alt }) => {
        return (
          <Zoom>
            <Image
              className="rounded-xl border-[0.5px] shadow-xs"
              src={src as string}
              height={height as number}
              width={width as number}
              alt={alt as string}
              sizes="(max-width: 576px) 100vw, 576px"
            />
          </Zoom>
        );
      },
    },
  });
  return {
    filepath,
    homeTitle: frontmatter.homeTitle,
    title: frontmatter.title,
    description: frontmatter.description,
    slug: getUrlSlug(frontmatter),
    date: frontmatter.date,
    updatedAt: frontmatter.updatedAt,
    image: frontmatter.image,
    icon: frontmatter.icon,
    source,
  };
}

/**
 * Scheduled changelog entries (date in the future) are hidden from the
 * production build, following the same rules as scheduled blog articles
 * (see schedule.ts). The date is read from the folder name (YYYY-MM-DD__slug).
 */
function checkIsEntryPublished(filepath: string): boolean {
  const date = getEntryDate(filepath);
  return !date || checkIsPublished(date);
}

/** The date of an entry, from its folder name (`YYYY-MM-DD__slug`). */
function getEntryDate(filepath: string): string | null {
  return filepath.match(/\/(\d{4}-\d{2}-\d{2})__/)?.[1] ?? null;
}

/**
 * Get all the changelog files.
 */
export async function getChangelogFiles() {
  const allFiles = await fg("./changelogs/**/*.mdx");
  const files = showScheduledContent
    ? allFiles
    : allFiles.filter(checkIsEntryPublished);
  files.sort((a, b) => b.localeCompare(a));
  return files;
}

/**
 * Get all the changelog entries.
 */
export async function getChangelogEntries(files: string[]) {
  const entries = await Promise.all(files.map(getChangelogFromPath));
  assertAllItems(entries);
  return entries;
}

const SITE_URL = "https://argos-ci.com";

/** The URL slug of an entry: its date, then its slug (`2026-07-09-vitest-sdk`). */
function getUrlSlug(frontmatter: Frontmatter): string {
  return `${frontmatter.date.split("T")[0]}-${frontmatter.slug}`;
}

/**
 * Every published entry's frontmatter, newest first, read without compiling
 * the MDX: what lists of entries need.
 */
export async function getChangelogSummaries(input?: { limit?: number }) {
  const files = (await getChangelogFiles()).slice(0, input?.limit);
  return files.map(readChangelogSummary);
}

/** An entry's frontmatter, with its URL slug. */
function readChangelogSummary(filepath: string): Frontmatter {
  const frontmatter = readMatterData(filepath, FrontmatterSchema);
  if (!frontmatter) {
    throw new Error(`Changelog entry not found: ${filepath}`);
  }
  return { ...frontmatter, slug: getUrlSlug(frontmatter) };
}

/**
 * The latest published changelog entries as a JSON Feed
 * (https://jsonfeed.org/version/1.1), newest first. Read from the frontmatter
 * alone: the feed tells what shipped and links to it, it carries no body.
 */
export async function getChangelogFeed(input: { limit: number }) {
  const entries = await getChangelogSummaries({ limit: input.limit });
  const items = entries.map((entry) => {
    const url = `${SITE_URL}/changelog/${entry.slug}`;
    return {
      id: url,
      url,
      title: entry.title,
      summary: entry.description,
      image: new URL(entry.image, SITE_URL).href,
      date_published: entry.date,
      ...(entry.updatedAt ? { date_modified: entry.updatedAt } : {}),
    };
  });
  return {
    version: "https://jsonfeed.org/version/1.1",
    title: "Argos changelog",
    home_page_url: `${SITE_URL}/changelog`,
    feed_url: `${SITE_URL}/changelog.json`,
    items,
  };
}

/**
 * Get the paginated changelogs, with what the listing says about the whole
 * changelog: how many entries, how many pages, and since when.
 */
export async function getPaginatedChangelogs(input: { page: number }) {
  const allFiles = await getChangelogFiles();
  const files = allFiles.slice(
    (input.page - 1) * PAGE_SIZE,
    input.page * PAGE_SIZE,
  );
  const oldest = allFiles.at(-1);
  return {
    entries: await getChangelogEntries(files),
    page: input.page,
    pageCount: getChangelogPagesCount(allFiles.length),
    total: allFiles.length,
    since: oldest ? getEntryDate(oldest) : null,
  };
}

/**
 * The published entries just before and after an entry: two frontmatter
 * reads, whatever the size of the changelog.
 */
export async function getAdjacentChangelogs(filepath: string) {
  const files = await getChangelogFiles();
  const index = files.indexOf(filepath);
  const read = (file: string | undefined) =>
    index >= 0 && file ? readChangelogSummary(file) : null;
  return { newer: read(files[index - 1]), older: read(files[index + 1]) };
}

/**
 * Get the number of pages for the changelog.
 */
export function getChangelogPagesCount(nbEntries: number) {
  return Math.ceil(nbEntries / PAGE_SIZE);
}

/** The file of an entry from its URL slug, or null until it is published. */
function getPublishedEntryPath(urlSlug: string): string | null {
  const date = urlSlug.split("-").slice(0, 3).join("-");
  const slug = urlSlug.split("-").slice(3).join("-");
  const filepath = `./changelogs/${date}__${slug}/index.mdx`;
  if (!showScheduledContent && !checkIsEntryPublished(filepath)) {
    return null;
  }
  return filepath;
}

/**
 * Get the changelog entry by the slug.
 */
export async function getChangelogEntryBySlug(
  urlSlug: string,
): Promise<ChangelogEntry | null> {
  const filepath = getPublishedEntryPath(urlSlug);
  return filepath ? getChangelogFromPath(filepath) : null;
}

/**
 * The frontmatter and the file of an entry, for code that runs at request
 * time. Compiling the MDX, as `getChangelogEntryBySlug` does, measures the
 * images in `public/`, which Vercel does not ship with its functions.
 */
export function getChangelogFrontmatterBySlug(
  urlSlug: string,
): (Frontmatter & { filepath: string }) | null {
  const filepath = getPublishedEntryPath(urlSlug);
  const frontmatter = filepath && readMatterData(filepath, FrontmatterSchema);
  return frontmatter ? { ...frontmatter, filepath } : null;
}
