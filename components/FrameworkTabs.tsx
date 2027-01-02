"use client";

import clsx from "clsx";
import { useState } from "react";

import { CellTab } from "@/components/CellTab";

/**
 * One framework at a time. The panels share a cell, so the section keeps the
 * height of the tallest, and all of them are in the HTML.
 */
export function FrameworkTabs(props: {
  tabs: { key: string; label: React.ReactNode; panel: React.ReactNode }[];
}) {
  const { tabs } = props;
  const [index, setIndex] = useState(0);
  return (
    <>
      <div
        role="group"
        aria-label="Test framework"
        className="grid auto-cols-fr grid-flow-col divide-x"
      >
        {tabs.map((tab, tabIndex) => (
          <CellTab
            key={tab.key}
            isCurrent={tabIndex === index}
            onClick={() => setIndex(tabIndex)}
            className="items-center justify-center gap-2 px-1 py-4 md:h-30"
          >
            {tab.label}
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
