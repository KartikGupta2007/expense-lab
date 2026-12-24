import { getExpenses, addExpense, updateExpense, deleteExpense } from "./storage.js";

const FEATURES = [["bill-split", "Bill splitter"], ["spending-chart", "Spending pie chart"], ["calendar", "Calendar view"], ["budget", "Budget planner"], ["recurring", "Recurring expenses"], ["savings-goals", "Savings goals"], ["csv", "CSV import and export"], ["smart-search", "Smart search"], ["monthly-report", "Monthly report"], ["quick-add", "Quick add"], ["trash", "Undo and trash"], ["badges", "Badges and streaks"], ["currency", "Currency converter"], ["settings", "Themes and settings"], ["loan-planner", "EMI loan planner"], ["duplicates", "Duplicate finder"], ["worth_feature", "Worth it?"]];
const form = document.querySelector("#form");
const list = document.querySelector("#list");

function render() {
  list.replaceChildren(...getExpenses().map(x => {
    const li = document.createElement("li");
    li.dataset.id = x.id;
    const text = document.createElement("span");
    text.textContent = `${x.date} | ${x.name} | ${x.category} | ${x.paymentMode || "Not specified"}  ₹${x.amount}`;
    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.onclick = () => {
      for (const k of ["name", "amount", "category","paymentMode", "date"]) form.elements[k].value = x[k];
      form.dataset.editing = x.id;
    };
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => deleteExpense(x.id);
    li.append(text, edit, del);
    return li;
  }));
}

form.onsubmit = event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.name = data.name.trim();
  data.amount = Number(data.amount);
  if (!data.name) return;
  if (form.dataset.editing) updateExpense(form.dataset.editing, data);
  else addExpense(data);
  delete form.dataset.editing;
  form.reset();
};
window.addEventListener("expensesChanged", render);
render();

// each feature loads on its own, so one broken feature cannot break the app
for (const [slug, title] of FEATURES) {
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  const root = document.createElement("div");
  heading.textContent = title;
  section.append(heading, root);
  document.querySelector("#features").append(section);
  import(`../features/${slug}/ui.js`).then(m => m.init(root)).catch(error => {
    console.error(slug, error);
    root.textContent = "This feature has an error. See the console.";
  });
}
