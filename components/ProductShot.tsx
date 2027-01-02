import clsx from "clsx";
import { memo } from "react";

import { Viewfinder } from "./Viewfinder";

/**
 * - `baseline`: the page before the pull request.
 * - `regression`: the picture is larger, the price is gone.
 * - `fixed`: the picture is larger and the price is back.
 */
type ProductShotState = "baseline" | "regression" | "fixed";

const LAYOUTS: Record<
  ProductShotState,
  { picture: number; hasPrice: boolean }
> = {
  baseline: { picture: 124, hasPrice: true },
  regression: { picture: 164, hasPrice: false },
  fixed: { picture: 164, hasPrice: true },
};

export const PRODUCT_SHOT_SIZE = { width: 320, height: 236 };
const MARGIN = 20;
const PICTURE_TOP = 54;

/** Around the price, or where it should be. */
const PRICE_BOX = { x: 195, y: 73, width: 58, height: 25, rx: 5 };

/** What differs from the baseline in the `regression`, as rectangles. */
export const PRODUCT_SHOT_CHANGES = [
  { x: MARGIN, y: PICTURE_TOP, width: 164, height: 164, rx: 8 },
  PRICE_BOX,
];

/**
 * The screenshot in our illustrations: the product page of SNKR.shop, the demo
 * shop behind the public build the homepage links to. A pull request enlarges
 * the product picture, and the price goes missing with it.
 *
 * Memoized: the scenes the reader plays with hold many of them, and change one.
 */
export const ProductShot = memo(function ProductShot(props: {
  state: ProductShotState;
  /**
   * Paints what differs from the baseline over a faded page, as the build page
   * does. Green for changes that are fine.
   */
  mask?: boolean | "success";
  /** Rendering noise on top of the changes, from 0 (none) to 1 (a lot). */
  noise?: number;
  /** Each seed scatters the noise its own way, the same on every render. */
  noiseSeed?: number;
  /** Shows that part of the page alone: "x y width height". */
  crop?: string;
  className?: string;
}) {
  const {
    state,
    mask = false,
    noise = 0,
    noiseSeed = 1,
    crop = `0 0 ${PRODUCT_SHOT_SIZE.width} ${PRODUCT_SHOT_SIZE.height}`,
    className,
  } = props;
  const { picture, hasPrice } = LAYOUTS[state];
  // Radix scales, not the theme's: Tailwind only ships the theme variables it
  // finds in class names.
  const maskColor = mask === "success" ? "grass" : mask ? "red" : null;
  const details = MARGIN + picture + 16;
  const width = PRODUCT_SHOT_SIZE.width - MARGIN - details;
  const sizeWidth = (width - 3 * 5) / 4;
  return (
    <svg
      viewBox={crop}
      aria-hidden
      className={clsx("block font-accent", className ?? "w-full")}
    >
      <rect width="320" height="236" className="fill-(--neutral-1)" />
      <g opacity={maskColor ? 0.45 : undefined}>
        {/* Header */}
        <text
          x={MARGIN}
          y="24"
          className="fill-(--neutral-12) font-semibold"
          fontSize="11"
        >
          SNKR.shop
        </text>
        <g className="fill-(--neutral-6)">
          <rect x="176" y="18" width="26" height="4" rx="2" />
          <rect x="212" y="18" width="26" height="4" rx="2" />
          <rect x="248" y="18" width="26" height="4" rx="2" />
        </g>
        <circle cx="294" cy="20" r="6" fill="#7b63ee" />
        <rect y="37" width="320" height="1" className="fill-(--neutral-4)" />
        {/* Details */}
        <text
          x={details}
          y="66"
          className="fill-(--neutral-12) font-semibold"
          fontSize="13"
        >
          Night Runner
        </text>
        {hasPrice ? (
          <Price x={details} className="fill-(--neutral-12)" />
        ) : null}
        {[0, 1, 2, 3].map((index) => (
          <rect
            key={index}
            x={details + index * (sizeWidth + 5)}
            y="110"
            width={sizeWidth}
            height="18"
            rx="4"
            className={
              index === 1
                ? "fill-(--primary-3) stroke-(--primary-9)"
                : "fill-none stroke-(--neutral-6)"
            }
          />
        ))}
        <rect
          x={details}
          y="138"
          width={width}
          height="24"
          rx="6"
          className="fill-(--neutral-12)"
        />
        <text
          x={details + width / 2}
          y="153.5"
          textAnchor="middle"
          className="fill-(--neutral-1) font-medium"
          fontSize="10"
        >
          Add to cart
        </text>
        <g className="fill-(--neutral-5)">
          <rect x={details} y="174" width={width} height="4" rx="2" />
          <rect x={details} y="184" width={width * 0.7} height="4" rx="2" />
        </g>
      </g>
      {/* Picture */}
      <rect
        x={MARGIN}
        y={PICTURE_TOP}
        width={picture}
        height={picture}
        rx="8"
        fill={maskColor ? `var(--${maskColor}-4)` : "#e7e0ff"}
      />
      <circle
        cx={MARGIN + picture / 2}
        cy={PICTURE_TOP + picture / 2}
        r={picture * 0.36}
        fill={maskColor ? `var(--${maskColor}-5)` : "#d5caff"}
      />
      <Sneaker
        x={MARGIN + picture * 0.08}
        y={PICTURE_TOP + picture * 0.22}
        width={picture * 0.86}
        maskColor={maskColor}
      />
      {maskColor && state === "regression" ? (
        <>
          <rect {...PRICE_BOX} fill={`var(--${maskColor}-4)`} />
          <Price x={details} fill={`var(--${maskColor}-9)`} />
        </>
      ) : null}
      {noise > 0 ? <Noise amount={noise} seed={noiseSeed} /> : null}
    </svg>
  );
});

