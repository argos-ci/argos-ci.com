import clsx from "clsx";

/**
 * The rail of the current tab, filling from the top while a showcase waits to
 * advance. It starts when it mounts: render it only while the wait runs.
 */
export function Countdown(props: {
  /** In milliseconds. */
  duration: number;
  className: string;
}) {
  return (
    <span
      aria-hidden
      className={clsx(
        "absolute inset-y-0 left-0 origin-top animate-countdown",
        props.className,
      )}
      style={{ animationDuration: `${props.duration}ms` }}
    />
  );
}
