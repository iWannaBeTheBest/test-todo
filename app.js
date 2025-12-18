const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

function load() {
    const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
    saved.forEach(addTaskElement);
}

function save() {
    const tasks = [];
    document.querySelectorAll(".task").forEach(el => {
        tasks.push(el.querySelector("span").textContent);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTaskElement(text) {
    const li = document.createElement("li");
    li.className = "task";

    const span = document.createElement("span");
    span.textContent = text;

    const del = document.createElement("span");
    del.className = "delete-btn";
    del.textContent = "×";

    del.onclick = () => {
        li.remove();
        save();
    };

    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
}

addBtn.onclick = () => {
    const value = input.value.trim();
    if (!value) return;
    addTaskElement(value);
    save();
    input.value = "";
};

load();
