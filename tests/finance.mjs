import test from "node:test";
import assert from "node:assert/strict";
import { total, parseSheet } from "../src/app/finance.ts";
const h = ["Project", "Forecast", "Actual"];
test("variance is actual less forecast", () =>
  assert.deepEqual(total(parseSheet([h, ["A", 20, 15], ["B", 0, 2]])), {
    forecast: 20,
    actual: 17,
    variance: -3,
  }));
test("duplicate imports rejected", () =>
  assert.throws(() => parseSheet([h, ["A", 1, 2], [" a ", 2, 3]])));
test("reject malformed sheets", () => {
  for (const r of [
    ["A", 1, null],
    ["B", -1, 2],
    ["=formula", 4, 5],
    ["C", 2.5, 3],
  ])
    assert.throws(() => parseSheet([h, r]));
});
test("invalid edits suspend totals", () =>
  assert.equal(total([{ name: "A", forecast: null, actual: 2 }]), null));
