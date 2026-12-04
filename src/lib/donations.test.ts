/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDonationData, thermometerUrl } from "./donations.ts";

const API = "https://finance-reporting.dxe.io/api/thermometer";

test("thermometerUrl: start date only", () => {
  assert.equal(
    thermometerUrl({ startDate: "2026-12-01" }),
    `${API}?start_date=2026-12-01`
  );
  assert.equal(
    thermometerUrl({ startDate: "2026-12-01", formId: "" }),
    `${API}?start_date=2026-12-01`
  );
});

test("thermometerUrl: with form id", () => {
  assert.equal(
    thermometerUrl({ startDate: "2026-12-01", formId: 230 }),
    `${API}?start_date=2026-12-01&form_id=230`
  );
});

test("parseDonationData: string numbers", () => {
  assert.deepEqual(parseDonationData({ amt: "34405.39", count: "150" }), {
    amount: 34405.39,
    count: 150,
  });
});

test('parseDonationData: "None" means nothing raised', () => {
  assert.deepEqual(parseDonationData({ amt: "None", count: "0" }), {
    amount: 0,
    count: 0,
  });
});

test("parseDonationData: rejects a malformed body", () => {
  assert.throws(() => parseDonationData({ error: "x" }));
  assert.throws(() => parseDonationData(null));
});
