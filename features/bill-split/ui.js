import { splitBill, settleUp } from "./logic.js";

const STYLES = `
.bill-split { max-width: 28rem; box-sizing: border-box; overflow-wrap: anywhere; }
.bill-split * { box-sizing: border-box; }
.bill-split input, .bill-split button { font: inherit; min-height: 2.75rem; padding: 0.4rem 0.6rem; }
.bill-split input { width: 100%; min-width: 0; }
.bill-split label { display: block; }
.bill-split .row { display: flex; gap: 0.5rem; margin: 0.5rem 0; }
.bill-split .row input[data-field="paid"] { width: 7rem; flex-shrink: 0; }
.bill-split [aria-pressed="true"] { font-weight: bold; border-width: 3px; }
.bill-split .error { color: #c62828; }
`;

// Creates an element. Text is always set with textContent.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Accepts "250" or "250.50". Returns NaN for anything else.
function parseAmount(text) {
  const value = text.trim();
  return /^\d+(\.\d{1,2})?$/.test(value) ? Number(value) : NaN;
}

const money = (amount) => `₹${amount.toFixed(2)}`;

export function init(root) {
  let mode = "split";

  const splitButton = el("button", { type: "button", textContent: "Split a bill" });
  const settleButton = el("button", { type: "button", textContent: "Settle up" });
  const totalInput = el("input", { inputMode: "decimal", autocomplete: "off" });
  const totalLabel = el("label", {}, "Total (₹)", totalInput);
  const rows = el("div");
  const addButton = el("button", { type: "button", textContent: "Add friend" });
  const submitButton = el("button", { type: "submit" });
  const error = el("p", { className: "error" });
  error.setAttribute("role", "alert");
  const results = el("ul");
  results.setAttribute("aria-live", "polite");

  const form = el("form", { noValidate: true },
    totalLabel,
    rows,
    el("div", { className: "row" }, addButton, submitButton),
  );

  function clearOutput() {
    error.textContent = "";
    results.replaceChildren();
  }

  function addRow() {
    const name = el("input", { placeholder: "Friend’s name", autocomplete: "off" });
    name.dataset.field = "name";
    name.setAttribute("aria-label", "Friend’s name");

    const paid = el("input", { placeholder: "Paid ₹", inputMode: "decimal", autocomplete: "off" });
    paid.dataset.field = "paid";
    paid.setAttribute("aria-label", "Amount paid in rupees");
    paid.hidden = mode === "split";

    const remove = el("button", { type: "button", textContent: "✕" });
    remove.setAttribute("aria-label", "Remove friend");

    const row = el("div", { className: "row" }, name, paid, remove);
    remove.addEventListener("click", () => {
      row.remove();
      clearOutput();
    });
    rows.append(row);
  }

  function setMode(next) {
    mode = next;
    const splitting = mode === "split";
    splitButton.setAttribute("aria-pressed", String(splitting));
    settleButton.setAttribute("aria-pressed", String(!splitting));
    totalLabel.hidden = !splitting;
    rows.querySelectorAll('[data-field="paid"]').forEach((input) => {
      input.hidden = splitting;
    });
    submitButton.textContent = splitting ? "Show shares" : "Show who pays";
    clearOutput();
  }

  function showLines(lines) {
    results.replaceChildren(...lines.map((line) => el("li", { textContent: line })));
  }

  function calculate() {
    const entries = [...rows.children].map((row) => ({
      name: row.querySelector('[data-field="name"]').value.trim(),
      paid: row.querySelector('[data-field="paid"]').value.trim(),
    }));
    const names = entries.map((entry) => entry.name);

    if (mode === "split") {
      const total = parseAmount(totalInput.value);
      if (Number.isNaN(total)) {
        throw new Error("Enter the total as a number, like 250 or 250.50.");
      }
      const shares = splitBill(total, names);
      showLines(names.map((name) => `${name}: ${money(shares[name])}`));
      return;
    }

    // An object would silently merge repeated names, so check before building it.
    if (new Set(names).size !== names.length) {
      throw new Error("Each name must be different.");
    }
    const paid = Object.fromEntries(entries.map((entry) => {
      const amount = entry.paid === "" ? 0 : parseAmount(entry.paid);
      if (Number.isNaN(amount)) {
        throw new Error("Paid amounts must be numbers, like 250 or 250.50.");
      }
      return [entry.name, amount];
    }));
    const transfers = settleUp(paid);
    showLines(transfers.length
      ? transfers.map((t) => `${t.from} pays ${t.to} ${money(t.amount)}`)
      : ["All square. Nobody needs to pay."]);
  }

  splitButton.addEventListener("click", () => setMode("split"));
  settleButton.addEventListener("click", () => setMode("settle"));
  addButton.addEventListener("click", () => {
    addRow();
    clearOutput();
  });
  // Old results are removed as soon as the input changes.
  form.addEventListener("input", clearOutput);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearOutput();
    try {
      calculate();
    } catch (problem) {
      error.textContent = problem.message;
    }
  });

  root.replaceChildren(
    el("section", { className: "bill-split" },
      el("style", { textContent: STYLES }),
      el("h2", { textContent: "Bill split" }),
      el("div", { className: "row" }, splitButton, settleButton),
      form,
      error,
      results,
    ),
  );
  addRow();
  addRow();
  setMode("split");
}
