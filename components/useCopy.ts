import { useEffect, useState } from "react";

/** Copies text, and says so for two seconds. */
export function useCopy() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timeout = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copy = (text: string) => {
    // No clipboard without HTTPS, and the reader can deny it: the text is on
    // the page to select.
    navigator.clipboard?.writeText(text).then(
      () => setCopied(true),
      () => {},
    );
  };

  return { copied, copy };
}
