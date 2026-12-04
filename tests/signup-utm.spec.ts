import { expect, type Locator, type Page, test } from "@playwright/test";

/**
 * The campaign of an ad link (components/SignupUtm.tsx) has to reach the app's
 * signup page, or the account is recorded without it. Nothing on the site
 * shows when that breaks, so these tests press the links and read where they
 * lead.
 */

const CAMPAIGN = "utm_source=chatgpt&utm_campaign=launch";

const signupLink = (page: Page) =>
  page.locator('a[href^="https://app.argos-ci.com/signup"]').first();

/**
 * Press a link the way a pointer does, without following it. One evaluation,
 * because a locator on `href` no longer finds the link once it is tagged.
 */
async function press(link: Locator) {
  const href = await link.evaluate((element: HTMLAnchorElement) => {
    element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    return element.href;
  });
  return new URL(href);
}

test("adds the campaign to the signup links", async ({ page }) => {
  await page.goto(`/?${CAMPAIGN}`);
  const url = await press(signupLink(page));
  expect(url.pathname).toBe("/signup");
  expect(url.searchParams.get("utm_source")).toBe("chatgpt");
  expect(url.searchParams.get("utm_campaign")).toBe("launch");
});

test("tags a signup link pressed before the page is hydrated", async ({
  page,
}) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto(`/?${CAMPAIGN}`, { waitUntil: "domcontentloaded" });
  const url = await press(signupLink(page));
  expect(url.searchParams.get("utm_source")).toBe("chatgpt");
  expect(url.searchParams.get("utm_campaign")).toBe("launch");
});

test("keeps the campaign across a full page load", async ({ page }) => {
  await page.goto(`/?${CAMPAIGN}`);
  const pricing = await press(page.locator('a[href="/pricing"]').first());
  expect(pricing.searchParams.get("utm_campaign")).toBe("launch");

  // A full load, as a reload, a new tab or a link in an article does.
  await page.goto(`${pricing.pathname}${pricing.search}`);
  const url = await press(signupLink(page));
  expect(url.searchParams.get("utm_source")).toBe("chatgpt");
  expect(url.searchParams.get("utm_campaign")).toBe("launch");
});

test("leaves the other links alone", async ({ page }) => {
  await page.goto(`/?${CAMPAIGN}`);
  const demo = page
    .locator('a[href^="https://app.argos-ci.com/argos-ci/"]')
    .first();
  expect((await press(demo)).search).toBe("");
  const external = page.locator('a[href^="https://github.com/"]').first();
  expect((await press(external)).search).toBe("");
});

test("changes nothing for a visit without a campaign", async ({ page }) => {
  await page.goto("/");
  expect((await press(signupLink(page))).search).toBe("");
  expect((await press(page.locator('a[href="/pricing"]').first())).search).toBe(
    "",
  );
});
