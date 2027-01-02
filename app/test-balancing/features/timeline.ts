/**
 * How long a minute is on screen: a cell of the page's grid as soon as ten of
 * them fit. Lines are drawn from `--label`, where the time starts.
 */
export const MINUTE =
  "[--minute:calc((100vw-5.5rem)/10)] sm:[--minute:calc((100vw-8rem)/10)] md:[--minute:3.75rem]";

/** One vertical line a minute. */
export const MINUTE_LINES = {
  backgroundImage:
    "repeating-linear-gradient(90deg, var(--neutral-4) 0 1px, transparent 1px var(--minute))",
};

/** A length of time, in seconds, on screen. */
export function toLength(seconds: number) {
  return `calc(var(--minute) * ${seconds / 60})`;
}
