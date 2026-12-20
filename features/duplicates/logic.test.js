import test from "node:test";
import assert from "node:assert/strict";
import { findDuplicates, removeDuplicates } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

test("finds a pair", () => assert.equal(findDuplicates([e("1",5,"2026-01-01","Food","Tea"), e("2",5,"2026-01-02","Food"," tea ")])[0].length, 2));
test("keeps the first", () => { const l = [e("1",5,"2026-01-01"), e("2",5,"2026-01-01")]; assert.deepEqual(removeDuplicates(l, findDuplicates(l)), [l[0]]); });
