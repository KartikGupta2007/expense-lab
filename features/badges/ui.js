import { getExpenses } from "../../core/storage.js";
import { currentStreak, badges } from "./logic.js";

export function init(root) {
  root.innerHTML = `
    <p class="streak"></p>
    <label>
      Monthly budget (₹)
      <input type="number" min="0" step="0.01">
    </label>
    <ul></ul>
  `;

  const input = root.querySelector("input");
  const streakText = root.querySelector(".streak");
  const list = root.querySelector("ul");
  const budgetKey = "lab.badges.monthlyBudget";

  input.value = localStorage.getItem(budgetKey) ?? "";

  function update() {
    const expenses = getExpenses();
    const today = new Date().toLocaleDateString("en-CA");
    const budget = input.validity.valid ? Number(input.value) : 0;

    streakText.textContent = "Current streak (days): " + currentStreak(expenses, today);

    const earned = badges(expenses, budget, today);
    list.replaceChildren();

    function showBadge(id, name, hint) {
      const item = document.createElement("li");
      if (earned.includes(id)) {
        item.textContent = name + " — Earned";
      } else {
        item.textContent = name + " — Locked. " + hint;
      }
      list.append(item);
    }

    showBadge("first-entry", "First entry", "Log your first expense.");
    showBadge("week-streak", "Week streak", "Log expenses 7 days in a row.");
    showBadge("under-budget", "Under budget",
      "Set a positive budget, log an expense this month, and stay within budget.");
  }

  input.oninput = () => {
    if (input.validity.valid) {
      localStorage.setItem(budgetKey, input.value);
    }
    update();
  };

  window.addEventListener("expensesChanged", update);
  update();
}

}
