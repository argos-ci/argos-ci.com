import clsx from "clsx";

import { Card } from "./Card";

/** A page in a browser, in an illustration. */
export function BrowserCard(props: {
  url: string;
  /** Left of the URL: who can open it. */
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const { url, icon, className, children } = props;
  return (
    <Card
      shadow="high"
      className={clsx("overflow-hidden dark:border-(--neutral-7)", className)}
    >
      <div className="flex items-center gap-3 border-b-[0.5px] px-3 py-2">
        <span aria-hidden className="flex gap-1">
          <span className="size-2 rounded-full bg-(--neutral-6)" />
          <span className="size-2 rounded-full bg-(--neutral-6)" />
          <span className="size-2 rounded-full bg-(--neutral-6)" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-(--neutral-3) px-2 py-0.5 font-mono text-xxxs text-low [&>svg]:size-3 [&>svg]:shrink-0">
          {icon}
          <span className="truncate">{url}</span>
        </span>
      </div>
      {children}
    </Card>
  );
}
