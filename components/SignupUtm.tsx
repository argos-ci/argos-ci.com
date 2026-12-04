"use client";

import { useEffect } from "react";

import { APP_URL } from "./session";

/** App pages a visitor can create an account from. */
const SIGNUP_PATHS = ["/signup", "/login"];

const UTM_PARAMS = ["utm_source", "utm_campaign"] as const;

/**
 * The campaign of the link this visit started on. Held in memory only, so it
 * lasts as long as the visitor browses the site without reloading and nothing
 * is written to their device.
 */
let landingUtm: URLSearchParams | null = null;

function readLandingUtm(): URLSearchParams {
  const searchParams = new URLSearchParams(window.location.search);
  const utm = new URLSearchParams();
  for (const param of UTM_PARAMS) {
    const value = searchParams.get(param);
    if (value) {
      utm.set(param, value);
    }
  }
  return utm;
}

/**
 * Add the campaign to a link that leads to signing up, so the app can record
 * which campaign an account came from. Other links are left alone.
 */
function tagSignupLink(target: EventTarget | null) {
  if (!landingUtm?.has("utm_source") || !(target instanceof Element)) {
    return;
  }
  const link = target.closest("a");
  if (!link) {
    return;
  }
  let url: URL;
  try {
    url = new URL(link.href);
  } catch {
    return;
  }
  if (
    url.origin !== new URL(APP_URL).origin ||
    !SIGNUP_PATHS.includes(url.pathname)
  ) {
    return;
  }
  for (const [param, value] of landingUtm) {
    url.searchParams.set(param, value);
  }
  link.href = url.toString();
}

/**
 * Carry the campaign a visitor arrived with (`utm_source`, `utm_campaign`) to
 * the app's signup links. One listener for the whole site rather than a prop on
 * each link, so a link added later, in a page or in an article, is covered too.
 */
export function SignupUtm() {
  useEffect(() => {
    landingUtm ??= readLandingUtm();
    const onEvent = (event: Event) => tagSignupLink(event.target);
    // `pointerdown` runs before a click of any button opens the link, and
    // before the context menu offers to open it elsewhere. `click` covers the
    // keyboard.
    const events = ["pointerdown", "click"] as const;
    for (const name of events) {
      document.addEventListener(name, onEvent, { capture: true });
    }
    return () => {
      for (const name of events) {
        document.removeEventListener(name, onEvent, { capture: true });
      }
    };
  }, []);
  return null;
}
