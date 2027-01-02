/** A step, its number in a cell of its own. */
export function NumberedStep(props: {
  index: number;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { index, title, className, children } = props;
  return (
    <li className={className}>
      <div className="grid h-full grid-cols-[--spacing(10)_minmax(0,1fr)] sm:grid-cols-[calc(--spacing(15)-1px)_minmax(0,1fr)]">
        <span
          aria-hidden
          className="border-r pt-5 text-center font-mono text-sm text-low"
        >
          {index}
        </span>
        <div className="p-4 pt-5 sm:px-6 sm:pb-6">
          <h3 className="mb-3 text-sm font-semibold">{title}</h3>
          {children}
        </div>
      </div>
    </li>
  );
}
