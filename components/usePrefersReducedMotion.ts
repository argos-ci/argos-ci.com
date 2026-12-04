import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Whether the reader asked their system for less motion.
 *
 * Anything that moves on its own without being asked (a carousel advancing, a
 * countdown filling) has to hold still for them. It is also what makes those
 * components capturable: the visual tests run with reduced motion, because a
 * timer written in JavaScript is out of reach of the screenshot's own
 * animation freeze, which only knows CSS animations.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
