import { expect, test } from "@playwright/test";

const PAGE = "/docs/quickstart/ai-agent-setup";

/** What each reader of /setup sends, and where it has to land. */
const READERS = [
  {
    name: "a browser to the page",
    accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    location: PAGE,
  },
  {
    name: "an agent asking for markdown to the markdown",
    accept: "text/markdown, text/html, */*",
    location: `${PAGE}.md`,
  },
  {
    name: "curl to the markdown",
    accept: "*/*",
    location: `${PAGE}.md`,
  },
];

test.describe("/setup", () => {
  for (const { name, accept, location } of READERS) {
    test(`redirects ${name}`, async ({ request }) => {
      const response = await request.get("/setup", {
        headers: { accept },
        maxRedirects: 0,
      });
      expect(response.status()).toBe(307);
      expect(response.headers()["location"]).toBe(location);
    });
  }
});
