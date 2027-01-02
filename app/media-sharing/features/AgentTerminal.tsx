import clsx from "clsx";
import type { ReactNode } from "react";

import { ClaudeMark } from "@/components/ClaudeMark";

/**
 * A conversation, not a command log.
 *
 * The panel used to print CLI output — a count of diffs, a build conclusion,
 * a score. None of that is what the reader needs to believe the section: the
 * claim is that an agent reads a build and acts on it, and the thing that
 * demonstrates it is the agent saying what it found and what it is going to do.
 * Raw output only proved that a command exists.
 *
 * The shape follows a real Claude session in a terminal: what you typed sits in
 * a filled band, the reply is plain prose under it with nothing marking it, and
 * the caret waiting for your next message closes the window. Nothing here
 * labels the speakers — the band already says which turn is yours.
 *
 * Only the typed things are monospaced: your line and the tool call. The
 * agent's prose is set in the page's own face, because that is how it reads in
 * the real client — as writing, not as output.
 *
 * `tool` names the call the agent made, never its result, so the reader can see
 * the Argos CLI is doing real work without the panel becoming a transcript.
 */
type TerminalLine =
  | { kind: "tool"; text: string }
  // A node rather than a string, so a turn can carry a link.
  | { kind: "assistant"; text: ReactNode };

export function AgentTerminal(props: {
  /** The one thing you asked for. */
  prompt: string;
  lines: TerminalLine[];
  /** Sizing and entrance: the panel owns how it looks, not how big it is. */
  className?: string;
}) {
  const { prompt, lines, className } = props;

  return (
    <div
      className={clsx(
        // A column, so a caller that stretches the panel grows the conversation
        // and leaves the caret sitting on the bottom edge.
        "flex flex-col overflow-hidden rounded-xl border-[0.5px] bg-app shadow-md/7 dark:border-(--neutral-7)",
        className,
      )}
    >
      {/* The agent is named once, here, instead of on every turn it takes. */}
      <div className="flex items-center gap-2 border-b-[0.5px] px-3 py-2">
        <ClaudeMark className="size-3.5 shrink-0" />
        <span className="text-xs font-medium text-low">Claude Code</span>
      </div>

      {/* The filled band is what marks the turn as yours — the device the real
          session uses, and the reason no name is needed. Monospaced, since this
          is the one line that was actually typed. */}
      <div className="mt-2 flex gap-2 bg-(--neutral-3) px-4 py-1.5 font-mono text-xxs">
        <span aria-hidden className="shrink-0 text-(--violet-11)">
          ›
        </span>
        <p className="text-default">{prompt}</p>
      </div>

      <div className="flex-1 space-y-2.5 pt-3 pb-6">
        {lines.map((line, index) => (
          <Line key={index} line={line} />
        ))}
      </div>

      {/* The caret waiting for your next message. It is the only live element
          left: in a finished exchange the cursor sits at the input, not in the
          middle of something the agent already said. */}
      <div className="flex items-center gap-2 border-t-[0.5px] px-4 py-2.5">
        <span aria-hidden className="font-mono text-xxs text-(--violet-11)">
          ›
        </span>
        <span
          aria-hidden
          className="inline-block h-3 w-1.5 animate-pulse bg-(--violet-9)"
        />
      </div>
    </div>
  );
}

function Line(props: { line: TerminalLine }) {
  const { line } = props;

  if (line.kind === "tool") {
    // Dimmed, and hung off the same edge as the prose: the agent reaching for
    // Argos, subordinate to the turn above it rather than a command the reader
    // is invited to run. The empty first cell matches the bullet's box, so the
    // indent stays right without a magic number. A command longer than the
    // panel truncates rather than wraps — the real client does the same, and a
    // command broken across lines stops reading as one call.
    return (
      <div className="flex gap-2 px-4">
        <span aria-hidden className="size-1.5 shrink-0" />
        <span className="flex min-w-0 items-center gap-1.5 font-mono text-xxs text-low">
          {/* Drawn rather than typed. `⎿` is a box-drawing character, so its
              shape depends on whichever font resolves it — the same reason the
              answer bullet is a span and not a glyph. */}
          <span
            aria-hidden
            className="mb-0.5 size-1.5 shrink-0 rounded-bl-[1px] border-b border-l border-(--neutral-8)"
          />
          <span className="truncate">{line.text}</span>
        </span>
      </div>
    );
  }

  return (
    <div className="flex gap-2 px-4">
      {/* The disc the real client puts in front of every answer. Drawn rather
          than typed: a glyph would take its size from whichever font resolved,
          and this one has to line up with prose set in the page's face. */}
      <span
        aria-hidden
        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-(--violet-9)"
      />
      <p className="text-xs leading-relaxed text-default">{line.text}</p>
    </div>
  );
}
