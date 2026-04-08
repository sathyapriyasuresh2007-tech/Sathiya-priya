let tasks = [];

function addTask() {

let taskInput = document.getElementById("taskInput");
let taskText = taskInput.value;

if(taskText === ""){
alert("Enter a task");
return;
}

let task = {
name: taskText,
completed:false
};

tasks.push(task);

taskInput.value="";
displayTasks();
}

function displayTasks(){

let list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

let checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.checked=task.completed;

checkbox.onchange=function(){
tasks[index].completed=!tasks[index].completed;
displayTasks();
}

let span=document.createElement("span");
span.textContent=task.name;

if(task.completed){
span.classList.add("completed");
}

li.appendChild(checkbox);
li.appendChild(span);

list.appendChild(li);

});

updateProgress();
}

function updateProgress(){

let completed = tasks.filter(task=>task.completed).length;
let total = tasks.length;

let percent = total === 0 ? 0 : Math.round((completed/total)*100);

document.getElementById("progress").textContent =
percent + "% Completed";

}