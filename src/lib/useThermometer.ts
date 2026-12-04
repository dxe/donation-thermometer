import { useEffect, useState } from "react";
import {
  calculateProgress,
  type GoalOptions,
  type Progress,
} from "./calculate-goal";
import { fetchDonationData, type DonationQuery } from "./donations";

export type ThermometerOptions = DonationQuery &
  GoalOptions & {
    /** Re-fetch this often while mounted (default: every minute). */
    refreshMs?: number;
  };

export type ThermometerState =
  | { status: "loading" }
  | ({ status: "ready"; count: number } & Progress)
  /** The first load failed. A failed refresh keeps the last good numbers. */
  | { status: "failed" };

/**
 * Donation totals and progress toward the goal, fetched on mount (client
 * only, so prerendered pages render the loading state) and refreshed while
 * mounted. Markup is left to the caller.
 */
export const useThermometer = ({
  startDate,
  formId,
  goal,
  offset,
  refreshMs = 60_000,
}: ThermometerOptions): ThermometerState => {
  const [totals, setTotals] = useState<
    | { status: "loading" }
    | { status: "failed" }
    | { status: "ready"; amount: number; count: number }
  >({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const data = await fetchDonationData(
          { startDate, formId },
          controller.signal
        );
        setTotals({ status: "ready", ...data });
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error(err);
        setTotals((prev) =>
          prev.status === "ready" ? prev : { status: "failed" }
        );
      }
    };
    void load();
    const timer = window.setInterval(() => void load(), refreshMs);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [startDate, formId, refreshMs]);

  if (totals.status !== "ready") return totals;
  return {
    status: "ready",
    count: totals.count,
    ...calculateProgress(totals.amount, { goal, offset }),
  };
};
