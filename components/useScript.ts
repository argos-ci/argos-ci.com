import { createContext, useContext, useEffect, useState } from "react";

import { useHasEntered } from "./useHasEntered";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/** False in a carousel's panel until it is the one on screen. */
export const IsShownContext = createContext(true);

/**
 * What an illustration shows: a short script that plays once, when the reader
 * gets to it, then whatever they choose. The first frame is there from the
 * start, each of the next comes at its time, in milliseconds.
 *
 * The reader's first choice ends the script. Someone who asked their system
 * for reduced motion gets the last frame right away.
 */
export function useScript<T>(frames: readonly T[], times: readonly number[]) {
  const { ref, hasEntered } = useHasEntered();
  const isShown = useContext(IsShownContext);
  const isReduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<{ value: T } | null>(null);
  const isPlaying =
    hasEntered && isShown && !isReduced && !chosen && step < times.length;

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timeout = window.setTimeout(
      () => setStep(step + 1),
      times[step]! - (times[step - 1] ?? 0),
    );
    return () => window.clearTimeout(timeout);
  }, [isPlaying, step, times]);

  return {
    ref,
    value: chosen ? chosen.value : frames[isReduced ? times.length : step]!,
    setValue: (value: T) => setChosen({ value }),
    isChosen: chosen !== null,
  };
}
