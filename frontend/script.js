let editingExpenseId = null;
const expenseForm = document.getElementById("expenseForm");

expenseForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const expense = {
        title: document.getElementById("title").value,
        amount: parseFloat(document.getElementById("amount").value),
        category: document.getElementById("category").value,
        date: document.getElementById("date").value,
        description: document.getElementById("description").value
    };

    try {

        let response;

        if (editingExpenseId === null) {

            // Add new expense
            response = await fetch(
                "http://localhost:8080/api/expenses",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(expense)
                }
            );

        } else {

            // Update existing expense
            response = await fetch(
                `http://localhost:8080/api/expenses/${editingExpenseId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(expense)
                }
            );
        }

        if (response.ok) {

            if (editingExpenseId === null) {
                alert("Expense added successfully!");
            } else {
                alert("Expense updated successfully!");
            }

            expenseForm.reset();

            editingExpenseId = null;

            document.querySelector(
                '#expenseForm button[type="submit"]'
            ).textContent = "Add Expense";

            loadExpenses();
            loadTotalExpenses();

        } else {

            alert("Operation failed.");

        }

    } catch (error) {

        console.error("Error:", error);

        alert("Could not connect to the Spring Boot server.");

    }
});

async function loadExpenses() {

    try {

        const response = await fetch("http://localhost:8080/api/expenses");

        if (!response.ok) {
            throw new Error("Failed to fetch expenses");
        }

        const expenses = await response.json();

        const expenseContainer =
            document.getElementById("expenseContainer");

        expenseContainer.innerHTML = "";

        if (expenses.length === 0) {

            expenseContainer.innerHTML =
                "<p>No expenses found.</p>";

            return;
        }

        expenses.forEach(function (expense) {

            const expenseItem = document.createElement("div");

            expenseItem.classList.add("expense-item");

            expenseItem.innerHTML = `
                <h3>${expense.title}</h3>
                <p><strong>Amount:</strong> ₹${expense.amount}</p>
                <p><strong>Category:</strong> ${expense.category}</p>
                <p><strong>Date:</strong> ${expense.date}</p>
                <p><strong>Description:</strong> ${expense.description || "No description"}</p>

                    <button class="edit-button" onclick="editExpense(${expense.id})">
        Edit
    </button>

                <button class="delete-button" onclick="deleteExpense(${expense.id})">
        Delete
    </button>
            `;

            expenseContainer.appendChild(expenseItem);

        });

    } catch (error) {

        console.error("Error loading expenses:", error);

    }
}

loadExpenses();
loadTotalExpenses();

async function deleteExpense(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/api/expenses/${id}`,
            {
                method: "DELETE"
            }
        );

        if (response.ok) {

            alert("Expense deleted successfully!");

            loadExpenses();
            loadTotalExpenses();

        } else {

            alert("Failed to delete expense.");

        }

    } catch (error) {

        console.error("Error deleting expense:", error);

        alert("Could not connect to the Spring Boot server.");

    }
}

async function editExpense(id) {

    try {

        const response = await fetch(
            `http://localhost:8080/api/expenses/${id}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch expense");
        }

        const expense = await response.json();
        editingExpenseId = id;

        document.getElementById("title").value = expense.title;
        document.getElementById("amount").value = expense.amount;
        document.getElementById("category").value = expense.category;
        document.getElementById("date").value = expense.date;
        document.getElementById("description").value =
            expense.description || "";

            document.querySelector(
    '#expenseForm button[type="submit"]'
).textContent = "Update Expense";

        alert("Expense loaded for editing.");

    } catch (error) {

        console.error("Error:", error);

        alert("Could not load expense.");

    }
}

async function loadTotalExpenses() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/expenses/total"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch total expenses");
        }

        const total = await response.json();

        document.getElementById("totalExpenses").textContent =
            `₹${(total || 0).toFixed(2)}`;

    } catch (error) {

        console.error("Error loading total expenses:", error);

    }
}
loadTotalExpenses();

async function filterExpensesByCategory(category) {

    try {

        let url = "http://localhost:8080/api/expenses";

        if (category !== "ALL") {
            url = `http://localhost:8080/api/expenses/category/${category}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch expenses");
        }

        const expenses = await response.json();

        const expenseContainer =
            document.getElementById("expenseContainer");

        expenseContainer.innerHTML = "";

        if (expenses.length === 0) {

            expenseContainer.innerHTML =
                "<p>No expenses found for this category.</p>";

            return;
        }

        expenses.forEach(function (expense) {

            const expenseItem = document.createElement("div");

            expenseItem.classList.add("expense-item");

            expenseItem.innerHTML = `
                <h3>${expense.title}</h3>
                <p><strong>Amount:</strong> ₹${expense.amount}</p>
                <p><strong>Category:</strong> ${expense.category}</p>
                <p><strong>Date:</strong> ${expense.date}</p>
                <p><strong>Description:</strong> ${expense.description || "No description"}</p>

                <button class="edit-button" onclick="editExpense(${expense.id})">
                    Edit
                </button>

                <button class="delete-button" onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            `;

            expenseContainer.appendChild(expenseItem);

        });

    } catch (error) {

        console.error("Error filtering expenses:", error);

    }
}
document.getElementById("filterCategory").addEventListener(
    "change",
    function () {

        const selectedCategory = this.value;

        filterExpensesByCategory(selectedCategory);

    }
);

async function loadMonthlyTotal() {

    const month = document.getElementById("month").value;
    const year = document.getElementById("year").value;

    try {

        const response = await fetch(
            `http://localhost:8080/api/expenses/monthly-total?year=${year}&month=${month}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch monthly total");
        }

        const total = await response.json();

        document.getElementById("monthlyTotal").textContent =
            `₹${(total || 0).toFixed(2)}`;

    } catch (error) {

        console.error("Error loading monthly total:", error);

        document.getElementById("monthlyTotal").textContent =
            "Unable to calculate";
    }
}

document.getElementById("monthlyButton").addEventListener(
    "click",
    loadMonthlyTotal
);