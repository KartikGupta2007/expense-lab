// CHECK these 2 core lines against another feature's ui.js
import { getExpenses } from "../../core/storage.js";
import { regretByCategory } from "./logic.js";

const KEY = "worthit-ratings";

function loadRatings() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

// make an element with text and put it inside parent
function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.appendChild(el);
  return el;
}

export function init(root) {
  const css = add(document.head, "link", "");
  css.rel = "stylesheet";
  css.href = new URL("./style.css", import.meta.url).href;

  const box = add(root, "div", "");
  box.className = "worthit";

  function draw() {
    const expenses = getExpenses();
    const ratings = loadRatings();
    box.textContent = "";
    add(box, "h2", "Worth it?");

    if (expenses.length === 0) add(box, "p", "No expenses yet.");

    for (const e of expenses) {
      const row = add(box, "div", "");
      row.className = "row";
      add(row, "span", `${e.name} - ₹${e.amount}`);

      for (const [value, icon] of [["good", "👍"], ["regret", "👎"]]) {
        const btn = add(row, "button", icon);
        btn.type = "button";
        if (ratings[e.id] === value) btn.className = "active";
        btn.addEventListener("click", () => {
          ratings[e.id] = value;
          localStorage.setItem(KEY, JSON.stringify(ratings));
          draw();
        });
      }
    }

    add(box, "h3", "Regret spending");
    const totals = Object.entries(regretByCategory(expenses, ratings));
    if (totals.length === 0) add(box, "p", "No regrets yet.");
    for (const [category, total] of totals) {
      add(box, "p", `${category}: ₹${total}`);
    }
  }

  window.addEventListener("expensesChanged", draw);
  draw();
}
