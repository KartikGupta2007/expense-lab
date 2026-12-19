import test from "node:test";
import assert from "node:assert/strict";
import { budgetStatus } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("warning", () => assert.deepEqual(budgetStatus([e(1,800,"2026-03-02")], { Food: 1000 }, "2026-03"), [{ category: "Food", spent: 800, limit: 1000, percent: 80, status: "warning" }]));
test("over", () => assert.equal(budgetStatus([e(1,1200,"2026-03-02")], { Food: 1000 }, "2026-03")[0].status, "over"));
