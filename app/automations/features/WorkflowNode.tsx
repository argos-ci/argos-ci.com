import clsx from "clsx";

/**
 * A step as the automation canvas draws it: an icon tile, what kind of step
 * it is, its name and its setting. `visited` marks the steps a run went
 * through, as the canvas does when a run is selected.
 */
export function WorkflowNode(props: {
  icon: React.ReactNode;
  kind: string;
  title: string;
  detail?: string;
  visited?: boolean;
  className?: string;
}) {
  const { icon, kind, title, detail, visited, className } = props;
  return (
    <div
      className={clsx(
        "flex w-full max-w-64 min-w-0 items-center gap-2.5 rounded-lg border-[0.5px] bg-app px-2.5 py-2 text-xs shadow-xs",
        visited && "ring-1 ring-(--orange-8)",
        className,
      )}
    >
      <div className="grid size-6 shrink-0 place-items-center rounded border-[0.5px] bg-app [&_svg]:size-3.5">
        {icon}
      </div>
      <div className="min-w-0 flex-1 leading-tight">
        <div className="truncate text-xxs text-low">{kind}</div>
        <div className="truncate font-medium">{title}</div>
        {detail ? (
          <div className="truncate text-xxs text-low">{detail}</div>
        ) : null}
      </div>
    </div>
  );
}

/** The line between two steps, orange where a run went through. */
export function WorkflowConnector(props: {
  visited?: boolean;
  className?: string;
}) {
  const { visited, className } = props;
  return (
    <div
      aria-hidden
      className={clsx(
        "h-4 w-px shrink-0",
        visited ? "bg-(--orange-9)" : "bg-(--neutral-7)",
        className,
      )}
    />
  );
}
