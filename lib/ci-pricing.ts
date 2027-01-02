import { formatCheckedAt } from "./pricing";

export type CiProvider = {
  name: string;
  /** The Linux x64 machine with 4 vCPU, as the provider calls it. */
  runner: string;
  /** What a minute of it costs, in dollars, past the included volume. */
  minutePrice: number;
  /** How the price is published, when it isn't per minute. */
  basis?: string;
  /**
   * Says it bills a job by the whole minute. The others are counted by the
   * second: rounding them up too would only make the saving larger.
   */
  roundsUp?: boolean;
  /** The page the price was read from. */
  source: string;
  /** When it was last checked (YYYY-MM-DD). */
  checkedAt: string;
};

/**
 * What CI providers charge for the same machine, as read on `source` at
 * `checkedAt`. Re-check them before changing anything here, and say where they
 * come from wherever they show.
 */
export const CI_PROVIDERS: CiProvider[] = [
  {
    name: "GitHub Actions",
    runner: "linux_4_core",
    minutePrice: 0.012,
    // "GitHub rounds the minutes and partial minutes each job uses up to the
    // nearest whole minute."
    roundsUp: true,
    source:
      "https://docs.github.com/en/billing/reference/actions-runner-pricing",
    checkedAt: "2027-01-02",
  },
  {
    name: "GitLab CI",
    runner: "saas-linux-medium-amd64",
    // The cost factor is on docs.gitlab.com/ci/pipelines/compute_minutes.
    minutePrice: 0.02,
    basis: "$10 per 1,000 compute minutes, 2 for each minute of this machine",
    source: "https://about.gitlab.com/pricing/",
    checkedAt: "2027-01-02",
  },
  {
    name: "CircleCI",
    runner: "Docker, Large",
    // The price of the credits is on circleci.com/pricing.
    minutePrice: 0.012,
    basis: "20 credits a minute, $15 per 25,000 credits",
    source: "https://circleci.com/pricing/price-list/",
    checkedAt: "2027-01-02",
  },
  {
    name: "Depot",
    runner: "depot-ubuntu-24.04-4",
    minutePrice: 0.012,
    source: "https://depot.dev/docs/github-actions/runner-types",
    checkedAt: "2027-01-02",
  },
  {
    name: "Blacksmith",
    runner: "blacksmith-4vcpu-ubuntu-2404",
    // The page shows 2 vCPU first: pick 4 in its vCPU switch.
    minutePrice: 0.008,
    source: "https://www.blacksmith.sh/pricing",
    checkedAt: "2027-01-02",
  },
];

/** What a price is for and how fresh it is, to put next to its source. */
export function describeCiPrice(provider: CiProvider): string {
  return [
    provider.runner,
    provider.basis,
    provider.roundsUp && "each job rounded up to the minute",
    `checked ${formatCheckedAt(provider.checkedAt)}`,
  ]
    .filter(Boolean)
    .join("; ");
}
