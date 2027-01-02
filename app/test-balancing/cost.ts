import { CI_PROVIDERS, type CiProvider } from "@/lib/ci-pricing";
import {
  ARGOS_PRO_FLAT_PRICE,
  ARGOS_PRO_TEST_MINUTE_COUNT,
  ARGOS_THOUSAND_TEST_MINUTES_PRICE,
} from "@/lib/constants";

import { MORE_SHARDS, SPLITS, TEST_MINUTES } from "./suite";

/**
 * What a month of the example suite costs at the same speed: with the machines
 * it takes when tests are split by count, or with the ones Argos balances.
 */

/** Runs a month the section prices, shared with the markdown twin. */
export const RUN_COUNTS = [1_000, 2_000, 5_000];
export const DEFAULT_RUN_COUNT = 2_000;

/** What a run is billed on a provider, all machines together, in dollars. */
function getRunPrice(provider: CiProvider, split: { ends: number[] }) {
  const minutes = split.ends.reduce((total, end) => {
    const jobMinutes = end / 60;
    return total + (provider.roundsUp ? Math.ceil(jobMinutes) : jobMinutes);
  }, 0);
  return minutes * provider.minutePrice;
}

/** The test minutes Pro bills for a month, past the included ones. */
function getTestMinutesPrice(runCount: number) {
  const extra = runCount * TEST_MINUTES - ARGOS_PRO_TEST_MINUTE_COUNT;
  return Math.round(
    (Math.max(0, extra) / 1000) * ARGOS_THOUSAND_TEST_MINUTES_PRICE,
  );
}

/** A month on a provider, in whole dollars. */
function getCiCost(provider: CiProvider, runCount: number) {
  const moreShards = Math.round(getRunPrice(provider, MORE_SHARDS) * runCount);
  const balanced = Math.round(getRunPrice(provider, SPLITS.time) * runCount);
  const testMinutes = getTestMinutesPrice(runCount);
  const saving = moreShards - balanced - testMinutes;
  return {
    provider,
    moreShards,
    balanced,
    testMinutes,
    saving,
    /** Of the machines' price, as a percentage. */
    savingPercent: Math.round((saving / moreShards) * 100),
  };
}

/** The same month on every provider. */
export function getCiCosts(runCount: number) {
  return CI_PROVIDERS.map((provider) => getCiCost(provider, runCount));
}

/** The runs a month, to the next ten, whose saving pays for the Pro plan. */
function getRunsToPayForPro(provider: CiProvider) {
  let runCount = 10;
  while (getCiCost(provider, runCount).saving < ARGOS_PRO_FLAT_PRICE) {
    runCount += 10;
  }
  return runCount;
}

const MAIN_PROVIDER = CI_PROVIDERS[0]!;

/** When Pro pays for itself, on the first provider listed. */
export const PRO_BREAK_EVEN = {
  provider: MAIN_PROVIDER.name,
  runCount: getRunsToPayForPro(MAIN_PROVIDER),
};
