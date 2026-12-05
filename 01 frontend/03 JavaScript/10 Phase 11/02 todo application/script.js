// 1. Select Elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");

// 2. Load tasks from Local Storage when page loads
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to save tasks to Local Storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Function to render tasks to the screen
function renderTasks() {
  todoList.innerHTML = ""; // Clear current list

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) {
      li.classList.add("completed");
    }

    // Create the left side (Checkbox + Text)
    const taskContent = document.createElement("div");
    taskContent.classList.add("task-content");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    // Toggle completion status
    checkbox.addEventListener("change", () => toggleTask(index));

    const span = document.createElement("span");
    span.innerText = task.text;

    taskContent.appendChild(checkbox);
    taskContent.appendChild(span);

    // Create the right side (Delete Button)
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "✕";
    deleteBtn.classList.add("delete-btn");
    // Delete task
    deleteBtn.addEventListener("click", () => deleteTask(index));

    // Assemble the list item
    li.appendChild(taskContent);
    li.appendChild(deleteBtn);

    // Add to the UL
    todoList.appendChild(li);
  });
}

// 3. Add Task Feature
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  // Add new task to array
  tasks.push({ text: text, completed: false });

  taskInput.value = ""; // Clear input
  saveTasks();
  renderTasks();
}

// 4. Delete Task Feature
function deleteTask(index) {
  tasks.splice(index, 1); // Remove item from array
  saveTasks();
  renderTasks();
}

// 5. Toggle Complete Feature
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// --- Event Listeners ---

// Click Button
addBtn.addEventListener("click", addTask);

// Press Enter Key inside input
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// Initial Render on Page Load
renderTasks();
