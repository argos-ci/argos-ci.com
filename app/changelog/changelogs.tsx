import NextLink from "next/link";
import type { Blog, BlogPosting } from "schema-dts";

import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FullPageGrid } from "@/components/FullPageGrid";
import {
  Hero,
  HeroActions,
  HeroDescription,
  HeroHeading,
} from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/components/Link";
import { CHANGELOG_METADATA, ChangelogEntry } from "@/lib/api/changelog";
import { absoluteUrl, organizationRef } from "@/lib/structured-data";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
});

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

/**
 * An entry page describes its posting; a listing page describes the changelog
 * as a Blog with the entries it shows.
 */
function getChangelogsJsonLd(
  changelogs: ChangelogEntry[],
  single: boolean | undefined,
): BlogPosting | Blog {
  if (single && changelogs[0]) {
    return getChangelogPostingJsonLd(changelogs[0]);
  }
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

export function Changelogs(props: {
  changelogs: ChangelogEntry[];
  single?: boolean;
  previous?: number | null;
  next?: number | null;
}) {
  return (
    <>
      <div className="relative overflow-hidden border-b px-4">
        <Container className="relative py-8 md:h-75 md:py-16 md:pt-20">
          <FullPageGrid height="h-200 md:h-75" />
          <Hero className="relative">
            <HeroHeading>Changelog</HeroHeading>
            <HeroDescription>
              New updates and improvements to Argos.
            </HeroDescription>
            <HeroActions>
              <Button asChild>
                <Link href="https://x.com/argos_ci" target="_blank">
                  Follow us on X.com
                </Link>
              </Button>
            </HeroActions>
          </Hero>
        </Container>
      </div>
      <div className="px-4">
        <Container noGutter className="border-x">
          {props.changelogs.map((changelog) => {
            return (
              <article
                key={changelog.slug}
                className="grid items-start gap-4 border-b container-gutter pb-8 max-md:pt-8 sm:grid-cols-[minmax(0,25%)_minmax(0,36rem)]"
                style={{ contain: "none" }}
              >
                <div className="text-sm text-low sm:sticky sm:top-15 sm:pt-10">
                  {props.single && (
                    <div className="mb-4">
                      <NextLink
                        href="/changelog"
                        className="font-semibold hover:text-default"
                      >
                        ← All posts
                      </NextLink>
                    </div>
                  )}
                  <time dateTime={changelog.date}>
                    {dateFormatter.format(new Date(changelog.date))}
                  </time>
                  {changelog.updatedAt &&
                  changelog.updatedAt !== changelog.date ? (
                    <div>
                      {"Updated "}
                      <time dateTime={changelog.updatedAt}>
                        {dateFormatter.format(new Date(changelog.updatedAt))}
                      </time>
                    </div>
                  ) : null}
                </div>
                <div className="prose min-w-0 dark:prose-invert prose-h2:mt-4 prose-h2:font-accent sm:prose-h2:mt-8">
                  <header>
                    <NextLink
                      href={`/changelog/${changelog.slug}`}
                      className="no-underline hover:underline"
                    >
                      <h2>{changelog.title}</h2>
                    </NextLink>
                  </header>
                  {changelog.source}
                </div>
              </article>
            );
          })}
          {props.previous || props.next ? (
            <div className="flex gap-4 p-6">
              {props.previous ? (
                <Button variant="outline" className="mr-auto" asChild>
                  <NextLink
                    href={
                      props.previous === 1
                        ? `/changelog`
                        : `/changelog/page/${props.previous}`
                    }
                  >
                    Newer posts
                  </NextLink>
                </Button>
              ) : null}
              {props.next ? (
                <Button variant="outline" className="ml-auto" asChild>
                  <NextLink href={`/changelog/page/${props.next}`}>
                    Previous posts
                  </NextLink>
                </Button>
              ) : null}
            </div>
          ) : null}
        </Container>
      </div>
      <JsonLd json={getChangelogsJsonLd(props.changelogs, props.single)} />
    </>
  );
}
