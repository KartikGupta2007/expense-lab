import test from "node:test";
import assert from "node:assert/strict";
import { dueExpenses } from "./logic.js";

const rule = { id: "rent", name: "Rent", amount: 5000, category: "Bills", day: 5, start: "2026-01-01" };
test("adds missed months", () => assert.deepEqual(dueExpenses([rule], [], "2026-02-10").map(x => x.date), ["2026-01-05", "2026-02-05"]));
test("never twice", () => assert.deepEqual(dueExpenses([rule], dueExpenses([rule], [], "2026-02-10"), "2026-02-10"), []));
