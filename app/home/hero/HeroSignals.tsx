import clsx from "clsx";

import {
  cypress,
  github,
  gitlab,
  microsoftTeams,
  playwright,
  slack,
  storybook,
  vitest,
} from "@/app/assets/brands/library";
import type { Brand } from "@/app/assets/brands/types";
import { ThemeImage } from "@/components/ThemeImage";

/** The size of a cell of the page's grid (components/Grid.tsx). */
const CELL = 60;
/** The line the screenshot starts on, where every signal goes or comes from. */
const SCREENSHOT_ROW = 9;

/**
 * A tool in a cell of the grid. Going down a side, each one is further from
 * the middle: no signal runs along another tool. None on the rows above the
 * second, where the announcement can be as wide as its text.
 */
type Tool = { brand: Brand; column: number; row: number };

const SOURCES: Tool[] = [
  { brand: playwright, column: 3, row: 2 },
  { brand: storybook, column: 2, row: 4 },
  { brand: vitest, column: 1, row: 5 },
  { brand: cypress, column: 0, row: 7 },
];

const DESTINATIONS: Tool[] = [
  { brand: github, column: 14, row: 2 },
  { brand: slack, column: 15, row: 3 },
  { brand: gitlab, column: 16, row: 5 },
  { brand: microsoftTeams, column: 17, row: 6 },
];

/**
 * Screenshots come in from the test tools on the left, results go out to where
 * the team works on the right, all of it along the lines of the page's grid.
 */
export function HeroSignals() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 left-1/2 w-max-content -translate-x-1/2 max-xl:hidden"
    >
      {SOURCES.map(({ column, row }, index) => (
        <Signal
          key={column}
          column={column + 1}
          row={row + 1}
          direction="down"
          index={index}
        />
      ))}
      {DESTINATIONS.map(({ column, row }, index) => (
        <Signal
          key={column}
          column={column}
          row={row + 1}
          direction="up"
          index={index + 0.5}
        />
      ))}
      {[...SOURCES, ...DESTINATIONS].map(({ brand, column, row }) => (
        <span
          key={brand.name}
          // One pixel more than the cell, to sit on the lines on all sides.
          className="absolute flex size-[61px] items-center justify-center border bg-app shadow-xs"
          style={{ left: column * CELL, top: row * CELL }}
        >
          <ThemeImage src={brand.logo} alt="" className="size-7" />
        </span>
      ))}
    </div>
  );
}

/**
 * The line between a tool and the screenshot, and what travels along it. The
 * pulse is moved by a transform, which the browser animates without painting.
 */
function Signal(props: {
  column: number;
  row: number;
  direction: "down" | "up";
  index: number;
}) {
  const { column, row, direction, index } = props;
  return (
    <span
      className="absolute w-px bg-(--primary-6)"
      style={{
        left: column * CELL,
        top: row * CELL,
        height: (SCREENSHOT_ROW - row) * CELL,
      }}
    >
      <span
        className={clsx(
          "absolute inset-y-0 -left-[0.5px] w-0.5 overflow-hidden motion-reduce:hidden",
          direction === "up" && "-scale-y-100",
        )}
      >
        <span
          className="absolute inset-x-0 top-0 h-1/5 animate-signal bg-(--primary-9)"
          style={{ animationDelay: `${index * 0.9}s` }}
        />
      </span>
    </span>
  );
}
