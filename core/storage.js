const KEY = "lab.expenses";
const today = new Date().toLocaleDateString("en-CA");
const SAMPLES = [
  { id: "s1", name: "Pizza", amount: 250, category: "Food", date: today },
  { id: "s2", name: "Metro card", amount: 500, category: "Travel", date: today },
  { id: "s3", name: "Wifi bill", amount: 799, category: "Bills", date: today },
];

export function getExpenses() {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? [...SAMPLES]; } catch { return [...SAMPLES]; }
}
export function saveExpenses(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("expensesChanged"));
}
export function addExpense(expense) {
  saveExpenses([...getExpenses(), { id: crypto.randomUUID(), ...expense }]);
}
export function updateExpense(id, changes) {
  saveExpenses(getExpenses().map(x => (x.id === id ? { ...x, ...changes } : x)));
}
export function deleteExpense(id) {
  const gone = getExpenses().find(x => x.id === id);
  if (!gone) return;
  saveExpenses(getExpenses().filter(x => x.id !== id));
  window.dispatchEvent(new CustomEvent("expenseDeleted", { detail: gone }));
}
