const input = document.querySelector("#todo-input");
const add = document.querySelector("#add-btn");
const ul = document.querySelector("#todo-list");
const total = document.querySelector("#total-tasks");
const completed = document.querySelector("#completed-tasks");
let totalval = parseInt(total.innerHTML) || 0;
let completedval = parseInt(completed.innerHTML) || 0;
let datePara = document.querySelector("#current-date");

datePara.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});

add.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});


function addTodo() {
    const taskText = input.value.trim();

    if (taskText === "") return;

    const emptyState = document.querySelector(".empty-state");
    if (emptyState) {
        emptyState.style.display = "none";
    }

    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("div");
    checkbox.className = "checkbox";

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = taskText;

    const dltBtn = document.createElement("button");
    dltBtn.className = "delete-btn";
    dltBtn.textContent = "Delete";

    // Checkbox toggle
    checkbox.addEventListener("click", () => {
        li.classList.toggle("completed");

        if (li.classList.contains("completed")) {
            completedval++;
        } else {
            completedval--;
        }

        completed.textContent = completedval;
    });

    // Delete button
    dltBtn.addEventListener("click", () => {
        li.remove();
        totalval--;
        total.textContent=totalval;
        if (ul.querySelectorAll(".todo-item").length === 0) {
            if (emptyState) emptyState.style.display = "block";
        }
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(dltBtn);

    ul.appendChild(li);

    // Clear input
    input.value = "";
    input.focus();
    totalval++;
    total.textContent = totalval;
    completed.textContent = completedval;

}
