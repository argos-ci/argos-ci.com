import { expect, test, type APIRequestContext } from "@playwright/test";

/**
 * The `argos_attribution` cookie the app reads at signup, to know which
 * campaign or site brought the visitor. Its format is a contract with the
 * Argos backend (see `lib/attribution.ts`).
 */
async function readAttributionCookie(request: APIRequestContext) {
  const { cookies } = await request.storageState();
  const cookie = cookies.find(({ name }) => name === "argos_attribution");
  return cookie
    ? {
        httpOnly: cookie.httpOnly,
        value: JSON.parse(decodeURIComponent(cookie.value)),
      }
    : null;
}

test.describe("Signup attribution", () => {
  test("records the campaign a visitor lands from", async ({ request }) => {
    await request.get(
      "/?utm_source=chatgpt&utm_medium=cpc&utm_campaign=cmpn_1&oppref=preview_mock",
    );

    const cookie = await readAttributionCookie(request);
    expect(cookie?.value).toMatchObject({
      v: 1,
      first: {
        source: "chatgpt",
        medium: "cpc",
        campaign: "cmpn_1",
        clickIds: { oppref: "preview_mock" },
        landingPath: "/",
      },
      last: { source: "chatgpt" },
    });
    expect(cookie?.httpOnly).toBe(true);
  });

  test("strips control characters, which the backend refuses", async ({
    request,
  }) => {
    await request.get("/?utm_source=%00goo%01gle&gclid=%00");

    const first = (await readAttributionCookie(request))?.value.first;
    expect(first).toMatchObject({ source: "google" });
    expect(first).not.toHaveProperty("clickIds");
  });

  test("keeps the first touch when another site sends the visitor back", async ({
    request,
  }) => {
    // The request context sends back the cookie the first response set.
    await request.get("/?utm_source=google&utm_medium=cpc&gclid=abc");
    await request.get("/pricing", {
      headers: { referer: "https://github.com/argos-ci/argos" },
    });

    expect((await readAttributionCookie(request))?.value).toMatchObject({
      first: { source: "google", clickIds: { gclid: "abc" } },
      last: { referrer: "github.com", landingPath: "/pricing" },
    });
  });

  test("writes nothing while the visitor browses the site", async ({
    request,
    baseURL,
  }) => {
    await request.get("/pricing", {
      headers: { referer: `${baseURL}/` },
    });

    expect(await readAttributionCookie(request)).toBeNull();
  });

  test("leaves a signed-in visitor alone", async ({ request }) => {
    await request.get("/?utm_source=google&utm_medium=cpc", {
      headers: { cookie: "argos_logged_in=1" },
    });

    expect(await readAttributionCookie(request)).toBeNull();
  });
});
