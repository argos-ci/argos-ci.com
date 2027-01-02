import clsx from "clsx";

import { Card } from "./Card";
import { DotIndicator } from "./DotIndicator";
import { SmallTitle } from "./Typography";

/** A screenshot in an illustration, titled the way the build page titles it. */
export function ScreenshotCard(props: {
  title: string;
  variant?: React.ComponentProps<typeof DotIndicator>["variant"];
  /** At the end of the title bar. */
  right?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  const { title, variant = "neutral", right, className, children } = props;
  return (
    <Card
      shadow="high"
      className={clsx(
        "overflow-hidden text-default dark:border-(--neutral-7)",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b-[0.5px] px-3 py-2">
        <SmallTitle className="min-w-0">
          <DotIndicator variant={variant} />
          <span className="truncate">{title}</span>
        </SmallTitle>
        {right}
      </div>
      {children}
    </Card>
  );
}
