import clsx from "clsx";
import {
  ArrowLeftRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronUpIcon,
  EyeIcon,
  FunnelIcon,
  InfoIcon,
  LocateFixedIcon,
  MessageSquarePlusIcon,
  SearchIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  XIcon,
} from "lucide-react";
import type { ReactNode } from "react";

/**
 * The build page on a phone, as Argos lays it out under 768px: the review
 * screen running the review loop, and the snapshot list open as a sheet over
 * it. The second phone only shows from `sm`, where both fit side by side.
 */
export function PhoneReview() {
  return (
    <div
      className="flex cursor-default items-start justify-center gap-10 pt-2 select-none"
      role="presentation"
    >
      <Phone className="animate-slide-up-fade animate-duration-500 fill-mode-both motion-reduce:animate-fade-in">
        <ReviewScreen />
      </Phone>
      <Phone className="animate-slide-up-fade animate-delay-150 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in max-sm:hidden sm:mt-10">
        <SnapshotsSheet />
      </Phone>
    </div>
  );
}

function Phone(props: { children: ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        "aspect-9/19 w-64 shrink-0 rounded-[2.75rem] border-[0.5px] bg-app p-2 shadow-md/7",
        props.className,
      )}
    >
      <div className="relative flex size-full flex-col overflow-hidden rounded-[2.25rem] border-[0.5px] bg-app">
        {props.children}
      </div>
    </div>
  );
}

const SNAPSHOT_A = {
  name: "checkout vw-375.png",
  position: "1 of 4 to review · 375px",
  change: "2 / 3",
};

const SNAPSHOT_B = {
  name: "cart vw-375.png",
  position: "2 of 4 to review · 375px",
  change: "1 / 1",
};

function SnapshotBar(props: { name: string; position: string }) {
  return (
    <div className="flex items-center gap-1.5 bg-app px-3 pt-6 pb-2">
      <ChevronLeftIcon className="size-3.5 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-xxs font-semibold text-(--neutral-12)">
          {props.name}
        </div>
        <div className="truncate text-xxxs text-low">{props.position}</div>
      </div>
      <ChevronDownIcon className="size-3 shrink-0 text-low" />
      <InfoIcon className="size-3.5 shrink-0" />
    </div>
  );
}

/**
 * Two layers in one grid cell, crossfading between snapshot A and B in step
 * with the screenshots. Under reduced motion, A stays.
 */
function Crossfade(props: { a: ReactNode; b: ReactNode; className?: string }) {
  return (
    <div className={clsx("grid *:col-start-1 *:row-start-1", props.className)}>
      <div className="animate-phone-text-a motion-reduce:animate-none">
        {props.a}
      </div>
      <div
        aria-hidden
        className="animate-phone-text-b opacity-0 motion-reduce:animate-none"
      >
        {props.b}
      </div>
    </div>
  );
}

/**
 * The review loop: the change is on screen, the reviewer accepts it, a stamp
 * confirms it, and the next snapshot slides in. Then the same with B, which
 * brings back A where the loop starts. Under reduced motion, A stays on
 * screen with its verdict given.
 */
function ReviewScreen() {
  return (
    <>
      <Crossfade
        className="border-b-[0.5px]"
        a={<SnapshotBar {...SNAPSHOT_A} />}
        b={<SnapshotBar {...SNAPSHOT_B} />}
      />
      <div className="relative flex min-h-0 flex-1 gap-1.5 bg-ui p-2">
        {/* The strip locating the changes along each screenshot. */}
        <Crossfade
          className="w-1 shrink-0 *:h-full"
          a={
            <LocatorStrip
              ticks={["top-[34%] h-2", "top-[44%] h-3", "top-[86%] h-2"]}
            />
          }
          b={<LocatorStrip ticks={["top-[70%] h-3"]} />}
        />
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-lg border-[0.5px] bg-app">
          <div className="absolute inset-0 animate-phone-snapshot-a motion-reduce:animate-none">
            <ProductPage />
          </div>
          <div className="absolute inset-0 animate-phone-snapshot-b motion-reduce:hidden">
            <CartPage />
          </div>
          <div className="pointer-events-none absolute inset-0 animate-phone-verdict-ring rounded-lg ring-2 ring-(--success-9) ring-inset motion-reduce:animate-none" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex size-12 animate-phone-verdict-stamp items-center justify-center rounded-full bg-(--success-9) text-white shadow-md ring-8 ring-(--success-9)/20 motion-reduce:animate-none">
              <ThumbsUpIcon className="size-5" strokeWidth={2.25} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-5 flex items-center gap-1 rounded-full border-[0.5px] bg-app px-2.5 py-1 text-xxxs font-medium shadow-xs">
          Changes
          <ChevronUpIcon className="size-2.5" />
        </div>
      </div>
      <Dock />
    </>
  );
}

