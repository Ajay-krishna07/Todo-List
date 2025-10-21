const tasks = [];
let editIndex = -1;

const displayTask = () => {
  const tasksContainer = document.getElementById("tasks-container");
  const messageEl = document.getElementById("message");
  tasksContainer.innerHTML = "";

  if (tasks.length === 0) {
    messageEl.classList.remove("d-none");
    return;
  } else {
    messageEl.classList.add("d-none");
  }

  const ul = document.createElement("ul");
  ul.className = "list-group";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";

    const span = document.createElement("span");
    span.textContent = task;
    span.style.cursor = "pointer";

    span.addEventListener("click", () => {
      span.classList.toggle("text-decoration-line-through");
    });

    const btnGroup = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-warning btn-sm me-2";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger btn-sm";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(li, index);

    btnGroup.append(editBtn, deleteBtn);
    li.append(span, btnGroup);
    ul.appendChild(li);
  });

  tasksContainer.appendChild(ul);
};

const addTask = () => {
  const taskInputEl = document.getElementById("taskInput");
  const addSaveBtnEl = document.getElementById("addSaveBtn");
  const inputValue = taskInputEl.value.trim();

  if (!inputValue) {
    alert("Task should not be blank");
    return;
  }

  if (editIndex !== -1) {
    tasks[editIndex] = inputValue;
    editIndex = -1;
    addSaveBtnEl.textContent = "Add Task";
  } else {
    tasks.push(inputValue);
  }

  taskInputEl.value = "";
  displayTask();
};

const editTask = (index) => {
  const taskInputEl = document.getElementById("taskInput");
  const addSaveBtnEl = document.getElementById("addSaveBtn");

  taskInputEl.value = tasks[index];
  editIndex = index;
  addSaveBtnEl.textContent = "Save";
  taskInputEl.focus();
};

const deleteTask = (li, index) => {
  li.remove();          // remove <li> from DOM
  tasks.splice(index, 1); // remove from array
  if (tasks.length === 0) displayTask();
};

displayTask();
