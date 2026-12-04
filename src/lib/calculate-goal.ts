const MIN_GOAL = 20000;
const INCREMENT = 10000;
const THRESHOLD = 1000;

/**
 * The automatic goal: $20k until $19k is raised, then the next multiple of
 * $10k that is more than $1k away.
 */
export const getNextGoal = (amt: number) => {
  if (!Number.isFinite(amt) || amt < MIN_GOAL - THRESHOLD) {
    return MIN_GOAL;
  }
  const steps = Math.floor((amt - (MIN_GOAL - THRESHOLD)) / INCREMENT) + 1;
  return MIN_GOAL + steps * INCREMENT;
};

export type GoalOptions = {
  /** Goal in dollars; 0 picks one automatically (see getNextGoal). */
  goal: number;
  /** Dollars subtracted from the total (e.g. gifts counted elsewhere). */
  offset: number;
};

export type Progress = {
  /** Total minus the offset, never negative. */
  raised: number;
  goal: number;
  /** 0–100, capped so a passed goal shows a full bar. */
  percent: number;
};

export const calculateProgress = (
  amount: number,
  { goal, offset }: GoalOptions
): Progress => {
  // Non-numeric input (e.g. data-offset="") counts as 0.
  const raised = Math.max(
    0,
    (Number.isFinite(amount) ? amount : 0) -
      (Number.isFinite(offset) ? offset : 0)
  );
  const target = goal > 0 ? goal : getNextGoal(raised);
  return {
    raised,
    goal: target,
    percent: Math.min(100, (raised / target) * 100),
  };
};
