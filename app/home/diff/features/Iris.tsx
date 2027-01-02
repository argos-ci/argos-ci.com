import clsx from "clsx";

import { Card } from "@/components/Card";
import { ProductShot } from "@/components/ProductShot";
import { ScreenshotCard } from "@/components/ScreenshotCard";
import { Viewfinder } from "@/components/Viewfinder";

import { IrisEye } from "./IrisEye";

/** iris itself, reading the baseline and the changes at once. */
export function IrisEngine() {
  return (
    <>
      <svg
        viewBox="0 0 320 280"
        fill="none"
        strokeWidth="1.5"
        strokeDasharray="2 5"
        strokeLinecap="round"
        // Centred by its middle: it is wider than the cell on a tablet.
        className="absolute top-[6%] left-1/2 h-[88%] max-w-none -translate-x-1/2 stroke-(--primary-9) *:animate-dashes motion-reduce:*:animate-none"
      >
        <path d="M62 218C90 218 112 190 138 150" />
        <path d="M258 218C230 218 208 190 182 150" />
      </svg>
      <IrisEye className="-mt-16 size-44" />
      <Card
        shadow="high"
        className="absolute bottom-6 left-[max(0.75rem,calc(50%-9.25rem))] w-[min(7.5rem,42%)] overflow-hidden"
      >
        <ProductShot state="baseline" />
      </Card>
      <Card
        shadow="high"
        className="absolute right-[max(0.75rem,calc(50%-9.25rem))] bottom-6 w-[min(7.5rem,42%)] overflow-hidden"
      >
        <ProductShot state="regression" mask />
      </Card>
    </>
  );
}

/** The height of the banner the pull request adds, drawn and as labelled. */
const SHIFT = { drawn: "44px", label: "88 px added" };

/**
 * A banner pushes the page down. Until iris lines the two screenshots up, the
 * whole page differs; then the baseline opens a gap and the banner is the
 * only change left.
 */
export function LayoutShift() {
  return (
    <div
      className="grid w-full max-w-84 grid-cols-2 gap-3"
      style={{ "--shift": SHIFT.drawn } as React.CSSProperties}
    >
      <ScreenshotCard title="Baseline">
        <PageHeader />
        <div className="flex h-(--shift) items-center justify-center bg-[repeating-linear-gradient(135deg,var(--primary-5)_0_1px,transparent_1px_6px)]">
          <span className="animate-shift-label rounded bg-(--primary-3) px-1.5 py-0.5 text-xxxs font-medium text-(--primary-11) motion-reduce:animate-none">
            {SHIFT.label}
          </span>
        </div>
        {/* Over the gap until iris opens it. */}
        <div className="relative animate-shift-gap bg-app motion-reduce:animate-none">
          <PageBody />
        </div>
      </ScreenshotCard>
      <div className="relative">
        <ScreenshotCard title="Changes" variant="danger">
          <PageHeader />
          <div className="flex h-(--shift) flex-col items-center justify-center gap-1.5 bg-(--danger-9)/20">
            <div className="h-1.5 w-20 rounded-full bg-(--danger-9)/50" />
            <div className="h-1.5 w-12 rounded-full bg-(--danger-9)/35" />
          </div>
          <div className="relative">
            <PageBody />
            <div className="absolute inset-0 animate-shift-noise bg-(--danger-9) opacity-0 motion-reduce:animate-none" />
          </div>
        </ScreenshotCard>
        {/* On the banner: under the card's title and the page's header. */}
        <Viewfinder className="-inset-x-1.5 top-14 h-14 animate-shift-label text-xs motion-reduce:animate-none" />
      </div>
    </div>
  );
}

function PageHeader() {
  return (
    <div className="flex h-6.5 items-center justify-between border-b-[0.5px] px-2.5">
      <span className="h-1.5 w-8 rounded-full bg-(--neutral-11)" />
      <span className="size-2 rounded-full bg-(--primary-9)" />
    </div>
  );
}

/** Fixed height: the card clips what the gap pushes out, as a page would. */
function PageBody() {
  return (
    <div className="flex h-33 flex-col gap-2.5 p-2.5">
      <div className="h-12 shrink-0 rounded bg-(--primary-4)" />
      {[0, 1].map((row) => (
        <div key={row} className="flex items-center gap-2">
          <span className="size-5 shrink-0 rounded bg-(--primary-4)" />
          <span className="flex flex-1 flex-col gap-1.5">
            <span className="h-1 w-full rounded-full bg-(--neutral-6)" />
            <span className="h-1 w-2/3 rounded-full bg-(--neutral-5)" />
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * The same sentence twice, with the words Argos marks: red for the ones that
 * are gone from the baseline, green for the new ones.
 */
export function ChangedWords() {
  return (
    <div className="flex w-full max-w-76 flex-col gap-4">
      <ScreenshotCard title="Baseline">
        <Sentence tone="gone" price="$50" delay="30 days" />
      </ScreenshotCard>
      <div className="relative">
        <ScreenshotCard title="Changes" variant="danger">
          <Sentence tone="new" price="$80" delay="14 days" />
        </ScreenshotCard>
        <Viewfinder className="-inset-1.5 text-xs" />
      </div>
    </div>
  );
}

function Sentence(props: {
  tone: "gone" | "new";
  price: string;
  delay: string;
}) {
  const { tone, price, delay } = props;
  return (
    <p className="px-4 py-3.5 font-accent text-[0.9375rem] leading-relaxed font-medium">
      Free shipping over <Word tone={tone}>{price}</Word>, and{" "}
      <Word tone={tone}>{delay}</Word> to change your mind.
    </p>
  );
}

function Word(props: { tone: "gone" | "new"; children: React.ReactNode }) {
  return (
    <span
      className={clsx(
        "-mx-[0.1em] animate-word-mark rounded-[0.25em] bg-linear-to-r bg-size-[100%_100%] bg-no-repeat px-[0.15em] py-[0.1em] whitespace-nowrap motion-reduce:animate-none",
        {
          gone: "from-(--danger-5) to-(--danger-5)",
          new: "from-(--success-5) to-(--success-5)",
        }[props.tone],
      )}
    >
      {props.children}
    </span>
  );
}