/**
 * A viewfinder locking on the price of a `ProductShot` with the picture
 * enlarged. Both share a `relative` parent of the size of the screenshot.
 */
export function PriceViewfinder(props: { className?: string }) {
  const padding = 3;
  const { width, height } = PRODUCT_SHOT_SIZE;
  return (
    <span
      className="pointer-events-none absolute"
      style={{
        left: `${((PRICE_BOX.x - padding) / width) * 100}%`,
        top: `${((PRICE_BOX.y - padding) / height) * 100}%`,
        width: `${((PRICE_BOX.width + 2 * padding) / width) * 100}%`,
        height: `${((PRICE_BOX.height + 2 * padding) / height) * 100}%`,
      }}
    >
      <Viewfinder
        className={clsx(
          "inset-0 animate-focus text-[0.5rem] motion-reduce:animate-none",
          props.className,
        )}
      />
    </span>
  );
}

function Price(props: { x: number; className?: string; fill?: string }) {
  return (
    <text
      {...props}
      y="92"
      className={clsx("font-semibold", props.className)}
      fontSize="20"
    >
      $120
    </text>
  );
}

/** A high-top of our own, no brand's. Drawn in a 200 by 120 box. */
function Sneaker(props: {
  x: number;
  y: number;
  width: number;
  maskColor: "red" | "grass" | null;
}) {
  const { x, y, width, maskColor } = props;
  const color = (natural: string, step: number) =>
    maskColor ? `var(--${maskColor}-${step})` : natural;
  return (
    <svg x={x} y={y} width={width} height={width * 0.6} viewBox="0 0 200 120">
      <path
        d="M82 32 96 12C99 8 105 9 106 14L112 46 96 60Z"
        fill={color("#c9bcff", 8)}
      />
      <path
        d="M26 94 28 30C28 22 35 18 43 20L78 27C84 28 86 32 89 38 98 55 117 65 145 70 170 74 186 80 188 94Z"
        fill={color("#6a53e2", 9)}
      />
      <path
        d="M26 94 28 30C28 22 35 18 43 20L60 23.5C56 50 58 74 70 94Z"
        fill={color("#3f31a8", 10)}
      />
      <path
        d="M152 71C173 75 186 81 188 94L140 94C140 84 144 76 152 71Z"
        fill={color("#a594ff", 8)}
      />
      <g stroke={color("#fffdf9", 4)} strokeWidth="4" strokeLinecap="round">
        <path d="M84 46 98 37" />
        <path d="M93 57 106 47" />
        <path d="M106 65 117 54" />
      </g>
      <circle cx="46" cy="48" r="9" fill={color("#fffdf9", 4)} />
      <circle cx="46" cy="48" r="4" fill={color("#3fd5e2", 10)} />
      <path
        d="M16 99C16 95 19 93 24 93L184 93C192 93 196 96 196 101 196 108 190 112 180 112L32 112C22 112 16 107 16 99Z"
        fill={color("#fffdf9", 7)}
      />
      <path
        d="M20 103 194 103"
        stroke={color("#c9bcff", 9)}
        strokeWidth="2.5"
      />
    </svg>
  );
}

/** Groups of speckles that come and go on their own. */
const NOISE_GROUPS = [0, 1, 2];

/** Speckles around the text and the picture, where rendering varies. */
function Noise(props: { amount: number; seed: number }) {
  const random = mulberry32(props.seed);
  const between = (min: number, max: number) => min + (max - min) * random();
  const count = Math.round(70 * Math.min(1, props.amount));
  const speckles = Array.from({ length: count }, (_, index) => {
    const size = between(1.4, 4);
    return (
      <rect
        key={index}
        x={between(14, 302)}
        y={between(46, 222)}
        width={size}
        height={size}
        rx="0.8"
        opacity={between(0.5, 1)}
      />
    );
  });
  return (
    <g className="fill-(--danger-9)">
      {NOISE_GROUPS.map((group) => (
        <g
          key={group}
          className="animate-noise motion-reduce:animate-none"
          style={{ animationDelay: `${group * -0.8}s` }}
        >
          {speckles.filter((_, index) => index % NOISE_GROUPS.length === group)}
        </g>
      ))}
    </g>
  );
}

/** Small deterministic random generator: the same seed, the same noise. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}
