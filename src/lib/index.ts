// Package entry for React apps that render their own thermometer. It is
// TypeScript source with no build step: installing from git runs no scripts,
// so the consumer's bundler compiles it.
export {
  fetchDonationData,
  parseDonationData,
  thermometerUrl,
  type DonationQuery,
  type DonationTotals,
} from "./donations";
export {
  calculateProgress,
  getNextGoal,
  type GoalOptions,
  type Progress,
} from "./calculate-goal";
export { formatUSD } from "./format";
export {
  useThermometer,
  type ThermometerOptions,
  type ThermometerState,
} from "./useThermometer";
