function addtask() {
const input = document.getElementById("inputtask");
const task = input.value.trim();
if (task === "") {
alert("Please enter a task");
return;
}

const li = document.createElement("li");

const taskSpan = document.createElement("span");
taskSpan.textContent = task;
li.appendChild(taskSpan);

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.onclick = function() {
li.remove();
};
li.appendChild(deleteBtn);

const updateBtn = document.createElement("button");
updateBtn.textContent = "Update";
updateBtn.onclick = function() {
const updatedTask = prompt("Update your task:", taskSpan.textContent);
if (updatedTask !== null && updatedTask.trim() !== "") {
      taskSpan.textContent = updatedTask.trim();
        }
      };
  li.appendChild(updateBtn);

  document.getElementById("tasklist").append(li);
    input.value = "";
    }

