let taskInput= document.getElementById("in")
let addTask= document.getElementById("click")
let taskList= document.getElementById("list")

addTask.addEventListener("click", function(){
    let task= taskInput.value;
    let li= document.createElement('li')
    li.textContent = task;

    let del= document.createElement('delete')
    del.textContent = delete




    taskList.appendChild(li)
    taskList.appendChild(del)





})