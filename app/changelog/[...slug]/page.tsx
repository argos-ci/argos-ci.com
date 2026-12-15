import { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getAdjacentChangelogs,
  getChangelogEntries,
  getChangelogEntryBySlug,
  getChangelogFiles,
} from "@/lib/api/changelog";
import { getAlternates } from "@/lib/metadata";

import { ChangelogEntryView } from "../changelogs";

type Params = { slug: string[] };
type Props = { params: Promise<Params> };

export async function generateStaticParams() {
  const files = await getChangelogFiles();
  const changelogs = await getChangelogEntries(files);
  return changelogs
    .filter((changelog) => changelog.slug !== "")
    .map((changelog) => ({
      slug: changelog.slug.split("/"),
    }));
}

async function getChangelogFromParams(params: Params) {
  const slug = params.slug.join("/");
  return getChangelogEntryBySlug(slug);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const changelog = await getChangelogFromParams(await props.params);
  if (!changelog) {
    notFound();
  }

  const url = `https://argos-ci.com/changelog/${changelog.slug}`;
  const title = `${changelog.title} · Changelog`;
  const images = [changelog.image];
  return {
    title: {
      absolute: title,
    },
    description: changelog.description,
    alternates: getAlternates(new URL(url).pathname),
    openGraph: {
      title,
      description: changelog.description,
      type: "article",
      publishedTime: changelog.date,
      modifiedTime: changelog.updatedAt ?? changelog.date,
      url,
      siteName: "Argos",
      locale: "en_US",
      images,
    },
    twitter: {
      title,
      description: changelog.description,
      card: "summary_large_image",
      site: "@argos_ci",
      images,
    },
  };
}

export default async function Page(props: Props) {
  const changelog = await getChangelogFromParams(await props.params);
  if (!changelog) {
    notFound();
  }
  const { newer, older } = await getAdjacentChangelogs(changelog.filepath);
  return (
    <ChangelogEntryView changelog={changelog} newer={newer} older={older} />
  );
}
