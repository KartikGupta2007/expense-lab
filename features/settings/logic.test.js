import test from "node:test";
import assert from "node:assert/strict";
import { loadSettings, greeting } from "./logic.js";

test("defaults", () => assert.deepEqual(loadSettings(null), { theme: "light", accent: "#2563eb", name: "" }));
test("greets", () => assert.equal(greeting("Asha", 9), "Good morning, Asha"));
