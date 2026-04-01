let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value;
  if(task === "") return;

  tasks.push(task);
  input.value = "";
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.onclick = () => toggleComplete(index, li);
    list.appendChild(li);
  });
}

function toggleComplete(index, li) {
  li.classList.toggle("completed");
}