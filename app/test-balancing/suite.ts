import { ARGOS_PRO_TEST_MINUTE_COUNT } from "@/lib/constants";

/**
 * The example every illustration of the page is computed from: the end-to-end
 * suite of SNKR.shop, 16 files of 6 tests each, in the order Playwright runs
 * them. Change a duration here and every figure follows, in the page and in
 * its markdown twin.
 */
type TestFile = {
  name: string;
  /** In seconds. */
  duration: number;
};

export const TEST_FILES: TestFile[] = [
  { name: "account", duration: 45 },
  { name: "address", duration: 40 },
  { name: "admin", duration: 75 },
  { name: "auth", duration: 60 },
  { name: "cart", duration: 80 },
  { name: "catalog", duration: 50 },
  { name: "checkout-card", duration: 210 },
  { name: "checkout-express", duration: 150 },
  { name: "checkout-guest", duration: 170 },
  { name: "coupons", duration: 55 },
  { name: "gift-card", duration: 70 },
  { name: "home", duration: 30 },
  { name: "login", duration: 40 },
  { name: "orders", duration: 85 },
  { name: "returns", duration: 60 },
  { name: "search", duration: 60 },
];

/** What a file Argos doesn't know yet counts as. */
export const MEDIAN_DURATION = getMedian(
  TEST_FILES.map((file) => file.duration),
);

/** What a run uses: the time its tests take, added up. */
export const TEST_MINUTES =
  TEST_FILES.reduce((total, file) => total + file.duration, 0) / 60;
export const TEST_MINUTES_PER_RUN = Math.round(TEST_MINUTES);
/** The balanced runs a month of Pro covers, to the nearest ten. */
export const RUNS_IN_PRO =
  Math.round(ARGOS_PRO_TEST_MINUTE_COUNT / TEST_MINUTES / 10) * 10;

export const TESTS_PER_FILE = 6;
export const TEST_COUNT = TEST_FILES.length * TESTS_PER_FILE;
export const SHARD_COUNT = 4;

/** What a machine does before its first test: install, start the server. */
export const SETUP_DURATION = 60;

export type PlacedFile = TestFile & {
  shard: number;
  /** When it starts, in seconds from the start of the run. */
  start: number;
};

type Split = {
  files: PlacedFile[];
  /** When each shard finishes, in seconds. */
  ends: number[];
  /** When the last shard does, which is when CI is done. */
  duration: number;
};

function place(shards: TestFile[][]): Split {
  const ends: number[] = [];
  const files = shards.flatMap((shardFiles, shard) => {
    let end = SETUP_DURATION;
    const placed = shardFiles.map((file) => {
      const start = end;
      end += file.duration;
      return { ...file, shard, start };
    });
    ends.push(end);
    return placed;
  });
  return { files, ends, duration: Math.max(...ends) };
}

/**
 * What `--shard` does on its own: as many tests each, in file order. A file
 * goes to the shard its first test falls in, and the first shards take the
 * tests that are left over (Playwright's `filterForShard`).
 */
function splitByCount(shardCount: number): Split {
  const size = Math.floor(TEST_COUNT / shardCount);
  const largerCount = TEST_COUNT % shardCount;
  const largerTests = largerCount * (size + 1);
  const shards = Array.from({ length: shardCount }, (): TestFile[] => []);
  TEST_FILES.forEach((file, index) => {
    const test = index * TESTS_PER_FILE;
    const shard =
      test < largerTests
        ? Math.floor(test / (size + 1))
        : largerCount + Math.floor((test - largerTests) / size);
    shards[shard]!.push(file);
  });
  return place(shards);
}

/** What Argos does: longest first, each to the shard with the least work. */
function splitByTime(shardCount: number): Split {
  const shards = Array.from({ length: shardCount }, () => ({
    files: [] as TestFile[],
    work: 0,
  }));
  const longestFirst = TEST_FILES.toSorted((a, b) => b.duration - a.duration);
  for (const file of longestFirst) {
    const idlest = shards.reduce((least, shard) =>
      shard.work < least.work ? shard : least,
    );
    idlest.files.push(file);
    idlest.work += file.duration;
  }
  return place(shards.map((shard) => shard.files));
}

/** The suite on the machines it has. */
export const SPLITS = {
  count: splitByCount(SHARD_COUNT),
  time: splitByTime(SHARD_COUNT),
};
/** What balancing saves on each run, in seconds. */
export const SAVED_DURATION = SPLITS.count.duration - SPLITS.time.duration;

/** The fewest shards, split by count, that are done as early as Argos's. */
function addShardsUntilAsFast(): Split {
  for (let count = SHARD_COUNT; count <= TEST_FILES.length; count++) {
    const split = splitByCount(count);
    if (split.duration <= SPLITS.time.duration) {
      return split;
    }
  }
  throw new Error("No number of shards is as fast as balancing them");
}

/** The speed Argos gives, bought with machines. */
export const MORE_SHARDS = addShardsUntilAsFast();

/** The ways to a faster run, from the one the suite starts with. */
export const SHARD_OPTIONS: {
  split: Split;
  note: string;
  isArgos?: boolean;
}[] = [
  { split: SPLITS.count, note: "Split by count" },
  { split: MORE_SHARDS, note: "Split by count" },
  { split: SPLITS.time, note: "Balanced", isArgos: true },
];

/** What the CI provider bills, all shards together, in seconds. */
export function getMachineTime(split: Split): number {
  return split.ends.reduce((total, end) => total + end, 0);
}

/** The share of the CI time that balancing saves, at the same speed. */
export const SAVED_MACHINE_TIME =
  1 - getMachineTime(SPLITS.time) / getMachineTime(MORE_SHARDS);

/** As the app writes it: "9m 10s". */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return [minutes && `${minutes}m`, (rest || !minutes) && `${rest}s`]
    .filter(Boolean)
    .join(" ");
}

function getMedian(values: number[]): number {
  const sorted = values.toSorted((a, b) => a - b);
  const middle = sorted.length / 2;
  return (sorted[Math.ceil(middle) - 1]! + sorted[Math.floor(middle)]!) / 2;
}
