
import { emi, schedule } from "./logic.js";
import { getExpenses, addExpense } from "../../core/storage.js";


export function init(root) {

    root.innerHTML = `
        <div>

            <h3>Loan 1</h3>

            <input id="p1" type="number" placeholder="Loan Amount">
            <input id="r1" type="number" placeholder="Yearly Interest Rate">
            <input id="m1" type="number" placeholder="Number of Months">

            <h3>Loan 2 (Optional)</h3>

            <input id="p2" type="number" placeholder="Loan Amount">
            <input id="r2" type="number" placeholder="Yearly Interest Rate">
            <input id="m2" type="number" placeholder="Number of Months">

            <br><br>

            <button id="calculate">Calculate EMI</button>

            <div id="results"></div>

            <div id="schedule"></div>

            <div id="comparison"></div>

        </div>
    `;

    const results = root.querySelector("#results");
    const scheduleDiv = root.querySelector("#schedule");
    const comparison = root.querySelector("#comparison");

    let currentEMI = null;

    function calculateLoan(p, r, m) {

        return {
            emi: emi(p, r, m),
            schedule: schedule(p, r, m),
            totalInterest: Number(
                schedule(p, r, m)
                    .reduce((sum, x) => sum + x.interest, 0)
                    .toFixed(2)
            )
        };
    }

    function renderTable(data) {

        let html = `
            <h3>Monthly Repayment Schedule</h3>

            <div style="overflow-x:auto; max-width:100%">

            <table border="1" cellpadding="6" style="white-space:nowrap; width:100%">
                <tr>
                    <th>Month</th>
                    <th>Payment</th>
                    <th>Interest</th>
                    <th>Principal</th>
                    <th>Balance</th>
                </tr>
        `;

        data.forEach(x => {

            html += `
                <tr>
                    <td>${x.month}</td>
                    <td>${x.payment.toFixed(2)}</td>
                    <td>${x.interest.toFixed(2)}</td>
                    <td>${x.principal.toFixed(2)}</td>
                    <td>${x.balance.toFixed(2)}</td>
                </tr>
            `;

        });

        html += `
            </table>
            </div>
        `;

        return html;
    }

    function refreshExpenses() {
        getExpenses();
    }

    root.querySelector("#calculate").addEventListener("click", () => {

        try {

            const p1 = Number(root.querySelector("#p1").value);

            const rate1 = root.querySelector("#r1").value;

            if (rate1.trim() === "") {
                throw new Error("Please enter the interest rate for Loan 1");
            }

            const r1 = Number(rate1);
            const m1 = Number(root.querySelector("#m1").value);

            const loan1 = calculateLoan(p1, r1, m1);

            currentEMI = loan1.emi;

            results.innerHTML = `
                <h3>Loan 1 Results</h3>

                <p>Monthly EMI: ₹${loan1.emi.toFixed(2)}</p>

                <p>Total Interest: ₹${loan1.totalInterest.toFixed(2)}</p>

                <p>Total Payment: ₹${(p1 + loan1.totalInterest).toFixed(2)}</p>

                <button id="addEMI">Add This Month's EMI to Bills</button>
            `;

            scheduleDiv.innerHTML = renderTable(loan1.schedule);

            const p2 = root.querySelector("#p2").value;
            const rate2 = root.querySelector("#r2").value;
            const m2 = root.querySelector("#m2").value;

            if (p2 !== "" || rate2 !== "" || m2 !== "") {

                if (rate2.trim() === "") {
                    throw new Error("Please enter the interest rate for Loan 2");
                }

                const loan2 = calculateLoan(
                    Number(p2),
                    Number(rate2),
                    Number(m2)
                );

                comparison.innerHTML = `
                    <h3>Loan Comparison</h3>

                    <table border="1" cellpadding="8">
                        <tr>
                            <th>Details</th>
                            <th>Loan 1</th>
                            <th>Loan 2</th>
                        </tr>

                        <tr>
                            <td>Monthly EMI</td>
                            <td>₹${loan1.emi.toFixed(2)}</td>
                            <td>₹${loan2.emi.toFixed(2)}</td>
                        </tr>

                        <tr>
                            <td>Total Interest</td>
                            <td>₹${loan1.totalInterest.toFixed(2)}</td>
                            <td>₹${loan2.totalInterest.toFixed(2)}</td>
                        </tr>

                        <tr>
                            <td>Total Payment</td>
                            <td>₹${(p1 + loan1.totalInterest).toFixed(2)}</td>
                            <td>₹${(Number(p2) + loan2.totalInterest).toFixed(2)}</td>
                        </tr>
                    </table>
                `;

            } else {

                comparison.innerHTML = "";

            }

            root.querySelector("#addEMI").addEventListener("click", () => {

                addExpense({
                    name: "Loan EMI",
                    amount: currentEMI,
                    category: "Bills",
                    date: new Date().toLocaleDateString("en-CA")
                });

                alert("EMI added to Bills successfully!");

            });

        } catch (error) {

            results.innerHTML = `<p style="color:red">${error.message}</p>`;

            scheduleDiv.innerHTML = "";
            comparison.innerHTML = "";

        }

    });

    window.addEventListener("expensesChanged", refreshExpenses);

    refreshExpenses();
}
