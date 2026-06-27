const taskInput = document.querySelector(".task-input");
const addBtn = document.querySelector("#add");

function handleAddTask(e){
    console.log(taskInput.value);
    taskInput.value = "";
}
addBtn.addEventListener("click",(e)=>{
    handleAddTask(e);
});
taskInput.addEventListener("keydown",(e)=>{
    if(e.key == "Enter"){
        handleAddTask(e);
        
    }
    
});
console.log(addBtn)
