/** Origin of the Argos app (`APP_URL` in `./session`, a client module). */
const APP_ORIGIN = "https://app.argos-ci.com";

/** App pages a visitor can create an account from. */
const SIGNUP_PATHS = ["/signup", "/login"];

const UTM_PARAMS = ["utm_source", "utm_campaign"];

/**
 * Runs in the browser as an inline script, so it must stay self-contained: no
 * import and nothing from the module scope, only its arguments.
 *
 * The campaign is read once from the URL of the page and kept in the closure,
 * so it lasts as long as the visitor browses without a full page load and
 * nothing is written to their device. Links to other pages of the site get the
 * campaign too, so a full page load (a reload, a new tab, a link in an article,
 * the docs) starts from a URL that still has it.
 */
function carrySignupUtm(
  appOrigin: string,
  signupPaths: string[],
  utmParams: string[],
) {
  const searchParams = new URLSearchParams(window.location.search);
  const utm: [string, string][] = [];
  for (const param of utmParams) {
    const value = searchParams.get(param);
    if (value) {
      utm.push([param, value]);
    }
  }
  if (!searchParams.get("utm_source")) {
    return;
  }

  const tagLink = (event: Event) => {
    if (!(event.target instanceof Element)) {
      return;
    }
    const link = event.target.closest("a");
    if (!link) {
      return;
    }
    let url: URL;
    try {
      url = new URL(link.href);
    } catch {
      return;
    }
    const isSignup =
      url.origin === appOrigin && signupPaths.includes(url.pathname);
    // A link to the page already open (an anchor of it) is left as it is: a new
    // query string would turn a scroll into a page load.
    const isOtherPage =
      url.origin === window.location.origin &&
      (url.pathname !== window.location.pathname ||
        url.search !== window.location.search);
    if (!isSignup && !isOtherPage) {
      return;
    }
    for (const [param, value] of utm) {
      url.searchParams.set(param, value);
    }
    link.href = url.toString();
  };

  // `pointerdown` runs before a click of any button opens the link, and before
  // the context menu offers to open it elsewhere. `click` covers the keyboard.
  document.addEventListener("pointerdown", tagLink, { capture: true });
  document.addEventListener("click", tagLink, { capture: true });
}

const script = `(${carrySignupUtm.toString()})(${[APP_ORIGIN, SIGNUP_PATHS, UTM_PARAMS].map((arg) => JSON.stringify(arg)).join(",")})`;

/**
 * Carry the campaign a visitor arrived with (`utm_source`, `utm_campaign`) to
 * the app's signup links, so the app can record which campaign an account came
 * from. One listener for the whole site rather than a prop on each link, so a
 * link added later, in a page or in an article, is covered too.
 *
 * An inline script rather than an effect: the signup links are clickable as
 * soon as the page is painted, well before React has hydrated it.
 */
export function SignupUtm() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
