"use client";

import { CheckIcon, CopyIcon } from "lucide-react";

import { useCopy } from "./useCopy";

/** A command to run in a terminal, or to give an agent, copied in one click. */
export function CopyCommand(props: {
  command: string;
  /** "›" for an agent's prompt. */
  sign?: "$" | "›";
}) {
  const { command, sign = "$" } = props;
  const { copied, copy } = useCopy();
  const Icon = copied ? CheckIcon : CopyIcon;
  return (
    <button
      type="button"
      onClick={() => copy(command)}
      aria-label={`Copy ${command}`}
      className="group inline-flex max-w-full cursor-pointer items-center gap-2 rounded-lg border bg-app px-2.5 py-1.5 text-left font-mono text-xxs text-default shadow-xs transition hover:border-(--primary-8) hover:shadow-sm focus-visible:ring-4 focus-visible:ring-(--primary-a7) focus-visible:outline-hidden sm:gap-2.5 sm:px-3 sm:text-xs"
    >
      <span aria-hidden className="opacity-60">
        {sign}
      </span>
      <span className="min-w-0 wrap-anywhere">{command}</span>
      <Icon
        aria-hidden
        className="size-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
      />
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
