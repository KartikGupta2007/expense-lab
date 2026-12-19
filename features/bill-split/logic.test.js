import test from "node:test";
import assert from "node:assert/strict";
import { splitBill, settleUp } from "./logic.js";

test("splits with leftover paise", () => assert.deepEqual(splitBill(100, ["A","B","C"]), { A: 33.34, B: 33.33, C: 33.33 }));
test("settles one payer", () => assert.deepEqual(settleUp({ A: 300, B: 0, C: 0 }), [{ from: "B", to: "A", amount: 100 }, { from: "C", to: "A", amount: 100 }]));
