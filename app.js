const taskInput = document.querySelector(".task-input");
const addButton = document.querySelector("#add");

const taskContainer = document.querySelectorAll(".task-list")[0];

function handleAddTask(e){
    

    // New task creation
    const newElement = document.createElement("li");
    const newContainer = document.createElement("div");
    newContainer.classList.add('task-container');
    const taskName = document.createElement("span");
    taskName.classList.add('task-name');
    const taskBtn = document.createElement("div");
    taskBtn.classList.add('task-btn');
    const completeBtn = document.createElement("button");
    completeBtn.classList.add('completed');
    completeBtn.innerText = "Completed";
    const editButton = document.createElement("button");
    editButton.classList.add('edit');
    editButton.innerText = "Edit";
    const deleteButton = document.createElement("button");
    deleteButton.classList.add('delete');
    deleteButton.innerText = "Delete";
    

    taskContainer.appendChild(newElement);
    newElement.appendChild(newContainer);
    newContainer.appendChild(taskName);
    newContainer.appendChild(taskBtn);
    taskBtn.append(completeBtn);
    taskBtn.append(editButton);
    taskBtn.append(deleteButton)


    console.log(taskInput.value);
    taskName.innerText = taskInput.value ;
    taskInput.value = "";

}
addButton.addEventListener("click",(e)=>{
    if(taskInput.value.trim() != "" ){
        handleAddTask(e);
    }
    
});
taskInput.addEventListener("keydown",(e)=>{
    if(e.key == "Enter" && taskInput.value.trim() != ""){
        handleAddTask(e);
    }
    
});
console.log(addButton)
