document.getElementById("addTaskBtn").addEventListener("click", addTask);

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (!taskText) {
    errorMsg.innerHTML = "Please enter a task!";
    return;
  }

  errorMsg.innerHTML = "";
  const li = document.createElement("li");
  li.className = "task pending";

  const span = document.createElement("span");
  span.textContent = taskText;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit task:", span.textContent);
    if (newText !== null) {
      span.textContent = newText;
      li.classList.add("in-process");
      li.classList.remove("completed", "pending");
    }
  };

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Mark as Completed";
  completeBtn.onclick = () => {
    li.classList.add("completed");
    li.classList.remove("pending", "in-process");
    document.getElementById("taskList").appendChild(li); // Move to bottom
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
completeBtn.textContent = "Mark as Done";
completeBtn.className = "mark-complete";
}
