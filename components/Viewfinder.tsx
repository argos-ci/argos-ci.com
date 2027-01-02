import clsx from "clsx";

const CORNERS = {
  "top-left": "top-0 left-0 border-t-2 border-l-2",
  "top-right": "top-0 right-0 border-t-2 border-r-2",
  "bottom-left": "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-right": "right-0 bottom-0 border-r-2 border-b-2",
};

type Corner = keyof typeof CORNERS;

/**
 * The four corners of a viewfinder: Argos is looking at this. They frame the
 * parent, or the part of it `className` positions them over, and scale with
 * its font size.
 */
export function Viewfinder(props: {
  className: string;
  /** Leaves corners out, where the framed edge fades away. */
  corners?: Corner[];
}) {
  const { className, corners } = props;
  return (
    <span
      aria-hidden
      className={clsx("pointer-events-none absolute", className)}
    >
      {(corners ?? (Object.keys(CORNERS) as Corner[])).map((corner) => (
        <span
          key={corner}
          className={clsx(
            "absolute size-[1em] border-(--primary-9)",
            CORNERS[corner],
          )}
        />
      ))}
    </span>
  );
}
