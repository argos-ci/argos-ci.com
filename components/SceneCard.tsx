import clsx from "clsx";

import { Card } from "./Card";

/**
 * The frame of the large illustrations, the same for all of them: fourteen
 * cells of the page's grid by six, so its sides are on lines and nothing jumps
 * from one to the next. On phones it is as tall as what it holds.
 */
export function SceneCard(props: {
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  const { ref, children } = props;
  return (
    <Card
      ref={ref}
      shadow="high"
      className="flex w-full max-w-210 animate-slide-up-fade flex-col overflow-hidden text-left animate-duration-500 fill-mode-both motion-reduce:animate-fade-in sm:h-90"
    >
      {children}
    </Card>
  );
}

/** What the scene is about on the left, where it stands on the right. */
export function SceneHeader(props: { children: React.ReactNode }) {
  return (
    <div className="flex h-10 shrink-0 items-center justify-between gap-3 border-b-[0.5px] px-4">
      {props.children}
    </div>
  );
}

/** The result of the pane on its left, or above it on phones. */
export function ScenePane(props: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "flex min-w-0 items-center justify-center border-t-[0.5px] bg-subtle sm:border-t-0 sm:border-l-[0.5px]",
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}
