"use client";

import clsx from "clsx";
import { PencilIcon } from "lucide-react";
import { useState } from "react";

import { ScreenshotCard } from "@/components/ScreenshotCard";
import { Viewfinder } from "@/components/Viewfinder";

const BASELINE = "Free shipping over $50, and 30 days to change your mind.";
const CHANGES = "Free shipping over $80, and 14 days to change your mind.";

/**
 * The same sentence twice, with the words Argos marks: red for the ones that
 * are gone from the baseline, green for the new ones. The reader writes the
 * second one.
 */
export function ChangedWords() {
  const [text, setText] = useState(CHANGES);
  const { gone, added } = diffWords(BASELINE, text);
  // The marks sweep over the words in a loop until the reader writes.
  const isLooping = text === CHANGES;
  return (
    <div className="flex w-full max-w-76 flex-col gap-4">
      <ScreenshotCard title="Baseline">
        <p className={SENTENCE}>
          <Marked words={gone} tone="gone" isLooping={isLooping} />
        </p>
      </ScreenshotCard>
      <div className="relative">
        <ScreenshotCard
          title="Changes"
          variant="danger"
          right={
            <span className="flex items-center gap-1 text-xxs text-low">
              <PencilIcon aria-hidden className="size-3" />
              Edit the text
            </span>
          }
        >
          {/* The field is over the marked text, its own text transparent. */}
          <div className="relative">
            <p aria-hidden className={SENTENCE}>
              <Marked words={added} tone="new" isLooping={isLooping} />
            </p>
            <textarea
              value={text}
              onChange={(event) =>
                setText(event.target.value.replace(/\n/g, " "))
              }
              maxLength={72}
              spellCheck={false}
              aria-label="Changed text, edit it to see which words Argos marks"
              className={clsx(
                SENTENCE,
                "absolute inset-0 size-full resize-none overflow-hidden bg-transparent text-transparent caret-(--primary-9) outline-hidden select-text",
              )}
            />
          </div>
        </ScreenshotCard>
        <Viewfinder className="-inset-1.5 text-xs" />
      </div>
    </div>
  );
}

/** 16px on phones, or iOS zooms on the field. */
const SENTENCE =
  "min-h-19 px-4 py-3.5 font-accent text-base leading-6 font-medium wrap-break-word whitespace-pre-wrap sm:text-[0.9375rem]";

type Word = { text: string; isChanged: boolean };

function Marked(props: {
  words: Word[];
  tone: "gone" | "new";
  isLooping: boolean;
}) {
  const { words, tone, isLooping } = props;
  return words.map((word, index) =>
    word.isChanged ? (
      <span
        key={index}
        className={clsx(
          // As much margin out as padding in: a mark never moves the text.
          "-mx-[0.15em] rounded-[0.25em] bg-linear-to-r bg-size-[100%_100%] bg-no-repeat px-[0.15em] py-[0.1em]",
          isLooping && "animate-word-mark motion-reduce:animate-none",
          {
            gone: "from-(--danger-5) to-(--danger-5)",
            new: "from-(--success-5) to-(--success-5)",
          }[tone],
        )}
      >
        {word.text}
      </span>
    ) : (
      word.text
    ),
  );
}

/** Words, spaces, and each punctuation mark on its own. */
function split(text: string): string[] {
  return text.match(/\s+|[\p{L}\p{N}$€£%'’.-]*[\p{L}\p{N}%]|[^\s]/gu) ?? [];
}

/** The words of each text that are not in their longest common sequence. */
function diffWords(
  baseline: string,
  changes: string,
): { gone: Word[]; added: Word[] } {
  const a = split(baseline);
  const b = split(changes);
  // lengths[i][j]: how much a from i and b from j have in common.
  const lengths = Array.from({ length: a.length + 1 }, () =>
    Array.from({ length: b.length + 1 }, () => 0),
  );
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lengths[i]![j] =
        a[i] === b[j]
          ? lengths[i + 1]![j + 1]! + 1
          : Math.max(lengths[i + 1]![j]!, lengths[i]![j + 1]!);
    }
  }
  const gone = a.map((text) => ({ text, isChanged: text.trim() !== "" }));
  const added = b.map((text) => ({ text, isChanged: text.trim() !== "" }));
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      gone[i++]!.isChanged = false;
      added[j++]!.isChanged = false;
    } else if (lengths[i + 1]![j]! >= lengths[i]![j + 1]!) {
      i++;
    } else {
      j++;
    }
  }
  return { gone, added };
}
