import test from "node:test";
import assert from "node:assert/strict";
import { monthGrid, dailyTotals } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("March 2026 starts on Sunday", () => assert.deepEqual(monthGrid(2026, 3)[0], [null,null,null,null,null,null,1]));
test("totals one day", () => assert.deepEqual(dailyTotals([e(1,50,"2026-03-05"), e(2,70,"2026-03-05"), e(3,9,"2026-04-05")], 2026, 3), { "2026-03-05": 120 }));
