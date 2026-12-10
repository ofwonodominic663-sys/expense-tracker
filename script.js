const form = document.getElementById("expense-form");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const list = document.getElementById("expense-list");
const totalE1 = document.getElementById("total");
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save(){
    localStorage.setItem("expenses", JSON.stringify(expenses));
}




function render(){
    list.innerHTML ="";
    let total = 0;

    expenses.forEach(function (expense, index) {
        total += expense.amount;

        const li = document.createElement("li");
        const text = document.createElement("span");
        text.textContent = expense.name + "-" + expense.amount;

        const btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.addEventListener("click", function(){
            deleteExpense(index);
        });

        li.appendChild(text);
        li.appendChild(btn);
        list.appendChild(li);
    });
    totalE1.textContent = total;
}

function deleteExpense(index){
    expenses.splice(index, 1);
    save();
    render();
}
form.addEventListener("submit", function(event){
    event.preventDefault();

    expenses.push({
        name:nameInput.value,
        amount: Number(amountInput.value)
    });
    save();
    render();
    form.reset();
});
render();