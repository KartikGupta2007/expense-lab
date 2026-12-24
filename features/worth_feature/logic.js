// ratings looks like: { "id1": "good", "id2": "regret" }
export function regretByCategory(expenses, ratings) {
  const totals = {};
  for (const e of expenses) {
    if (ratings[e.id] === "regret") {
      totals[e.category] = (totals[e.category] || 0) + Number(e.amount);
    }
  }
  return totals;
}
