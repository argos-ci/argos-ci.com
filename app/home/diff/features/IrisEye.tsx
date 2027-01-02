import clsx from "clsx";

import { FollowPointer } from "@/components/FollowPointer";

/** The blades of the iris, one every 30 degrees. */
const BLADES = Array.from({ length: 12 }, (_, index) => index * 30);
const BLADE_COLORS = ["#5b46d6", "#7b63ee", "#a594ff", "#6a53e2"];
/** The ticks of the outer ring, one every 6 degrees. */
const TICKS = Array.from({ length: 60 }, (_, index) => index * 6);

/**
 * iris, the diff engine, drawn as what its name says: an eye whose iris is a
 * camera aperture. It looks at the reader's pointer.
 */
export function IrisEye(props: { className?: string }) {
  return (
    <div aria-hidden className={clsx("relative", props.className)}>
      <Layer>
        <circle r="116" className="stroke-(--primary-8)" opacity="0.4" />
      </Layer>
      <Layer className="animate-orbit stroke-(--primary-9) motion-reduce:animate-none">
        {TICKS.map((angle) => {
          const isMajor = angle % 30 === 0;
          return (
            <line
              key={angle}
              y1="-108"
              y2={isMajor ? -98 : -103}
              transform={`rotate(${angle})`}
              opacity={isMajor ? 0.9 : 0.35}
              strokeLinecap="round"
            />
          );
        })}
        <circle
          cy="-116"
          r="3.5"
          stroke="none"
          className="fill-(--primary-9)"
        />
      </Layer>
      <Layer>
        <circle
          r="86"
          fill="#2a2380"
          className="stroke-(--primary-8)"
          strokeWidth="2"
        />
      </Layer>
      <Layer className="animate-aperture motion-reduce:animate-none">
        {BLADES.map((angle, index) => (
          <path
            key={angle}
            d="M0 -84A84 84 0 0 1 42 -72.7L31 -11.3 21.2 -25.3Z"
            transform={`rotate(${angle})`}
            fill={BLADE_COLORS[index % BLADE_COLORS.length]}
            stroke="#1b1a52"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
      </Layer>
      {/* The one part that moves with the pointer. */}
      <FollowPointer className="absolute inset-0">
        <Layer className="translate-x-[calc(var(--look-x,0)*7%)] translate-y-[calc(var(--look-y,0)*7%)] transition-transform duration-200 ease-out">
          <circle r="31" fill="#070927" stroke="#8b76f5" strokeWidth="2.5" />
          <circle cx="-11" cy="-13" r="5" fill="#fffdf9" />
        </Layer>
      </FollowPointer>
    </div>
  );
}

/**
 * A drawing of its own for each part: turning a whole `<svg>` is free, turning
 * a group inside one lays it out again on every frame.
 */
function Layer(props: { className?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="-120 -120 240 240"
      fill="none"
      className={clsx(
        "absolute inset-0 size-full overflow-visible",
        props.className,
      )}
    >
      {props.children}
    </svg>
  );
}
