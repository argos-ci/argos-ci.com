import clsx from "clsx";

/**
 * A vertical line of the page's grid that something travels along. Colors come
 * from `className`: the background is the line, the text what travels. It is
 * moved by a transform, which the browser animates without painting.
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
          "absolute inset-y-0 -left-[0.5px] w-0.5 overflow-hidden motion-reduce:hidden",
          direction === "up" && "-scale-y-100",
        )}
      >
        <span
          className="absolute inset-x-0 top-0 h-1/5 animate-signal bg-current"
          style={{ animationDelay: `${delay}s` }}
        />
      </span>
    </span>
  );
}
