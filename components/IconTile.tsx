import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

const SIZES = {
  small: { tile: "size-8", icon: "size-4" },
  base: { tile: "size-9", icon: "size-4.5" },
  large: { tile: "size-10", icon: "size-5" },
};

/** An icon in a small raised tile, in the brand color. */
export function IconTile(props: {
  icon: LucideIcon;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const { icon: Icon, size = "base" } = props;
  return (
    <span
      className={clsx(
        "relative grid shrink-0 place-content-center rounded-lg border-[0.5px] bg-app text-(--primary-11) shadow-xs",
        SIZES[size].tile,
        props.className,
      )}
    >
      <Icon aria-hidden strokeWidth={1.75} className={SIZES[size].icon} />
    </span>
  );
}
