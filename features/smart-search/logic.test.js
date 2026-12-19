import test from "node:test";
import assert from "node:assert/strict";
import { search } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

const list = [e(1, 50, "2026-01-01", "Food", "Pizza"), e(2, 500, "2026-02-01", "Travel", "Cab")];
test("text ignores case", () => assert.deepEqual(search(list, { text: "piz" }), [list[0]]));
test("combined", () => assert.deepEqual(search(list, { min: 100, category: "Travel" }), [list[1]]));
