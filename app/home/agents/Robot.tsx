import clsx from "clsx";

import { FollowPointer } from "@/components/FollowPointer";

/**
 * The agent, the faceted robot of the blog artwork, one arm up to hold what it
 * is showing. Its feet are the bottom edge of the drawing, its hand near the
 * top right corner, so the caller stands it on a line and lays a window on its
 * hand. The colors are the night's, the same in both themes.
 *
 * It looks at the reader's pointer.
 */
export function Robot(props: {
  className?: string;
  /** Goes up by one every time the robot changes what it holds. */
  turn: number;
}) {
  const { className, turn } = props;
  return (
    <FollowPointer className={className}>
      <svg
        viewBox="0 0 240 232"
        fill="none"
        aria-hidden
        className="w-full overflow-visible"
        strokeLinejoin="round"
      >
        {/* The raised arm, behind the body. It goes down around its shoulder
            and comes back up with the next window; on the first turn it only
            comes up. */}
        <g
          key={turn}
          className={clsx(
            "origin-[156px_146px] animate-arm-swap [transform-box:view-box] motion-reduce:animate-none",
            turn === 0 && "[animation-delay:-420ms]",
          )}
        >
          <path d="M150 138 192 104 204 116 162 154Z" fill="#5b46d6" />
          <path d="M192 104 206 46 220 50 204 116Z" fill="#8b76f5" />
          <circle cx="198" cy="110" r="10" fill="#1b1a52" stroke="#a594ff" />
          <path d="M202 48 200 28 210 20 224 26 224 50Z" fill="#fffdf9" />
          <path d="M210 20 224 26 224 50 212 48Z" fill="#c9bcff" />
        </g>
        {/* The body. */}
        <path
          d="M52 140 104 124 156 138 168 188 138 232 66 232 38 190Z"
          fill="#5b46d6"
        />
        <path d="M52 140 104 124 98 176 38 190Z" fill="#fffdf9" />
        <path d="M38 190 98 176 92 232 66 232Z" fill="#d9d1f5" />
        <path d="M98 176 168 188 138 232 92 232Z" fill="#3f31a8" />
        <path d="M104 124 156 138 168 188 98 176Z" fill="#7b63ee" />
        {/* The eye on its chest, Argos's. */}
        <circle cx="122" cy="158" r="12" fill="#070927" />
        <circle
          cx="122"
          cy="158"
          r="5"
          fill="#3fd5e2"
          className="animate-pulse motion-reduce:animate-none"
        />
        {/* The other arm, resting. */}
        <path d="M52 140 34 150 18 196 32 202 50 166Z" fill="#efe9ff" />
        <path d="M50 166 32 202 18 196 40 172Z" fill="#b7a8f7" />
        {/* The head. */}
        <path d="M86 112 122 110 124 132 90 134Z" fill="#1b1a52" />
        <g className="origin-bottom animate-bob [transform-box:fill-box] motion-reduce:animate-none">
          <path
            d="M50 54 92 26 146 34 168 66 156 108 92 122 52 98Z"
            fill="#7b63ee"
          />
          <path d="M50 54 92 26 84 62 76 112 52 98Z" fill="#fffdf9" />
          <path d="M92 26 146 34 168 66 84 62Z" fill="#e4dcff" />
          <path d="M76 112 92 122 156 108 158 100 80 106Z" fill="#3f31a8" />
          <path d="M90 66 160 69 152 101 86 106Z" fill="#0b0d33" />
          <g className="translate-x-[calc(var(--look-x,0)*9px)] translate-y-[calc(var(--look-y,0)*5px)] transition-transform duration-200 ease-out">
            <g
              fill="#3fd5e2"
              className="origin-center animate-blink [transform-box:fill-box] motion-reduce:animate-none"
            >
              <rect x="103" y="77" width="9" height="17" rx="4.5" />
              <rect x="131" y="77" width="9" height="16" rx="4.5" />
            </g>
          </g>
          <path d="M118 30 122 10" stroke="#c9bcff" strokeWidth="3" />
          <circle
            cx="122"
            cy="8"
            r="5"
            fill="#3fd5e2"
            className="animate-pulse motion-reduce:animate-none"
          />
        </g>
      </svg>
    </FollowPointer>
  );
}
