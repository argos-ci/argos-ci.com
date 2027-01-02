"use client";

import { useHasEntered } from "./useHasEntered";

/** Holds the animations of its content on their first frame until it is seen. */
export function PlayInView(props: { children: React.ReactNode }) {
  const { ref, hasEntered } = useHasEntered();
  return (
    <div
      ref={ref}
      className={hasEntered ? undefined : "**:[animation-play-state:paused]"}
    >
      {props.children}
    </div>
  );
}
