import clsx from "clsx";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";

import { type FeatureColor, TEXT_COLORS } from "./colors";

export function LearnMoreLink(props: {
  href: string;
  color: FeatureColor;
  className?: string;
}) {
  return (
    <Link
      href={props.href}
      className={clsx(
        "group inline-block text-sm font-medium",
        TEXT_COLORS[props.color],
        props.className,
      )}
    >
      Learn more
      <ChevronRightIcon className="-mt-px ml-0.5 inline size-4 transition group-hover:translate-x-1 group-focus:translate-x-1" />
    </Link>
  );
}
