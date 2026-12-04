// Package entry for React apps that render their own thermometer (e.g. the
// DxE website). It is TypeScript source with no build step: installing from
// git runs no scripts, so the consumer's bundler compiles it.
export { fetchDonationData } from "./donations";
export { getNextGoal } from "./calculate-goal";
export { formatUSD } from "./format";
