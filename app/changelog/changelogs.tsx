import clsx from "clsx";
import { ArrowLeftIcon, ArrowRightIcon, LogsIcon, MapIcon } from "lucide-react";
import NextLink from "next/link";
import type { Blog, BlogPosting } from "schema-dts";

import { StatusIcon } from "@/app/roadmap/item";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CONTENT_ICONS } from "@/components/content-icons";
import { DOTTED_CARD_CLASS_NAME, DotPattern } from "@/components/DottedCard";
import { FullPageGrid } from "@/components/FullPageGrid";
import {
  Hero,
  HERO_STAT_CLASS_NAME,
  HeroActions,
  HeroBadge,
  HeroDescription,
  HeroHeading,
} from "@/components/Hero";
import { XIcon } from "@/components/icons/XIcon";
import { IconTile } from "@/components/IconTile";
import { JsonLd } from "@/components/JsonLd";
import {
  CHANGELOG_METADATA,
  type ChangelogEntry,
  type Frontmatter,
  type getPaginatedChangelogs,
} from "@/lib/api/changelog";
import { FALLBACK_CONTENT_ICON } from "@/lib/content-icon-names";
import { absoluteUrl, organizationRef } from "@/lib/structured-data";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Inline code takes the look of `components/Code.tsx`, without backticks. */
const PROSE_CLASS_NAME = clsx(
  "prose min-w-0 dark:prose-invert prose-h2:font-accent",
  "prose-img:my-0 prose-a:decoration-(--neutral-8) prose-a:underline-offset-2 hover:prose-a:decoration-current",
  "inline-code:rounded-[0.35em] inline-code:border-[0.5px] inline-code:border-(--neutral-a4) inline-code:bg-(--neutral-a3) inline-code:px-[0.35em] inline-code:py-[0.1em] inline-code:text-[0.9em] inline-code:font-normal inline-code:break-words inline-code:box-decoration-clone inline-code:before:content-none inline-code:after:content-none",
);

/**
 * A changelog entry as schema.org JSON-LD. The `@id` is the entry's own page,
 * so the listing and the entry page describe the same posting.
 */
