
/* =====================================
   TASKMATE - STUDENT TASK MANAGER
   JavaScript Functionality
===================================== */

// 1. GET HTML ELEMENTS

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");


// 2. LOAD SAVED TASKS

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("taskmateTasks")) || [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }
} catch (error) {
    tasks = [];
}


// 3. SAVE TASKS TO LOCAL STORAGE

function saveTasks() {
    localStorage.setItem("taskmateTasks", JSON.stringify(tasks));
}


// 4. ADD NEW TASK

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();
    const dueDate = taskDate.value;

    if (taskName === "" || dueDate === "") {
        alert("Please enter a task and due date!");
        return;
    }

    const newTask = {
        id: Date.now() + Math.random(),
        name: taskName,
        date: dueDate,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskForm.reset();

    renderTasks();

    alert("Task added successfully!");

});


// 5. DISPLAY TASKS

function renderTasks() {

    taskList.innerHTML = "";

    const filterValue = taskFilter.value;

    let filteredTasks = tasks;

    if (filterValue === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (filterValue === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No tasks found. Add a new task to get started!";

        taskList.appendChild(emptyMessage);

    }

    filteredTasks.forEach(function(task) {

        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // TASK INFORMATION

        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const taskTitle = document.createElement("h3");
        taskTitle.textContent = task.name;

        const taskDueDate = document.createElement("p");

        const formattedDate = new Date(
            task.date + "T00:00:00"
        ).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });

        taskDueDate.textContent = "Due: " + formattedDate;

        const taskStatus = document.createElement("p");

        taskStatus.textContent = task.completed
            ? "Status: Completed"
            : "Status: Pending";

        taskInfo.appendChild(taskTitle);
        taskInfo.appendChild(taskDueDate);
        taskInfo.appendChild(taskStatus);


        // TASK BUTTONS

        const taskActions = document.createElement("div");
        taskActions.className = "task-actions";

        const completeButton = document.createElement("button");

        completeButton.className = "complete-btn";

        completeButton.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeButton.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();
            renderTasks();

        });


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (confirmDelete) {

                tasks = tasks.filter(function(item) {
                    return item.id !== task.id;
                });

                saveTasks();
                renderTasks();

            }

        });


        taskActions.appendChild(completeButton);
        taskActions.appendChild(deleteButton);

        taskItem.appendChild(taskInfo);
        taskItem.appendChild(taskActions);

        taskList.appendChild(taskItem);

    });


    // 6. UPDATE DASHBOARD STATISTICS

    const completedCount = tasks.filter(
        task => task.completed
    ).length;

    const pendingCount = tasks.length - completedCount;

    totalTasks.textContent = tasks.length;
    pendingTasks.textContent = pendingCount;
    completedTasks.textContent = completedCount;

}


// 7. FILTER TASKS

taskFilter.addEventListener("change", function() {

    renderTasks();

});


// 8. INITIALIZE APPLICATION

renderTasks();

console.log("TaskMate application is ready!");
