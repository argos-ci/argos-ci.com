import clsx from "clsx";

import { ScreenshotCard } from "@/components/ScreenshotCard";

/** The accessibility tree of the product page: the price is gone here too. */
const LINES = [
  { text: "- main:" },
  { text: '  - heading "Night Runner"' },
  { text: "  - text: $120", removed: true },
  { text: '  - radiogroup "Size"' },
  { text: '  - button "Add to cart"' },
];

/** The other files of the build, their cards stacked behind. */
const OTHER_FILES = [
  { name: "openapi.json", className: "scale-[0.86]" },
  { name: "pricing.md", className: "scale-[0.93]" },
];

export function FileDiff() {
  return (
    <div className="w-full max-w-90">
      {OTHER_FILES.map((file) => (
        <ScreenshotCard
          key={file.name}
          title={file.name}
          className={clsx("-mb-1.5 h-9 origin-bottom", file.className)}
        />
      ))}
      <ScreenshotCard
        title="product page, ARIA snapshot"
        variant="danger"
        className="relative"
      >
        <ol className="py-2.5 font-mono text-[0.6875rem] leading-6">
          {LINES.map((line, index) => (
            <li
              key={line.text}
              className={clsx(
                "flex gap-3 px-3 whitespace-pre",
                line.removed &&
                  "animate-word-mark bg-linear-to-r from-(--danger-3) to-(--danger-3) bg-size-[100%_100%] bg-no-repeat text-(--danger-11) motion-reduce:animate-none",
              )}
            >
              <span className="w-3 text-right text-subtle">
                {line.removed ? "−" : index + 1}
              </span>
              {line.text}
            </li>
          ))}
        </ol>
      </ScreenshotCard>
    </div>
  );
}
