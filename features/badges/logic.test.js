import test from "node:test";
import assert from "node:assert/strict";
import { currentStreak, badges } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("streak", () => assert.equal(currentStreak([e(1,1,"2026-03-01"), e(2,1,"2026-02-28")], "2026-03-01"), 2));
test("first badge", () => assert.deepEqual(badges([e(1,1,"2026-01-01")], 0, "2026-03-01"), ["first-entry"]));
