export function detectDuplicates(expenses){

    let duplicates = [];

    for ( let i = 0 ; i < expenses.length ; i++){
        for ( let j = i + 1 ; j < expenses.length ; j++){


            let a = expenses[i];
            let b = expenses[j];

            if ( 
                a.name.toLowerCase().trim() === b.name.toLowerCase().trim()  && 
                Number(a.amount) === Number(b.amount) &&
                a.date === b.date
            ) {
                duplicates.push([a,b]);
            }
        }
    }

    return duplicates;

}

    export function findDuplicate(expense, expenses, editId){

        return expenses.find( x => 
            x.id !== editId &&
            x.name.toLowerCase().trim() === expense.name.toLowerCase().trim() &&

            Number(x.amount) === Number(expense.amount) &&
            x.date === expense.date
        );
    }



