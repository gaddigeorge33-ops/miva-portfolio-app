const input = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    document.getElementById("total").textContent = tasks.length;

    const completed = tasks.filter(task => task.done).length;

    document.getElementById("completed").textContent = completed;

    let percent = 0;

    if(tasks.length > 0){
        percent = (completed / tasks.length) * 100;
    }

    document.getElementById("progressBar").style.width = percent + "%";
}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        li.className="task";

        if(task.done){
            li.classList.add("completed");
        }

        li.innerHTML=`

        <div>

        <strong>${task.name}</strong>

        <span class="priority">${task.priority}</span>

        </div>

        <div class="actions">

        <button class="complete">✓</button>

        <button class="delete">🗑</button>

        </div>

        `;

        li.querySelector(".complete").onclick=()=>{

            task.done=!task.done;

            saveTasks();

            renderTasks();

        };

        li.querySelector(".delete").onclick=()=>{

            tasks.splice(index,1);

            saveTasks();

            renderTasks();

        };

        taskList.appendChild(li);

    });

    updateStats();

}

addBtn.onclick=()=>{

    if(input.value.trim()==""){

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        name:input.value,
        priority:priority.value,
        done:false

    });

    input.value="";

    saveTasks();

    renderTasks();

};

renderTasks();