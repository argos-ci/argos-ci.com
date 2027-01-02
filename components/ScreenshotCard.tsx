import clsx from "clsx";

import { Card } from "./Card";
import { DotIndicator } from "./DotIndicator";
import { SmallTitle } from "./Typography";

/** A screenshot in an illustration, titled the way the build page titles it. */
export function ScreenshotCard(props: {
  title: string;
  variant?: React.ComponentProps<typeof DotIndicator>["variant"];
  className?: string;
  children?: React.ReactNode;
}) {
  const { title, variant = "neutral", className, children } = props;
  return (
    <Card
      shadow="high"
      className={clsx(
        "overflow-hidden text-default dark:border-(--neutral-7)",
        className,
      )}
    >
      <div className="border-b-[0.5px] px-3 py-2">
        <SmallTitle className="min-w-0">
          <DotIndicator variant={variant} />
          <span className="truncate">{title}</span>
        </SmallTitle>
      </div>
      {children}
    </Card>
  );
}
