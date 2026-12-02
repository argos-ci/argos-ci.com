import { existsSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

import { MAIN_SITEMAP_PAGES } from "@/lib/main-sitemap";

/**
 * /main-sitemap.xml dates each page from the git history of its `sources`
 * (lib/main-sitemap.ts). A source that was moved or renamed has no history at
 * its old path, so the page would quietly stop getting a <lastmod>.
 */
test.describe("Main sitemap", () => {
  for (const page of MAIN_SITEMAP_PAGES) {
    test(`dates ${page.path} from files that exist`, () => {
      for (const source of page.sources) {
        expect(
          existsSync(join(process.cwd(), source)),
          `${source} does not exist`,
        ).toBe(true);
      }
    });
  }

  test("lists every page once, with valid dates", async ({ request }) => {
    const response = await request.get("/main-sitemap.xml");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/xml");

    const xml = await response.text();
    const entries = Array.from(xml.matchAll(/<url>(.*?)<\/url>/g), (match) => ({
      path: match[1]!.match(
        /<loc>https:\/\/argos-ci\.com(\/[^<]*)<\/loc>/,
      )?.[1],
      lastmod: match[1]!.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
    }));
    expect(entries.map((entry) => entry.path)).toEqual(
      MAIN_SITEMAP_PAGES.map((page) => page.path),
    );

    for (const { path, lastmod } of entries) {
      if (lastmod) {
        const date = new Date(lastmod);
        expect(Number.isNaN(date.getTime()), `${path}: ${lastmod}`).toBe(false);
        expect(date.getTime(), `${path}: ${lastmod}`).toBeLessThanOrEqual(
          Date.now(),
        );
      }
    }

    // Listing pages are dated by their newest post even when the checkout is
    // too shallow to date their files (CI checks out a single commit).
    const blog = entries.find((entry) => entry.path === "/blog");
    expect(blog?.lastmod).toBeTruthy();
  });
});
