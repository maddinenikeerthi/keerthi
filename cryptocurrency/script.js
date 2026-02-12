let coins = 0;
let level = 1;
let streak = 0;
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

updateStats();
renderTasks();

/* ---------------- SAVE DATA ---------------- */
function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------------- ADD TASK ---------------- */
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dueDate = document.getElementById("dueDate");
    const priority = document.getElementById("priority");
    const category = document.getElementById("category");

    if (taskInput.value.trim() === "") return;

    const task = {
        text: taskInput.value,
        dueDate: dueDate.value,
        priority: priority.value,
        category: category.value,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";
    dueDate.value = "";
    priority.value = "";
    category.value = "";

    saveData();
    renderTasks();
}

/* ---------------- RENDER TASKS ---------------- */
function renderTasks(filter = "all") {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (filter === "pending" && task.completed) return;
        if (filter === "completed" && !task.completed) return;

        const li = document.createElement("li");

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onchange = () => completeTask(index);

        // Task Text
        const span = document.createElement("span");
        span.textContent = `${task.text} | ${task.dueDate || "No Date"} | ${task.priority} | ${task.category}`;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.onclick = () => deleteTask(index);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

/* ---------------- COMPLETE TASK ---------------- */
function completeTask(index) {
    if (!tasks[index].completed) {
        tasks[index].completed = true;

        coins += 10;
        streak += 1;

        if (coins % 50 === 0) {
            level += 1;
        }

        addHistory("⛏ Task mined +10 coins");
        updateStats();
        saveData();
        renderTasks();
    }
}

/* ---------------- DELETE TASK ---------------- */
function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        saveData();
        renderTasks();
    }
}

/* ---------------- UPDATE STATS ---------------- */
function updateStats() {
    document.getElementById("coins").textContent = coins;
    document.getElementById("level").textContent = level;
    document.getElementById("streak").textContent = streak;
}

/* ---------------- HISTORY ---------------- */
function addHistory(message) {
    const historyList = document.getElementById("historyList");
    const li = document.createElement("li");
    li.textContent = message;
    historyList.appendChild(li);
}

/* ---------------- FILTER ---------------- */
function filterTasks(type) {
    renderTasks(type);
}

/* ---------------- TOGGLE HISTORY ---------------- */
function toggleHistory() {
    const box = document.getElementById("historyBox");
    box.style.display = box.style.display === "none" ? "block" : "none";
}
