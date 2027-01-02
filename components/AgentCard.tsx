import clsx from "clsx";
import { Children, cloneElement, isValidElement } from "react";

import { ClaudeMark } from "./ClaudeMark";

/** In milliseconds: before the agent starts, and between two things it does. */
const PAUSE = 350;
/** What it takes to type a character, and to say a word. */
const CHARACTER = 16;
const WORD = 38;

/**
 * One turn with an agent, the way a terminal shows it: what it was asked, then
 * the commands it types one after the other, then its answer, word by word.
 */
export function AgentCard(props: {
  prompt: string;
  commands: string[];
  className?: string;
  /** The answer. */
  children: React.ReactNode;
}) {
  const { prompt, commands, className, children } = props;
  let clock = PAUSE;
  const starts: number[] = [];
  for (const command of commands) {
    starts.push(clock);
    clock += command.length * CHARACTER + PAUSE;
  }
  return (
    <div
      className={clsx(
        "overflow-hidden rounded-xl border-[0.5px] bg-app text-left text-default dark:border-(--neutral-7)",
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
            className="mb-1 flex items-center gap-1.5 font-mono text-xxs text-low"
          >
            <span
              aria-hidden
              className="mb-0.5 size-1.5 shrink-0 animate-appear rounded-bl-[1px] border-b border-l border-(--neutral-8) motion-reduce:animate-none"
              style={{ animationDelay: `${starts[index]}ms` }}
            />
            <span
              className="animate-type truncate motion-reduce:animate-none"
              style={{
                animationDelay: `${starts[index]}ms`,
                animationDuration: `${command.length * CHARACTER}ms`,
                animationTimingFunction: `steps(${command.length})`,
              }}
            >
              {command}
            </span>
          </p>
        ))}
        <p className="mt-2 text-[0.8125rem] leading-relaxed [&_strong]:font-semibold">
          {streamWords(children, { delay: clock + PAUSE / 2 })}
        </p>
      </div>
    </div>
  );
}

/** The same content, each word with the moment it comes in. */
function streamWords(
  node: React.ReactNode,
  clock: { delay: number },
): React.ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") {
      return child.split(/(\s+)/).map((part, index) => {
        if (!part.trim()) {
          return part;
        }
        clock.delay += WORD;
        return (
          <span
            key={index}
            className="animate-appear motion-reduce:animate-none"
            style={{ animationDelay: `${clock.delay}ms` }}
          >
            {part}
          </span>
        );
      });
    }
    if (isValidElement<React.PropsWithChildren>(child)) {
      return cloneElement(
        child,
        undefined,
        streamWords(child.props.children, clock),
      );
    }
    return child;
  });
}
