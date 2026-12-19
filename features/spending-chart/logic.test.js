import test from "node:test";
import assert from "node:assert/strict";
import { categoryShares, sliceAngles } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("sorted shares", () => assert.deepEqual(categoryShares([e(1,25,"2026-01-01","Travel"), e(2,75,"2026-01-01","Food")]), [{ category: "Food", total: 75, percent: 75 }, { category: "Travel", total: 25, percent: 25 }]));
test("full circle", () => assert.equal(sliceAngles([{ category: "Food", total: 5, percent: 100 }])[0].end, 2 * Math.PI));
