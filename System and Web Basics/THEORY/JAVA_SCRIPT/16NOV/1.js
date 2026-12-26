const taskInput = document.querySelector("input");
const addButton = document.querySelector("button");
const pageBody = document.querySelector("body");

addButton.onclick = function () {
    const taskHeading = document.createElement("h2");
    taskHeading.innerText = taskInput.value;
    pageBody.append(taskHeading);

    // taskHeading.addEventListener("click", () => {
    //     taskHeading.remove();
    // });
    taskHeading.addEventListener("click", () => {
        taskHeading.style.color = "red";
    });
};