function LocatorStrip(props: { ticks: string[] }) {
  return (
    <div className="relative h-full w-1 rounded-full bg-app">
      {props.ticks.map((tick) => (
        <div
          key={tick}
          className={clsx("absolute w-full rounded-full bg-(--danger-9)", tick)}
        />
      ))}
    </div>
  );
}

/** The red overlay Argos draws over the pixels that changed. */
function ChangeOverlay() {
  return (
    <div className="absolute -inset-0.5 animate-phone-change-pulse rounded-md bg-(--danger-9) opacity-55 motion-reduce:animate-none" />
  );
}

function PageNav() {
  return (
    <div className="flex items-center justify-between">
      <div className="h-1.5 w-8 rounded-full bg-(--neutral-8)" />
      <div className="flex gap-1">
        <div className="size-1.5 rounded-full bg-(--neutral-6)" />
        <div className="size-1.5 rounded-full bg-(--neutral-6)" />
      </div>
    </div>
  );
}

function Lines(props: { widths: string[] }) {
  return (
    <div className="space-y-1">
      {props.widths.map((width) => (
        <div
          key={width}
          className={clsx("h-1 rounded-full bg-(--neutral-5)", width)}
        />
      ))}
    </div>
  );
}

function Cards(props: { gradients: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {props.gradients.map((gradient) => (
        <div key={gradient} className="space-y-1">
          <div
            className={clsx(
              "aspect-square rounded-md bg-linear-to-br",
              gradient,
            )}
          />
          <div className="h-1 w-3/4 rounded-full bg-(--neutral-7)" />
        </div>
      ))}
    </div>
  );
}

/** A product page captured at 375px; its button changed in this build. */
function ProductPage() {
  return (
    <div className="flex flex-col gap-2.5 p-2.5">
      <PageNav />
      <div className="aspect-4/3 rounded-md bg-linear-to-br from-(--primary-3) to-(--primary-6)" />
      <div className="flex gap-1">
        <div className="size-1.5 rounded-full bg-(--neutral-9)" />
        <div className="size-1.5 rounded-full bg-(--neutral-5)" />
        <div className="size-1.5 rounded-full bg-(--neutral-5)" />
      </div>
      <div className="space-y-1">
        <div className="h-1.5 w-3/4 rounded-full bg-(--neutral-9)" />
        <div className="h-1 w-1/2 rounded-full bg-(--neutral-6)" />
      </div>
      <div className="h-1.5 w-1/4 rounded-full bg-(--neutral-11)" />
      <div className="relative">
        <div className="flex h-5 items-center justify-center rounded-md bg-(--primary-9)">
          <div className="h-1 w-1/3 rounded-full bg-white/80" />
        </div>
        <ChangeOverlay />
      </div>
      <Lines widths={["w-full", "w-5/6", "w-2/3"]} />
      <div className="space-y-1.5 border-t-[0.5px] pt-2">
        {["w-1/3", "w-1/4", "w-2/5"].map((width) => (
          <div key={width} className="flex items-center justify-between">
            <div className={clsx("h-1 rounded-full bg-(--neutral-7)", width)} />
            <div className="h-1 w-6 rounded-full bg-(--neutral-5)" />
          </div>
        ))}
      </div>
      <Cards
        gradients={[
          "from-(--primary-2) to-(--primary-4)",
          "from-(--neutral-3) to-(--neutral-5)",
        ]}
      />
    </div>
  );
}

