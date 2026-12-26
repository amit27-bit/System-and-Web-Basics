const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

addTaskButton.addEventListener("click", function () {
    const taskText = taskInput.value;
    const taskItem = document.createElement("li");
    taskItem.textContent = taskText;

    const deleteControl = document.createElement("delete");
    deleteControl.textContent = "delete";

    taskList.appendChild(taskItem);
    taskList.appendChild(deleteControl);
});