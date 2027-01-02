import clsx from "clsx";

import { ClaudeMark } from "./ClaudeMark";

/** Between two things the agent does, in milliseconds. */
const STEP_DELAY = 500;

/**
 * One turn with an agent: what it was asked, then, one after the other, the
 * commands it ran and its answer.
 */
export function AgentCard(props: {
  prompt: string;
  commands: string[];
  className?: string;
  /** The answer. */
  children: React.ReactNode;
}) {
  const { prompt, commands, className, children } = props;
  return (
    <div
      className={clsx(
        "overflow-hidden rounded-xl border-[0.5px] bg-app text-left text-default shadow-xl/10 dark:border-(--neutral-7)",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-low">
        <ClaudeMark className="size-3.5 shrink-0" />
        Claude Code
      </div>
      <div className="flex gap-2 bg-(--neutral-3) px-3.5 py-2 font-mono text-xxs">
        <span aria-hidden className="text-(--primary-11)">
          ›
        </span>
        {prompt}
      </div>
      <div className="px-3.5 pt-3 pb-4">
        {commands.map((command, index) => (
          <p
            key={command}
            style={{ animationDelay: `${(index + 1) * STEP_DELAY}ms` }}
            className="mb-1 flex animate-fade-in items-center gap-1.5 font-mono text-xxs text-low animate-duration-300 fill-mode-both motion-reduce:animate-none"
          >
            <span
              aria-hidden
              className="mb-0.5 size-1.5 shrink-0 rounded-bl-[1px] border-b border-l border-(--neutral-8)"
            />
            <span className="truncate">{command}</span>
          </p>
        ))}
        <p
          style={{ animationDelay: `${(commands.length + 1) * STEP_DELAY}ms` }}
          className="mt-2 animate-fade-in text-[0.8125rem] leading-relaxed animate-duration-500 fill-mode-both motion-reduce:animate-none [&_strong]:font-semibold"
        >
          {children}
        </p>
      </div>
    </div>
  );
}