/** A cart page captured at 375px; its total changed in this build. */
function CartPage() {
  return (
    <div className="flex flex-col gap-2.5 p-2.5">
      <PageNav />
      <div className="h-1.5 w-1/3 rounded-full bg-(--neutral-9)" />
      {[
        "from-(--primary-3) to-(--primary-6)",
        "from-(--amber-3) to-(--amber-6)",
        "from-(--neutral-3) to-(--neutral-6)",
      ].map((gradient) => (
        <div key={gradient} className="flex items-center gap-2">
          <div
            className={clsx(
              "size-8 shrink-0 rounded-md bg-linear-to-br",
              gradient,
            )}
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="h-1 w-3/4 rounded-full bg-(--neutral-8)" />
            <div className="h-1 w-1/2 rounded-full bg-(--neutral-5)" />
          </div>
          <div className="h-1 w-5 rounded-full bg-(--neutral-9)" />
        </div>
      ))}
      <div className="space-y-1.5 border-t-[0.5px] pt-2">
        {["w-1/4", "w-1/3"].map((width) => (
          <div key={width} className="flex items-center justify-between">
            <div className={clsx("h-1 rounded-full bg-(--neutral-6)", width)} />
            <div className="h-1 w-5 rounded-full bg-(--neutral-6)" />
          </div>
        ))}
        <div className="relative flex items-center justify-between py-0.5">
          <div className="h-1.5 w-1/4 rounded-full bg-(--neutral-11)" />
          <div className="h-1.5 w-8 rounded-full bg-(--neutral-11)" />
          <ChangeOverlay />
        </div>
      </div>
      <div className="flex h-5 items-center justify-center rounded-md bg-(--primary-9)">
        <div className="h-1 w-1/3 rounded-full bg-white/80" />
      </div>
      <Lines widths={["w-full", "w-4/5"]} />
      <Cards
        gradients={[
          "from-(--neutral-3) to-(--neutral-5)",
          "from-(--primary-2) to-(--primary-4)",
        ]}
      />
    </div>
  );
}

function Dock() {
  return (
    <div className="flex items-center gap-1 border-t-[0.5px] bg-app px-2.5 pt-2 pb-5">
      <DockButton>
        <MessageSquarePlusIcon />
      </DockButton>
      <div className="flex h-7 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg border-[0.5px] text-xxs font-medium">
        <LocateFixedIcon className="size-3 shrink-0" />
        <Crossfade a={SNAPSHOT_A.change} b={SNAPSHOT_B.change} />
      </div>
      <DockButton tone="danger">
        <EyeIcon />
      </DockButton>
      <DockButton>
        <ArrowLeftRightIcon />
      </DockButton>
      <DockButton round tone="danger">
        <ThumbsDownIcon />
      </DockButton>
      {/* Pressed, then filled once the verdict is given. */}
      <div className="relative animate-phone-accept-press motion-reduce:animate-none">
        <DockButton round tone="success">
          <ThumbsUpIcon />
        </DockButton>
        <div className="absolute inset-0 animate-phone-accept-fill motion-reduce:animate-none">
          <DockButton round filled tone="success">
            <ThumbsUpIcon />
          </DockButton>
        </div>
      </div>
    </div>
  );
}

function DockButton(props: {
  children: ReactNode;
  tone?: "neutral" | "danger" | "success";
  round?: boolean;
  filled?: boolean;
}) {
  const { children, tone = "neutral", round = false, filled = false } = props;
  return (
    <div
      className={clsx(
        "flex h-7 shrink-0 items-center justify-center border-[0.5px] [&>svg]:size-3.5",
        round ? "w-8 rounded-full" : "w-7 rounded-lg",
        filled
          ? {
              neutral: "bg-app",
              danger: "border-(--danger-9) bg-(--danger-9) text-white",
              success: "border-(--success-9) bg-(--success-9) text-white",
            }[tone]
          : {
              neutral: "bg-app",
              danger: "border-(--danger-7) bg-app text-(--danger-11)",
              success: "border-(--success-7) bg-app text-(--success-11)",
            }[tone],
      )}
    >
      {children}
    </div>
  );
}

