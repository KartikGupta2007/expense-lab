import { test } from "node:test";
import assert from "node:assert";
import { regretByCategory } from "./logic.js";

test("adds only regret expenses, by category", () => {
  const expenses = [
    { id: "1", category: "Food", amount: 250 },
    { id: "2", category: "Food", amount: 100 },
    { id: "3", category: "Travel", amount: 500 },
  ];
  const ratings = { 1: "regret", 2: "regret", 3: "good", 99: "regret" };
  assert.deepStrictEqual(regretByCategory(expenses, ratings), { Food: 350 });
});
