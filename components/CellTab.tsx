import clsx from "clsx";

/** A choice in a row of cells. The chosen one has a line on top. */
export function CellTab(props: {
  isCurrent: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const { isCurrent, onClick, className, children } = props;
  return (
    <button
      type="button"
      aria-pressed={isCurrent}
      onClick={onClick}
      className={clsx(
        "relative flex cursor-pointer flex-col text-left transition-colors duration-200",
        isCurrent ? "bg-subtle" : "text-low hover:bg-subtle",
        className,
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "absolute inset-x-0 top-0 h-0.5 bg-(--primary-9) transition-opacity duration-200",
          isCurrent ? "opacity-100" : "opacity-0",
        )}
      />
      {children}
    </button>
  );
}
