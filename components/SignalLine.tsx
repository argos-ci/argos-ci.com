import clsx from "clsx";

/**
 * A vertical line of the page's grid that a faint light travels along, slow
 * enough to be noticed only by who looks for it. Colors come from `className`:
 * the background is the line, the text the light. It is moved by a transform,
 * which the browser animates without painting.
 */
export function SignalLine(props: {
  className: string;
  style?: React.CSSProperties;
  direction?: "down" | "up";
  /** In seconds. */
  delay?: number;
}) {
  const { className, style, direction = "down", delay = 0 } = props;
  return (
    <span
      aria-hidden
      className={clsx("pointer-events-none absolute w-px", className)}
      style={style}
    >
      <span
        className={clsx(
          "absolute inset-0 overflow-hidden motion-reduce:hidden",
          direction === "up" && "-scale-y-100",
        )}
      >
        <span
          className="absolute inset-x-0 top-0 h-1/2 animate-signal bg-linear-to-b from-transparent via-current to-transparent"
          style={{ animationDelay: `${delay}s` }}
        />
      </span>
    </span>
  );
}
