"use client";

import { useEffect, useRef } from "react";

/**
 * Lets what it wraps look at the reader's pointer: `--look-x` and `--look-y`
 * go from -1 to 1, and stay unset without a mouse or with reduced motion.
 */
export function FollowPointer(props: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const canFollow = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!element || !canFollow) {
      return;
    }
    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        const look = (distance: number) =>
          Math.max(-1, Math.min(1, distance / 400)).toFixed(3);
        element.style.setProperty(
          "--look-x",
          look(event.clientX - (box.left + box.width / 2)),
        );
        element.style.setProperty(
          "--look-y",
          look(event.clientY - (box.top + box.height / 2)),
        );
      });
    };
    // Only while it is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        window.addEventListener("pointermove", onPointerMove, {
          passive: true,
        });
      } else {
        window.removeEventListener("pointermove", onPointerMove);
      }
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div ref={ref} className={props.className}>
      {props.children}
    </div>
  );
}
