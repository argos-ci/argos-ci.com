import clsx from "clsx";

import type { FeatureColor } from "./colors";
import { LearnMoreLink } from "./LearnMoreLink";

/** Features side by side on the hairline grid, none of them behind a tab. */
export function FeatureCells(props: {
  cols: 2 | 3;
  children: React.ReactNode;
}) {
  const { cols, children } = props;
  return (
    <div
      className={clsx(
        "grid grid-cols-1 border-t max-md:divide-y md:divide-x",
        { 2: "md:grid-cols-2", 3: "md:grid-cols-3" }[cols],
      )}
    >
      {children}
    </div>
  );
}

export function FeatureCell(props: {
  title: string;
  text: string;
  href: string;
  color: FeatureColor;
  children: React.ReactNode;
}) {
  const { title, text, href, color, children } = props;
  return (
    <div className="flex min-w-0 flex-col">
      <div
        role="presentation"
        className="relative flex h-80 cursor-default items-center justify-center overflow-hidden border-b bg-subtle px-5 select-none"
      >
        {children}
      </div>
      <div className="flex-1 p-6 text-sm lg:px-8">
        <h3 className="mb-1.5 text-base font-semibold">{title}</h3>
        <p className="font-[450] text-low">{text}</p>
        <LearnMoreLink href={href} color={color} className="mt-3" />
      </div>
    </div>
  );
}
