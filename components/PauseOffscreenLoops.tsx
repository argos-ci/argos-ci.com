"use client";

import { useEffect } from "react";

/**
 * Pauses the looping animations of the sections nobody is looking at, CSS and
 * SVG alike: left alone, every loop of the page runs as long as it is open.
 * Animations that play once are left to finish.
 */
export function PauseOffscreenLoops() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        toggleLoops(entry.target, entry.isIntersecting);
      }
    });
    for (const section of document.querySelectorAll("section")) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}

function toggleLoops(element: Element, isPlaying: boolean) {
  for (const animation of element.getAnimations({ subtree: true })) {
    if (animation.effect?.getComputedTiming().iterations !== Infinity) {
      continue;
    }
    if (isPlaying) {
      animation.play();
    } else {
      animation.pause();
    }
  }
  for (const svg of element.querySelectorAll("svg")) {
    if (isPlaying) {
      svg.unpauseAnimations();
    } else {
      svg.pauseAnimations();
    }
  }
}
