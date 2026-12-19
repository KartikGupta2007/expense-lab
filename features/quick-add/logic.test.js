import test from "node:test";
import assert from "node:assert/strict";
import { parseQuick } from "./logic.js";

test("full line", () => assert.deepEqual(parseQuick("250 pizza yesterday", "2026-03-01"), { name: "pizza", amount: 250, date: "2026-02-28", category: "Food" }));
test("no amount", () => assert.equal(parseQuick("pizza", "2026-03-01"), null));
