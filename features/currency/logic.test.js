import test from "node:test";
import assert from "node:assert/strict";
import { convert, convertExpenses } from "./logic.js";

const R = { INR: 1, USD: 80, EUR: 100 };
test("to USD", () => assert.equal(convert(800, "INR", "USD", R), 10));
test("unknown", () => assert.throws(() => convert(1, "INR", "XXX", R), Error));
