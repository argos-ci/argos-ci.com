import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import type { ComponentPropsWithRef } from "react";

export function Hero(
  props: ComponentPropsWithRef<"div"> & {
    /**
     * @default "start"
     */
    align?: "center" | "start";
  },
) {
  const { align = "start", ...rest } = props;
  return (
    <div
      {...rest}
      className={clsx(
        "flex flex-col gap-5",
        {
          center: "mx-auto max-w-3xl items-center text-center text-balance",
          start: "items-start",
        }[align],
        rest.className,
      )}
    />
  );
}

export function HeroHeading(props: ComponentPropsWithRef<"h1">) {
  return (
    <h1
      {...props}
      className={clsx(
        "font-accent text-4xl font-medium md:text-5xl",
        props.className,
      )}
    />
  );
}

export function HeroDescription(props: ComponentPropsWithRef<"p">) {
  return (
    <p
      {...props}
      className={clsx(
        "text-low [&_strong]:text-default max-w-2xl text-lg font-medium [&_strong]:font-semibold",
        props.className,
      )}
    />
  );
}

export function HeroActions(props: ComponentPropsWithRef<"div">) {
  return (
    <div {...props} className={clsx("mt-5 flex gap-4", props.className)} />
  );
}

/** The page's name in a pill above the heading, with its icon. */
export function HeroBadge(props: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  const { icon: Icon } = props;
  return (
    <div className="flex items-center gap-2 rounded-full border bg-app px-3 py-1.5 text-xs font-medium">
      <Icon aria-hidden className="size-3.5 text-(--primary-11)" />
      {props.children}
    </div>
  );
}

/** A figure in a pill under the description: a count, a date. */
export const HERO_STAT_CLASS_NAME =
  "inline-flex items-center gap-1.5 rounded-full border-[0.5px] bg-app/80 px-2.5 py-1 text-xs font-medium shadow-xs backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-sm";
