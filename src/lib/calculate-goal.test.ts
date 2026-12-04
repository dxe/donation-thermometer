/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateProgress, getNextGoal } from "./calculate-goal.ts";

test("getNextGoal: $20k below $19k", () => {
  assert.equal(getNextGoal(0), 20000);
  assert.equal(getNextGoal(18999), 20000);
});

test("getNextGoal: next $10k step more than $1k away", () => {
  assert.equal(getNextGoal(19000), 30000);
  assert.equal(getNextGoal(28999), 30000);
  assert.equal(getNextGoal(29000), 40000);
});

test("calculateProgress: offset and fixed goal", () => {
  assert.deepEqual(calculateProgress(30000, { goal: 50000, offset: 5000 }), {
    raised: 25000,
    goal: 50000,
    percent: 50,
  });
});

test("calculateProgress: automatic goal when goal is 0", () => {
  assert.equal(calculateProgress(10000, { goal: 0, offset: 0 }).goal, 20000);
  assert.equal(calculateProgress(0, { goal: 0, offset: 0 }).goal, 20000);
});

test("calculateProgress: caps at 100% and never goes negative", () => {
  assert.equal(calculateProgress(90, { goal: 50, offset: 0 }).percent, 100);
  assert.equal(calculateProgress(10, { goal: 50, offset: 100 }).raised, 0);
});

test("getNextGoal: large amounts and non-finite input terminate", () => {
  assert.equal(getNextGoal(1_000_000), 1_010_000);
  assert.equal(getNextGoal(NaN), 20000);
  assert.equal(getNextGoal(Infinity), 20000);
});

test("calculateProgress: NaN offset or amount counts as 0", () => {
  assert.deepEqual(calculateProgress(5000, { goal: 0, offset: NaN }), {
    raised: 5000,
    goal: 20000,
    percent: 25,
  });
  assert.equal(calculateProgress(NaN, { goal: 0, offset: 0 }).raised, 0);
});
