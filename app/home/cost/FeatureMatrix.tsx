import clsx from "clsx";
import { CheckIcon, MinusIcon } from "lucide-react";
import Link from "next/link";

import { Viewfinder } from "@/components/Viewfinder";

import { MATRIX_COMPARISONS, MATRIX_ROWS } from "./matrix";

/**
 * What each tool does, from the same data as the compare pages. On phones a
 * row's title takes the full width, above its four answers.
 */
export function FeatureMatrix() {
  return (
    <div className="relative border-t">
      {/* A third of the width for the titles, a sixth per tool: every column
          line is on the page's grid. */}
      <table className="w-full table-fixed text-left text-sm max-md:block max-md:*:block">
        <thead>
          <tr className="max-md:grid max-md:grid-cols-4 md:border-b">
            <th scope="col" className="max-md:hidden md:w-1/3">
              <span className="sr-only">Feature</span>
            </th>
            <th
              scope="col"
              className="bg-(--primary-2) px-3 py-4 font-accent text-base font-medium text-(--primary-11) md:px-6"
            >
              Argos
            </th>
            {MATRIX_COMPARISONS.map((comparison) => (
              <th
                key={comparison.slug}
                scope="col"
                className="px-3 py-4 font-accent text-base font-medium max-md:text-sm md:border-l md:px-6"
              >
                <Link
                  href={`/compare/${comparison.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {comparison.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MATRIX_ROWS.map((row) => (
            <tr
              key={row.title}
              className="border-t max-md:grid max-md:grid-cols-4 md:first:border-t-0"
            >
              <th
                scope="row"
                className="px-4 py-3 font-medium max-md:col-span-4 max-md:pb-1 sm:px-10"
              >
                {row.title}
                <span className="block text-xs font-normal text-low">
                  {row.description}
                </span>
              </th>
              {row.cells.map((cell, index) => (
                <td
                  key={index}
                  className={clsx(
                    "px-3 py-3 max-md:text-xs md:px-6",
                    index === 0
                      ? "bg-(--primary-2) font-medium"
                      : "text-low md:border-l",
                  )}
                >
                  <Cell value={cell} highlight={index === 0} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Viewfinder className="inset-y-0 left-1/3 w-1/6 max-md:hidden" />
    </div>
  );
}

function Cell(props: { value: string; highlight: boolean }) {
  const { value, highlight } = props;
  if (value === "✔️") {
    return (
      <>
        <CheckIcon
          aria-hidden
          className={clsx("size-4", highlight && "text-(--primary-11)")}
        />
        <span className="sr-only">Yes</span>
      </>
    );
  }
  if (value === "❌") {
    return (
      <>
        <MinusIcon aria-hidden className="size-4 opacity-50" />
        <span className="sr-only">No</span>
      </>
    );
  }
  return value;
}
