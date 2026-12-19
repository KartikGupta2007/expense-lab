import test from "node:test";
import assert from "node:assert/strict";
import { monthlyReport } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("compares months", () => assert.deepEqual(monthlyReport([e(1,100,"2026-02-01"), e(2,150,"2026-03-01")], "2026-03"), { total: 150, count: 1, previousTotal: 100, changePercent: 50, topCategory: "Food" }));
test("empty", () => assert.equal(monthlyReport([], "2026-03").topCategory, null));
