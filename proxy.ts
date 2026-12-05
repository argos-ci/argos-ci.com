import { NextRequest, NextResponse } from "next/server";

import { captureAttribution } from "@/lib/attribution";
import { getMarkdownPath } from "@/lib/markdown-pages";

/**
 * Two jobs, one matcher entry each:
 *
 * - Markdown for Agents: requests that explicitly accept `text/markdown` get
 *   the markdown representation of the page (served by app/md/[[...slug]]);
 *   browsers keep getting HTML. Only on pages that have one
 *   (`lib/markdown-pages.ts`).
 * - Signup attribution: the campaign or site a visitor arrived from is kept in
 *   a cookie the app reads when they sign up (see `lib/attribution.ts`).
 *
 * The `Vary` and `rel="alternate"` headers of the markdown pages are set in
 * next.config.ts, not here: a `Link` header set from the proxy replaces the
 * ones the config adds rather than adding to them.
 */
export default function proxy(request: NextRequest) {
  const response = getMarkdownResponse(request) ?? NextResponse.next();
  captureAttribution(request, response);
  return response;
}

function getMarkdownResponse(request: NextRequest): NextResponse | null {
  if (!request.headers.get("accept")?.includes("text/markdown")) {
    return null;
  }
  const markdownPath = getMarkdownPath(request.nextUrl.pathname);
  if (!markdownPath) {
    return null;
  }
  const url = request.nextUrl.clone();
  url.pathname = markdownPath;
  return NextResponse.rewrite(url);
}

export const config = {
  // Next reads these without running the file, so they stay literals. Both
  // cover every page: no API route, no Next asset, no file with an extension,
  // not the markdown documents the rewrite serves, nor the requests GitBook's
  // pages under /docs make for their own assets.
  matcher: [
    {
      source: "/((?!api/|_next/|md/|md$|docs/~gitbook/|.*\\.[a-zA-Z0-9]+$).*)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
    // A visit can only come from a campaign or another site on a navigation
    // from outside the site, made signed out.
    {
      source: "/((?!api/|_next/|md/|md$|docs/~gitbook/|.*\\.[a-zA-Z0-9]+$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "rsc" },
        { type: "header", key: "sec-fetch-site", value: "same-origin" },
        { type: "cookie", key: "argos_logged_in" },
      ],
    },
  ],
};
