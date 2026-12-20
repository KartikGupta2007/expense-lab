import test from "node:test";
import assert from "node:assert/strict";
import { emi, schedule } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("emi", () => assert.equal(emi(100000, 12, 12), 8884.88));
test("ends at zero", () => assert.equal(schedule(100000, 12, 12).at(-1).balance, 0));
