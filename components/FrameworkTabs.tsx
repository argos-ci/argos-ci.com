"use client";

import clsx from "clsx";
import { useState } from "react";

import { CellTab } from "@/components/CellTab";

/**
 * One framework, or one way to install, at a time. The panels share a cell, so
 * the section keeps the height of the tallest, and all of them are in the HTML.
 */
export function FrameworkTabs(props: {
  /** What the tabs choose between. */
  label: string;
  /**
   * For five tabs: the first is twice as wide as the others, and a row of its
   * own on phones.
   */
  isFirstWide?: boolean;
  tabs: {
    key: string;
    name: string;
    icon: React.ReactNode;
    panel: React.ReactNode;
  }[];
}) {
  const { label, isFirstWide = false, tabs } = props;
  const [index, setIndex] = useState(0);
  return (
    <>
      <div
        role="group"
        aria-label={label}
        className={clsx(
          "grid",
          isFirstWide
            ? "grid-cols-4 sm:grid-cols-6"
            : "auto-cols-fr grid-flow-col divide-x",
        )}
      >
        {tabs.map((tab, tabIndex) => (
          <CellTab
            key={tab.key}
            isCurrent={tabIndex === index}
            onClick={() => setIndex(tabIndex)}
            className={clsx(
              "items-center justify-center gap-2 px-1 py-4 md:h-30",
              isFirstWide &&
                (tabIndex === 0
                  ? "col-span-4 max-sm:border-b sm:col-span-2"
                  : "sm:border-l max-sm:not-nth-2:border-l"),
            )}
          >
            {tab.icon}
            <span className="text-xs font-semibold sm:text-sm">{tab.name}</span>
          </CellTab>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] border-t">
        {tabs.map((tab, tabIndex) => (
          <div
            key={tab.key}
            className={clsx(
              "col-start-1 row-start-1 transition-opacity duration-200",
              tabIndex === index ? null : "invisible opacity-0",
            )}
          >
            {tab.panel}
          </div>
        ))}
      </div>
    </>
  );
}