function getChangelogPostingJsonLd(changelog: ChangelogEntry): BlogPosting {
  const url = absoluteUrl(`/changelog/${changelog.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: changelog.title,
    description: changelog.description,
    url,
    mainEntityOfPage: url,
    image: [absoluteUrl(changelog.image)],
    datePublished: changelog.date,
    dateModified: changelog.updatedAt ?? changelog.date,
    articleSection: "Changelog",
    inLanguage: "en",
    author: organizationRef,
    publisher: organizationRef,
  };
}

/** The changelog as a Blog, with the entries the page shows. */
function getChangelogsJsonLd(changelogs: ChangelogEntry[]): Blog {
  const url = absoluteUrl("/changelog");
  return {
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: "Argos changelog",
    description: CHANGELOG_METADATA.description,
    url,
    inLanguage: "en",
    publisher: organizationRef,
    blogPost: changelogs.map(getChangelogPostingJsonLd),
  };
}

function getEntryIcon(entry: Pick<Frontmatter, "icon">) {
  return CONTENT_ICONS[entry.icon ?? FALLBACK_CONTENT_ICON];
}

/**
 * One entry: its icon and date on a dashed timeline rail, sticky while you
 * read, and the entry itself.
 */
function ChangelogArticle(props: {
  changelog: ChangelogEntry;
  single?: boolean;
}) {
  const { changelog, single } = props;
  const Heading = single ? "h1" : "h2";
  return (
    <article className="grid items-start gap-x-4 border-b container-gutter sm:grid-cols-[minmax(0,25%)_minmax(0,38rem)]">
      <div className="relative pt-8 sm:self-stretch sm:py-12">
        {/* The rail runs through the middle of the size-9 icon tiles. */}
        <span
          aria-hidden
          className="absolute inset-y-0 left-4.5 border-l border-dashed max-sm:hidden"
        />
        <div className="flex items-center gap-3 sm:sticky sm:top-20">
          <IconTile icon={getEntryIcon(changelog)} />
          <div className="flex flex-col gap-0.5 text-sm">
            <time dateTime={changelog.date} className="font-medium">
              {dateFormatter.format(new Date(changelog.date))}
            </time>
            {changelog.updatedAt && changelog.updatedAt !== changelog.date ? (
              <span className="text-xs text-low">
                {"Updated "}
                <time dateTime={changelog.updatedAt}>
                  {dateFormatter.format(new Date(changelog.updatedAt))}
                </time>
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <div className={clsx(PROSE_CLASS_NAME, "pt-5 pb-8 sm:py-12")}>
        <header className="not-prose mb-6">
          <Heading className="font-accent text-2xl font-semibold text-balance text-default md:text-3xl">
            {single ? (
              changelog.title
            ) : (
              <NextLink
                href={`/changelog/${changelog.slug}`}
                className="transition hover:text-(--primary-11)"
              >
                {changelog.title}
              </NextLink>
            )}
          </Heading>
        </header>
        {changelog.source}
      </div>
    </article>
  );
}

/**
 * The changelog listing (`/changelog` and its pages): the hero, the entries
 * on their timeline, and the pages.
 */
export function Changelogs(props: {
  result: Awaited<ReturnType<typeof getPaginatedChangelogs>>;
}) {
  const { entries, page, pageCount, total, since } = props.result;
  return (
    <>
      <section className="overflow-hidden border-b px-4">
        {/* 9 rows of the 60px grid, so the border below sits on a line. */}
        <Container className="relative flex flex-col justify-center py-16 md:h-135 md:py-0">
          <FullPageGrid height="h-200 md:h-135" />
          <Hero align="center" className="relative">
            <HeroBadge icon={LogsIcon}>Changelog</HeroBadge>
            <HeroHeading>{CHANGELOG_METADATA.ogTitle}</HeroHeading>
            <HeroDescription>
              New features and improvements to Argos, the latest first. To see
              what comes next, open the roadmap.
            </HeroDescription>
            {since ? (
              <p className={HERO_STAT_CLASS_NAME}>
                <StatusIcon status="shipped" className="size-4" />
                <span className="tabular-nums">{total}</span>
                <span className="font-normal text-low">
                  updates since {monthFormatter.format(new Date(since))}
                </span>
              </p>
            ) : null}
            <HeroActions className="flex-wrap justify-center">
              <Button size="large" asChild>
                <NextLink href="/roadmap">
                  <MapIcon />
                  See what&apos;s next
                </NextLink>
              </Button>
              <Button size="large" variant="outline" asChild>
                <a href="https://x.com/argos_ci" target="_blank" rel="noopener">
                  <XIcon aria-hidden />
                  Follow us on X
                </a>
              </Button>
            </HeroActions>
          </Hero>
        </Container>
      </section>
      <div className="px-4">
        <Container noGutter className="border-x">
          {entries.map((changelog) => (
            <ChangelogArticle key={changelog.slug} changelog={changelog} />
          ))}
          {pageCount > 1 ? (
            <nav
              aria-label="Changelog pages"
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 container-gutter py-8"
            >
              <div>
                {page > 1 ? (
                  <Button variant="outline" asChild>
                    <NextLink
                      href={
                        page === 2
                          ? "/changelog"
                          : `/changelog/page/${page - 1}`
                      }
                    >
                      <ArrowLeftIcon />
                      Newer
                    </NextLink>
                  </Button>
                ) : null}
              </div>
              <p className="text-sm text-low tabular-nums">
                Page {page} of {pageCount}
              </p>
              <div className="flex justify-end">
                {page < pageCount ? (
                  <Button
                    variant="outline"
                    asChild
                    // The arrow trails: its spacing goes on the other side.
                    className="[&>svg]:mr-0! [&>svg]:ml-[0.5em]"
                  >
                    <NextLink href={`/changelog/page/${page + 1}`}>
                      Older
                      <ArrowRightIcon />
                    </NextLink>
                  </Button>
                ) : null}
              </div>
            </nav>
          ) : null}
        </Container>
      </div>
      <JsonLd json={getChangelogsJsonLd(entries)} />
    </>
  );
}

const DIRECTIONS = {
  newer: {
    label: "Newer",
    Arrow: ArrowLeftIcon,
    className: "",
    arrowClassName: "group-hover:-translate-x-0.5",
  },
  older: {
    label: "Older",
    Arrow: ArrowRightIcon,
    className: "flex-row-reverse text-right",
    arrowClassName: "group-hover:translate-x-0.5",
  },
};

/** A link to the entry before or after, pointing the way it goes. */
function AdjacentLink(props: {
  entry: Frontmatter;
  direction: keyof typeof DIRECTIONS;
}) {
  const { entry } = props;
  const { label, Arrow, className, arrowClassName } =
    DIRECTIONS[props.direction];
  return (
    <NextLink
      href={`/changelog/${entry.slug}`}
      className={clsx(
        "group flex items-center gap-3 rounded-xl border-[0.5px] bg-subtle p-4 transition hover:border-(--neutral-8) hover:bg-app hover:shadow-xs",
        className,
      )}
    >
      <Arrow
        aria-hidden
        className={clsx("size-4 shrink-0 text-low transition", arrowClassName)}
      />
      <IconTile icon={getEntryIcon(entry)} size="small" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-xs text-low">{label}</span>
        <span className="truncate font-medium">{entry.title}</span>
      </span>
    </NextLink>
  );
}

/**
 * A single entry's page: the way back, the entry, the entries around it and
 * the way to the roadmap.
 */
export function ChangelogEntryView(props: {
  changelog: ChangelogEntry;
  newer: Frontmatter | null;
  older: Frontmatter | null;
}) {
  const { changelog, newer, older } = props;
  return (
    <>
      <div className="px-4">
        <Container noGutter className="border-x">
          <div className="border-b container-gutter py-4">
            <NextLink
              href="/changelog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-low transition hover:text-default"
            >
              <ArrowLeftIcon aria-hidden className="size-4" />
              All updates
            </NextLink>
          </div>
          <ChangelogArticle changelog={changelog} single />
          <div className="grid gap-3 border-b container-gutter py-8 sm:grid-cols-2">
            <div>
              {newer ? <AdjacentLink entry={newer} direction="newer" /> : null}
            </div>
            <div>
              {older ? <AdjacentLink entry={older} direction="older" /> : null}
            </div>
          </div>
          <div className="container-gutter py-10">
            <NextLink
              href="/roadmap"
              className={clsx(
                DOTTED_CARD_CLASS_NAME,
                "flex items-center gap-4 p-5",
              )}
            >
              <DotPattern className="mask-[radial-gradient(circle_at_85%_50%,black,transparent_60%)]" />
              <IconTile icon={MapIcon} size="large" />
              <span className="relative flex flex-col gap-0.5">
                <span className="font-semibold">See what&apos;s next</span>
                <span className="text-sm text-low">
                  What we&apos;re building now, on the roadmap.
                </span>
              </span>
              <ArrowRightIcon
                aria-hidden
                className="relative ml-auto size-4 text-low transition group-hover:translate-x-0.5 group-hover:text-default"
              />
            </NextLink>
          </div>
        </Container>
      </div>
      <JsonLd json={getChangelogPostingJsonLd(changelog)} />
    </>
  );
}
