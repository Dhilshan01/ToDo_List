const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  list.innerHTML = ""; // Clear the list

  tasks.forEach((task) => {
    // Create task item
    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");
    if (task.completed) taskItem.classList.add("completed");

    // Input field
    const taskInput = document.createElement("input");
    taskInput.type = "text";
    taskInput.value = task.text;
    taskInput.setAttribute("readonly", true);

    // Toggle completed
    taskInput.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    // Actions container
    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.addEventListener("click", () => {
      if (editBtn.innerText === "Edit") {
        taskInput.removeAttribute("readonly");
        taskInput.focus();
        editBtn.innerText = "Save";
      } else {
        taskInput.setAttribute("readonly", true);
        task.text = taskInput.value;
        saveTasks();
        editBtn.innerText = "Edit";
      }
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", () => {
      // Animate deletion
      taskItem.style.transition = "all 0.3s ease";
      taskItem.style.opacity = "0";
      taskItem.style.transform = "scale(0.9)";

      // Wait for animation before removing from DOM and array
      setTimeout(() => {
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        renderTasks();
      }, 300);
    });

    // Append buttons
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Append to task item
    taskItem.appendChild(taskInput);
    taskItem.appendChild(actions);

    // Append to list
    list.appendChild(taskItem);
  });

  // Update remaining tasks
  taskCount.innerText = `${tasks.filter(t => !t.completed).length} tasks remaining`;
}

// Add new task
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const taskText = input.value.trim();
  if (taskText) {
    const newTask = {
      id: Date.now(), // Unique ID for each task
      text: taskText,
      completed: false
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    input.value = "";
  }
});

// Initial render
renderTasks();
