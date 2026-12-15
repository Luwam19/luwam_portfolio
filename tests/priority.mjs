import test from "node:test";
import assert from "node:assert/strict";
import { checkPriorities } from "../src/app/priority.ts";
test("allows distinct priorities including endpoints", () =>
  assert.deepEqual(checkPriorities([1, 10, 20]), ["", "", ""]));
test("flags both duplicates", () =>
  assert.deepEqual(checkPriorities([2, 2, 3]).map(Boolean), [
    true,
    true,
    false,
  ]));
test("rejects missing, decimal and out-of-range entries", () =>
  assert.ok(checkPriorities([null, 1.5, 0, 21]).every(Boolean)));
