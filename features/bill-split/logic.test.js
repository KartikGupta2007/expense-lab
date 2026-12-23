import test from "node:test";
import assert from "node:assert/strict";
import { splitBill, settleUp } from "./logic.js";

test("splits with leftover paise going to the first names", () => {
  assert.deepEqual(splitBill(100, ["A", "B", "C"]), { A: 33.34, B: 33.33, C: 33.33 });
  assert.deepEqual(splitBill(0.02, ["A", "B", "C"]), { A: 0.01, B: 0.01, C: 0 });
});

test("rejects bad input", () => {
  assert.throws(() => splitBill(0, ["A"]), Error);
  assert.throws(() => splitBill(-5, ["A"]), Error);
  assert.throws(() => splitBill(NaN, ["A"]), Error);
  assert.throws(() => splitBill(10, []), Error);
  assert.throws(() => splitBill(10, ["  "]), Error);
  assert.throws(() => splitBill(10, ["A", "A"]), Error);
});

test("settles up", () => {
  assert.deepEqual(settleUp({ A: 300, B: 0, C: 0 }), [
    { from: "B", to: "A", amount: 100 },
    { from: "C", to: "A", amount: 100 },
  ]);
  assert.deepEqual(settleUp({ A: 50, B: 50 }), []);
  assert.deepEqual(settleUp({ A: 100, B: 0, C: 0 }), [
    { from: "B", to: "A", amount: 33.33 },
    { from: "C", to: "A", amount: 33.33 },
  ]);
});
