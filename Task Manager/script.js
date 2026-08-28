let tasks=[];

function addTask(){

const name=document.getElementById("taskName").value;
const priority=document.getElementById("priority").value;
const due=document.getElementById("dueDate").value;

if(name===""){
alert("Enter Task");
return;
}

tasks.push({
name,
priority,
due,
completed:false
});

document.getElementById("taskName").value="";
renderTasks();
}

function renderTasks(){

const list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

list.innerHTML+=`
<div class="task ${task.completed?'completed':''}">
<div>
<b>${task.name}</b><br>
<small>${task.priority}</small><br>
<small>${task.due}</small>
</div>

<div class="actions">
<button onclick="toggleTask(${index})">✓</button>
<button onclick="deleteTask(${index})">🗑</button>
</div>
</div>
`;

});

updateStats();
}

function toggleTask(index){
tasks[index].completed=!tasks[index].completed;
renderTasks();
}

function deleteTask(index){
tasks.splice(index,1);
renderTasks();
}

function updateStats(){

const total=tasks.length;
const completed=tasks.filter(t=>t.completed).length;
const pending=total-completed;

const progress=total===0?0:
Math.round((completed/total)*100);

document.getElementById("total").innerText=total;
document.getElementById("completed").innerText=completed;
document.getElementById("pending").innerText=pending;
document.getElementById("progressText").innerText=progress+"%";
document.getElementById("bar").style.width=progress+"%";
}
