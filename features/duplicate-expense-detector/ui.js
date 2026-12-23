import { getExpenses } from "../../core/storage.js";
import { detectDuplicates } from  "./detector.js";
import { findDuplicate } from "./detector.js";

export function init(root) {

    let button = document.createElement("button");
    button.textContent = "Check Duplicates";

    let result = document.createElement("div");

    root.append(button, result);

    const form = document.querySelector("#form");
    let allowSave = false;

    form.addEventListener("submit", event =>{
        if( allowSave){
            allowSave = false;
            return;
        }

        const data = Object.fromEntries(new FormData(form));
           data.name = data.name.trim();
           data.amount = Number(data.amount);

        const duplicate = findDuplicate(
            data,
            getExpenses(),
            form.dataset.editing
        );

        if ( duplicate ){
            event.preventDefault();
            event.stopImmediatePropagation();

            if ( confirm("Duplicate expense found! Save anyway?")){
                allowSave = true;
                form.requestSubmit();
            }

        }
    }, true);

    button.onclick = () => {

        let expenses = getExpenses();
        let duplicates = detectDuplicates(expenses);

        result.replaceChildren();

        if ( duplicates.length === 0){
            result.textContent = "No duplicates found";
            return;
        }

        result.textContent = duplicates.length + " duplicates found";

        duplicates.forEach(pair => {

            let p = document.createElement("P");

            p.textContent = 
                 pair[0].name + " - ₹" + pair[0].amount +
        " | " + pair[0].date;

        }
    );
    };
}
