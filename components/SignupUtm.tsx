/**
 * Runs in the browser as an inline script, so it must stay self-contained: no
 * import and nothing from the module scope.
 *
 * The campaign is read once from the URL of the page and kept in the closure,
 * so it lasts as long as the visitor browses without a full page load and
 * nothing is written to their device. Links to other pages of the site get the
 * campaign too, so a full page load (a reload, a new tab, a link in an article,
 * the docs) starts from a URL that still has it.
 */
function carrySignupUtm() {
  /** Origin of the Argos app (`APP_URL` in `./session`, a client module). */
  const appOrigin = "https://app.argos-ci.com";
  /** App pages a visitor can create an account from. */
  const signupPaths = ["/signup", "/login"];

  const searchParams = new URLSearchParams(window.location.search);
  const source = searchParams.get("utm_source");
  if (!source) {
    return;
  }
  const utm = {
    utm_source: source,
    utm_campaign: searchParams.get("utm_campaign"),
  };

  const tagLink = (event: Event) => {
    if (!(event.target instanceof Element)) {
      return;
    }
    const link = event.target.closest("a");
    if (!link) {
      return;
    }
    const isSignup =
      link.origin === appOrigin && signupPaths.includes(link.pathname);
    // A link to the page already open (an anchor of it) is left as it is: a new
    // query string would turn a scroll into a page load.
    const isOtherPage =
      link.origin === window.location.origin &&
      (link.pathname !== window.location.pathname ||
        link.search !== window.location.search);
    if (!isSignup && !isOtherPage) {
      return;
    }
    const url = new URL(link.href);
    for (const [param, value] of Object.entries(utm)) {
      if (value) {
        url.searchParams.set(param, value);
      }
    }
    link.href = url.toString();
  };

  // `pointerdown` runs before a click of any button opens the link, and before
  // the context menu offers to open it elsewhere. `click` covers the keyboard.
  document.addEventListener("pointerdown", tagLink, { capture: true });
  document.addEventListener("click", tagLink, { capture: true });
}

const script = `(${carrySignupUtm})()`;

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
