import { useCallback, useState } from "react";

/** Whether the reader has got to an element: well into the screen, once. */
export function useHasEntered() {
  const [hasEntered, setHasEntered] = useState(false);
  const ref = useCallback((node: HTMLElement | null) => {
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-20% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, hasEntered };
}
