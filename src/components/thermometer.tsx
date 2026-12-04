import React from "react";
import classNames from "classnames";
import { formatUSD } from "../lib/format";
import { useThermometer, type ThermometerOptions } from "../lib/useThermometer";

export const Thermometer = (options: ThermometerOptions) => {
  const state = useThermometer(options);
  if (state.status === "failed") return null;
  const ready = state.status === "ready" ? state : null;

  return (
    <div
      className={classNames(
        "w-full bg-white rounded-lg flex flex-col py-6 px-4 shadow-md gap-4",
        { "animate-pulse": !ready }
      )}
    >
      <div className="flex justify-between gap-4">
        <div
          className={classNames(
            "flex flex-col md:flex-row gap-1 md:gap-3 md:items-center",
            { "text-gray-400": !ready }
          )}
        >
          <span className="text-2xl font-medium">
            {ready ? formatUSD(ready.raised) : "$"}
          </span>
          <span className="text-sm whitespace-nowrap">
            {ready?.count.toLocaleString() ?? "Loading"} donations
          </span>
        </div>
        <div className="self-end text-right">
          <span className="text-sm uppercase">Goal</span>{" "}
          <span className="font-medium">
            {ready ? formatUSD(ready.goal) : ""}
          </span>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
        <div
          className="bg-primary h-5 transition-all"
          style={{ width: `${ready?.percent ?? 0}%` }}
        ></div>
      </div>
    </div>
  );
};
