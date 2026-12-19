import test from "node:test";
import assert from "node:assert/strict";
import { toCSV, parseCSV } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("round trip", () => { const list = [e("1", 5, "2026-01-02", "Food", "tea, biscuits")]; assert.deepEqual(parseCSV(toCSV(list)), { rows: list, errors: [] }); });
test("bad row", () => assert.deepEqual(parseCSV("id,name,amount,category,date\n1,a,abc,Food,2026-01-01").errors, [2]));
