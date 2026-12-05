import type { NextRequest, NextResponse } from "next/server";

/**
 * Where a visitor came from, so the app can tell at signup which campaign or
 * site brought them.
 *
 * The `argos_attribution` cookie is read at signup by the Argos backend and
 * also written by its app shell, both in argos-ci/argos
 * (`apps/backend/src/attribution/touch.ts`), which owns its format and drops
 * a value it cannot parse. A change to its shape goes in both repositories,
 * and `v` is bumped when an older value can no longer be read.
 */
const ATTRIBUTION_COOKIE_NAME = "argos_attribution";

/** Set by the app with the session, so the marketing site can read it. */
const LOGGED_IN_COOKIE_NAME = "argos_logged_in";

const ATTRIBUTION_COOKIE_MAX_AGE_SECONDS = 90 * 24 * 3600;

const UTM_PARAMS = {
  utm_source: "source",
  utm_medium: "medium",
  utm_campaign: "campaign",
  utm_term: "term",
  utm_content: "content",
} as const;

/** The click identifiers ad networks append, which their conversion APIs match on. */
const CLICK_ID_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "oppref",
  "msclkid",
  "li_fat_id",
  "fbclid",
  "twclid",
  "rdt_cid",
] as const;

/** The backend's limits: a longer value fails its validation. */
const MAX_PARAM_LENGTH = 150;
const MAX_CLICK_ID_LENGTH = 255;
const MAX_HOST_LENGTH = 253;

/**
 * Browsers drop a cookie over 4096 bytes, name and attributes included, so a
 * value that would not fit is not written at all.
 */
const MAX_COOKIE_VALUE_LENGTH = 3800;

/** The site, and every subdomain the cookie is shared with. */
const ARGOS_DOMAIN = "argos-ci.com";

type AttributionTouch = {
  at: string;
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  clickIds?: Partial<Record<(typeof CLICK_ID_PARAMS)[number], string>>;
  /** The referring site's hostname, only when it is not Argos itself. */
  referrer?: string;
  landingPath?: string;
};

/**
 * Postgres refuses `\u0000` in the jsonb the backend stores the cookie in, and
 * the backend drops a cookie holding any control character.
 */
const CONTROL_CHARACTERS = /\p{Cc}/gu;

function readParam(params: URLSearchParams, name: string, maxLength: number) {
  const value = params.get(name)?.replace(CONTROL_CHARACTERS, "").trim();
  return value ? value.slice(0, maxLength) : undefined;
}

function matchesDomain(host: string, domains: string[]) {
  return domains.some(
    (domain) => host === domain || host.endsWith(`.${domain}`),
  );
}

function readExternalReferrer(
  referrer: string | null,
  internalDomains: string[],
): string | undefined {
  if (!referrer) {
    return undefined;
  }
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return undefined;
  }
  if (!host || matchesDomain(host, internalDomains)) {
    return undefined;
  }
  return host.slice(0, MAX_HOST_LENGTH);
}

/**
 * The touch a page view records, or null when it carries no campaign and
 * comes from no other site: browsing between pages, or a direct visit, which
 * must not replace the campaign that brought the visitor.
 */
function readTouch(input: {
  url: URL;
  referrer: string | null;
  now: Date;
  internalDomains: string[];
}): AttributionTouch | null {
  const { searchParams } = input.url;
  const touch: AttributionTouch = { at: input.now.toISOString() };
  let found = false;

  for (const [param, key] of Object.entries(UTM_PARAMS)) {
    const value = readParam(searchParams, param, MAX_PARAM_LENGTH);
    if (value) {
      touch[key] = value;
      found = true;
    }
  }

  for (const param of CLICK_ID_PARAMS) {
    const value = readParam(searchParams, param, MAX_CLICK_ID_LENGTH);
    if (value) {
      touch.clickIds = { ...touch.clickIds, [param]: value };
      found = true;
    }
  }

  const referrer = readExternalReferrer(input.referrer, input.internalDomains);
  if (referrer) {
    touch.referrer = referrer;
    found = true;
  }

  if (!found) {
    return null;
  }

  touch.landingPath = input.url.pathname.slice(0, MAX_PARAM_LENGTH);
  return touch;
}

function checkIsRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * The first touch of an existing cookie, carried over as it is: the backend
 * validates it at signup, and checking it here against a copy of its rules
 * would discard a touch the moment the two drifted apart.
 */
function readFirstTouch(value: string | undefined): object | null {
  if (!value) {
    return null;
  }
  try {
    const attribution: unknown = JSON.parse(value);
    return checkIsRecord(attribution) &&
      attribution.v === 1 &&
      checkIsRecord(attribution.first) &&
      typeof attribution.first.at === "string"
      ? attribution.first
      : null;
  } catch {
    return null;
  }
}

/**
 * Record the campaign or site a signed-out visitor arrived from. The first
 * touch stays the one that first brought them; the last is always the newest.
 */
export function captureAttribution(
  request: NextRequest,
  response: NextResponse,
): void {
  const referrer = request.headers.get("referer");
  if (
    (!referrer && !request.nextUrl.search) ||
    request.cookies.has(LOGGED_IN_COOKIE_NAME)
  ) {
    return;
  }
  // The Host header rather than `nextUrl`, which names the server's own
  // hostname under `next start`.
  const host = request.headers.get("host");
  const hostname = host
    ? new URL(`http://${host}`).hostname
    : request.nextUrl.hostname;
  const touch = readTouch({
    url: request.nextUrl,
    referrer,
    now: new Date(),
    internalDomains: [ARGOS_DOMAIN, hostname],
  });
  if (!touch) {
    return;
  }
  const value = JSON.stringify({
    v: 1,
    first:
      readFirstTouch(request.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value) ??
      touch,
    last: touch,
  });
  if (encodeURIComponent(value).length > MAX_COOKIE_VALUE_LENGTH) {
    return;
  }
  response.cookies.set(ATTRIBUTION_COOKIE_NAME, value, {
    // Shared with the app on production; a preview deployment keeps its own.
    domain: matchesDomain(hostname, [ARGOS_DOMAIN]) ? ARGOS_DOMAIN : undefined,
    path: "/",
    maxAge: ATTRIBUTION_COOKIE_MAX_AGE_SECONDS,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    httpOnly: true,
  });
}
