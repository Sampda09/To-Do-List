document.addEventListener('DOMContentLoaded', function () {

    let inputText = document.getElementById('inputText');
    let btn = document.getElementById('btn');
    let taskcontain = document.getElementById('taskcontain');
    let allTasks = [];

    // Load saved tasks
    let storeTasks = localStorage.getItem("task");
    if (storeTasks) {
        allTasks = JSON.parse(storeTasks);
    }
    render();

    function licreate(taskObj, index) {

        let li = document.createElement("li");
        li.textContent = taskObj.task;
        taskcontain.appendChild(li);

        let del = document.createElement("button");
        del.textContent =" Delete";
        li.appendChild(del);
        del.classList.add("buttonDesign");
        
        let editbtn = document.createElement("button");
        editbtn.textContent = " Edit";
        li.appendChild(editbtn);
        editbtn.classList.add("buttonDesign");

         editbtn.addEventListener('click', function(){
            console.log("Event Triggered! ");

            let editedValue = prompt("Want to Edit", taskObj.task);

            if (editedValue.trim() === ""){
                alert("Write Something >_<");
                return;
            }
            taskObj.task = editedValue;
            allTasks[index].task =  editedValue.trim();
            localStorage.setItem("task",JSON.stringify(allTasks));
            console.log(allTasks);
            render();
            
        });

        // Delete task
        del.addEventListener('click', function () {
            allTasks.splice(index, 1);
            localStorage.setItem("task", JSON.stringify(allTasks));
            render();
            

        });

    }

    function render() {
        taskcontain.innerHTML = "";   // clear old list
        allTasks.forEach(function (taskObj, index) {
            licreate(taskObj, index);
        });
    }

    btn.addEventListener('click', function () {

        let task = inputText.value;

        if (task.trim() === "") {
            alert("Error! >_<  Write Something Honey...");
            return;
        }

        let objectTask = {
            task: task,
            isComplete: false
        };

        allTasks.push(objectTask);
        localStorage.setItem("task", JSON.stringify(allTasks));

        inputText.value = "";
        render();
    });

});