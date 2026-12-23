// All money maths is done in paise (whole numbers) to avoid rounding errors.

function cleanNames(names) {
  if (!Array.isArray(names) || names.length === 0) {
    throw new Error("Add at least one name.");
  }
  const cleaned = names.map((name) => {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Names cannot be blank.");
    }
    return name.trim();
  });
  if (new Set(cleaned).size !== cleaned.length) {
    throw new Error("Each name must be different.");
  }
  return cleaned;
}

// Equal shares in paise. Leftover paise go to the first people, one each.
function sharesInPaise(totalPaise, count) {
  const base = Math.floor(totalPaise / count);
  const leftover = totalPaise % count;
  return Array.from({ length: count }, (_, i) => base + (i < leftover ? 1 : 0));
}

export function splitBill(total, names) {
  const totalPaise = Math.round(total * 100);
  if (!Number.isFinite(total) || totalPaise <= 0) {
    throw new Error("Total must be more than 0.");
  }
  const people = cleanNames(names);
  const shares = sharesInPaise(totalPaise, people.length);
  return Object.fromEntries(people.map((name, i) => [name, shares[i] / 100]));
}

export function settleUp(paid) {
  if (!paid || typeof paid !== "object") {
    throw new Error("Enter what each friend paid.");
  }
  const people = cleanNames(Object.keys(paid));
  const amounts = Object.values(paid).map((amount) => {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("Paid amounts must be 0 or more.");
    }
    return Math.round(amount * 100);
  });

  const totalPaise = amounts.reduce((sum, amount) => sum + amount, 0);
  const shares = sharesInPaise(totalPaise, people.length);

  // balance = paid - share: negative owes money, positive is owed money
  const balances = people.map((name, i) => ({ name, paise: amounts[i] - shares[i] }));
  const debtors = balances.filter((p) => p.paise < 0);
  const creditors = balances.filter((p) => p.paise > 0);

  const transfers = [];
  let d = 0;
  let c = 0;
  while (d < debtors.length && c < creditors.length) {
    const debtor = debtors[d];
    const creditor = creditors[c];
    const paise = Math.min(-debtor.paise, creditor.paise);
    transfers.push({ from: debtor.name, to: creditor.name, amount: paise / 100 });
    debtor.paise += paise;
    creditor.paise -= paise;
    if (debtor.paise === 0) d++;
    if (creditor.paise === 0) c++;
  }
  return transfers;
}
