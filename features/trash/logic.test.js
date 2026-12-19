import test from "node:test";
import assert from "node:assert/strict";
import { moveToTrash, restore, purge } from "./logic.js";
const e = (id, amount, date, category = "Food", name = "x") => ({ id, name, amount, category, date });

const a = e("1", 5, "2026-01-01");
test("trash and restore", () => { const t = moveToTrash([a], [], "1", "2026-01-02"); assert.deepEqual(t.expenses, []); assert.equal(t.trash[0].deletedOn, "2026-01-02"); assert.deepEqual(restore(t.expenses, t.trash, "1"), { expenses: [a], trash: [] }); });
test("purge old", () => assert.deepEqual(purge([{ ...a, deletedOn: "2026-01-01" }], "2026-03-01"), []));
