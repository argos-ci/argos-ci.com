import clsx from "clsx";

/**
 * A dashed card inviting an action (the roadmap's request card, the
 * changelog's way to the roadmap), for any element: a link or a button. Its
 * dots turn to the brand color on hover through `--dot`.
 */
export const DOTTED_CARD_CLASS_NAME =
  "group relative overflow-hidden rounded-xl border-[0.5px] border-dashed border-(--neutral-7) transition [--dot:var(--neutral-6)] hover:border-(--primary-8) hover:bg-(--primary-2) hover:[--dot:var(--primary-7)] focus-visible:ring-4 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden";

/** The card's dots; `className` masks them around a spot. */
export function DotPattern(props: { className: string }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "absolute inset-0 bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-size-[12px_12px]",
        props.className,
      )}
    />
  );
}
