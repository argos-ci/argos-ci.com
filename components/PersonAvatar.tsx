import clsx from "clsx";
import { CheckIcon, UserIcon, XIcon } from "lucide-react";

import { ThemeImage, type ThemeImageProps } from "./ThemeImage";

/** Someone in an illustration, with the review they left. */
export function PersonAvatar(props: {
  /** Without one, it is the reader. */
  src?: ThemeImageProps["src"];
  verdict?: "approved" | "rejected";
  /** Sets the size. */
  className: string;
}) {
  const { src, verdict, className } = props;
  const Icon = verdict === "approved" ? CheckIcon : XIcon;
  return (
    <span className={clsx("relative block shrink-0", className)}>
      {src ? (
        <ThemeImage
          src={src}
          alt=""
          className="size-full rounded-full border-[0.5px] object-cover"
        />
      ) : (
        <span className="grid size-full place-items-center rounded-full border border-dashed border-(--neutral-8) text-low">
          <UserIcon className="size-1/2" />
        </span>
      )}
      {verdict ? (
        <span
          className={clsx(
            "absolute -right-1 -bottom-1 grid size-1/2 min-h-3.5 min-w-3.5 place-items-center rounded-full text-white ring-2 ring-(--neutral-1)",
            verdict === "approved" ? "bg-(--success-9)" : "bg-(--danger-9)",
          )}
        >
          <Icon className="size-3/4" strokeWidth={3.5} />
        </span>
      ) : null}
    </span>
  );
}