const SNAPSHOT_GROUPS: Array<{
  title: string;
  progress: string;
  rows: Array<{
    name: string;
    meta: string;
    status: "accepted" | "rejected" | "pending";
  }>;
}> = [
  {
    title: "Changed",
    progress: "2 / 3 reviewed",
    rows: [
      {
        name: "checkout vw-375.png",
        meta: "375px · Chromium",
        status: "accepted",
      },
      { name: "cart-drawer.png", meta: "375px · WebKit", status: "rejected" },
      {
        name: "checkout vw-1280.png",
        meta: "1280px · Chromium",
        status: "pending",
      },
    ],
  },
  {
    title: "Added",
    progress: "0 / 1 reviewed",
    rows: [
      {
        name: "order-confirmed.png",
        meta: "375px · Chromium",
        status: "pending",
      },
    ],
  },
];

function SnapshotsSheet() {
  return (
    <>
      <div className="border-b-[0.5px]">
        <SnapshotBar {...SNAPSHOT_A} />
      </div>
      <div className="relative min-h-0 flex-1 bg-ui">
        <div className="m-2 overflow-hidden rounded-lg border-[0.5px] bg-app">
          <ProductPage />
        </div>
        <div className="absolute inset-0 bg-(--neutral-12)/25" />
        <div className="absolute inset-x-0 top-3 bottom-0 flex flex-col rounded-t-3xl border-t-[0.5px] bg-app shadow-md/10">
          <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-(--neutral-6)" />
          <div className="flex items-center justify-between px-3 pt-2">
            <span className="text-xs font-semibold text-(--neutral-12)">
              Snapshots
            </span>
            <XIcon className="size-3.5" />
          </div>
          <div className="flex items-center gap-1.5 px-3 pt-2">
            <div className="flex h-6 flex-1 items-center gap-1.5 rounded-md bg-ui px-2 text-xxs text-low">
              <SearchIcon className="size-3" />
              Find…
            </div>
            <div className="flex size-6 items-center justify-center rounded-md border-[0.5px]">
              <FunnelIcon className="size-3" />
            </div>
          </div>
          <div className="flex gap-1 px-3 pt-2 text-xxxs font-medium">
            <span className="rounded-full border-[0.5px] border-(--amber-7) bg-(--amber-2) px-1.5 py-0.5 text-(--amber-11)">
              Changed 3
            </span>
            <span className="rounded-full border-[0.5px] px-1.5 py-0.5 text-low">
              Added 1
            </span>
            <span className="rounded-full border-[0.5px] px-1.5 py-0.5 text-low">
              Unchanged 42
            </span>
          </div>
          <div className="mt-1.5 min-h-0 flex-1 overflow-hidden mask-b-from-80%">
            {SNAPSHOT_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="flex items-center justify-between border-y-[0.5px] bg-subtle px-3 py-1 text-xxxs">
                  <span className="font-semibold text-(--neutral-12)">
                    {group.title}
                  </span>
                  <span className="text-low">{group.progress}</span>
                </div>
                {group.rows.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center gap-2 px-3 py-1.5"
                  >
                    <div className="h-7 w-5 shrink-0 overflow-hidden rounded-sm border-[0.5px] bg-app">
                      <div className="mx-0.5 mt-1 aspect-4/3 rounded-[1px] bg-(--primary-4)" />
                      <div className="mx-0.5 mt-0.5 h-0.5 rounded-full bg-(--neutral-7)" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xxs font-medium text-(--neutral-12)">
                        {row.name}
                      </div>
                      <div className="truncate text-xxxs text-low">
                        {row.meta}
                      </div>
                    </div>
                    <RowStatus status={row.status} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="border-t-[0.5px] px-3 pt-2 pb-5">
            <div className="flex justify-between text-xxxs text-low">
              <span>2 / 4 reviewed</span>
              <span>1 accepted, 1 rejected</span>
            </div>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-ui">
              <div className="h-full w-1/2 rounded-full bg-(--primary-9)" />
            </div>
            <div className="mt-2 flex h-7 items-center justify-center rounded-lg bg-(--primary-9) text-xxs font-semibold text-white">
              Submit review
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function RowStatus(props: { status: "accepted" | "rejected" | "pending" }) {
  switch (props.status) {
    case "accepted":
      return <ThumbsUpIcon className="size-3 shrink-0 text-(--success-10)" />;
    case "rejected":
      return <ThumbsDownIcon className="size-3 shrink-0 text-(--danger-10)" />;
    case "pending":
      return (
        <span className="size-2 shrink-0 rounded-full border-[1.5px] border-(--amber-9)" />
      );
  }
}
