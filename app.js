const taskInput = document.querySelector(".task-input");
const addButton = document.querySelector("#add");

const taskContainer = document.querySelectorAll(".task-list")[0];

//Function for the task creation through the input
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
    console.log(taskInput.value);
    taskName.innerText = taskInput.value ;
    taskInput.value = "";
    
    newElement.appendChild(newContainer);
    newContainer.appendChild(taskName);
    newContainer.appendChild(taskBtn);
    taskBtn.append(completeBtn);
    taskBtn.append(editButton);
    taskBtn.append(deleteButton);

    taskContainer.appendChild(newElement);
}

// Task creation using the add button event
addButton.addEventListener("click",(e)=>{
    if(taskInput.value.trim() != "" ){
        handleAddTask(e);
    }
    
});

// Task creation using keyboard events
taskInput.addEventListener("keydown",(e)=>{
    if(e.key == "Enter" && taskInput.value.trim() != ""){
        handleAddTask(e);
    }
    
});

// Handling the buttons of the tasks

taskContainer.addEventListener("click",(e)=>{

    console.log(e.target);
    if(e.target.classList.contains("delete")){
        const targetItem = e.target.closest("li");
        targetItem.remove();
    }
    if(e.target.classList.contains("completed")){
        const targetItem = e.target.closest(".task-container");
        console.log(targetItem)
        targetItem.classList.toggle("done");
    }
})

