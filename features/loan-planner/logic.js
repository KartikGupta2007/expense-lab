
export function emi(principal, annualRate, months) {

    if (principal <= 0) {
        throw new Error("Loan amount must be above 0");
    }

    if (annualRate < 0) {
        throw new Error("Interest rate cannot be negative");
    }

    if (!Number.isInteger(months) || months <= 0) {
        throw new Error("Months must be a whole number above 0");
    }

    if (annualRate === 0) {
        return Number((principal / months).toFixed(2));
    }

    let r = annualRate / 1200;
    let power = Math.pow(1 + r, months);
    let result = (principal * r * power) / (power - 1);

    return Number(result.toFixed(2));
}


export function schedule(principal, annualRate, months) {

    if (principal <= 0) {
        throw new Error("Loan amount must be above 0");
    }

    if (annualRate < 0) {
        throw new Error("Interest rate cannot be negative");
    }

    if (!Number.isInteger(months) || months <= 0) {
        throw new Error("Months must be a whole number above 0");
    }

    let monthlyEMI = emi(principal, annualRate, months);
    let r = annualRate / 1200;
    let balance = principal;
    let result = [];

    for (let month = 1; month <= months; month++) {

        let interest = Number((balance * r).toFixed(2));

        let payment = 0;
        let principalPaid = 0;

        if (month === months) {

            principalPaid = balance;
            payment = Number((principalPaid + interest).toFixed(2));
            balance = 0;

        } else {

            payment = monthlyEMI;
            principalPaid = Number((payment - interest).toFixed(2));
            balance = Number((balance - principalPaid).toFixed(2));

        }

        result.push({
            month: month,
            payment: payment,
            interest: interest,
            principal: principalPaid,
            balance: balance
        });
    }

    return result;
}
