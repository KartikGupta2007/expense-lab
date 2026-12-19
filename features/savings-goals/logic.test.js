import test from "node:test";
import assert from "node:assert/strict";
import { dailyNeeded, progress } from "./logic.js";

test("per day", () => assert.equal(dailyNeeded({ target: 1000, saved: 0, deadline: "2026-01-11" }, "2026-01-01"), 100));
test("percent", () => assert.equal(progress({ target: 200, saved: 50 }), 25));
