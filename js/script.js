/*
Student Task Manager
Author: Gabriel James

This script handles:

- Adding tasks
- Deleting tasks
- Marking tasks as completed
- Saving tasks
- Displaying summary
*/

/* Task Array */

let tasks = []

/*
Load tasks from localStorage
*/

function loadTasks() {

    let storedTasks = localStorage.getItem("tasks")

    if (storedTasks !== null) {

        tasks = JSON.parse(storedTasks)

    }

}

/*
Save tasks to localStorage
*/

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    )

}

/*
Add a new task
*/

function addTask() {

    let input = document.getElementById(
        "taskInput"
    )

    let taskText = input.value

    /* Input Validation */

    if (taskText === "") {

        alert(
            "Please enter a task"
        )

        return

    }

    /* Create Task Object */

    let task = {

        text: taskText,

        completed: false

    }

    tasks.push(task)

    input.value = ""

    saveTasks()

    displayTasks()

}

/*
Display all tasks
*/

function displayTasks() {

    let list = document.getElementById(
        "taskList"
    )

    if (!list) {

        return

    }

    list.innerHTML = ""

    for (
        let i = 0;
        i < tasks.length;
        i++
    ) {

        let li =
            document.createElement(
                "li"
            )

        li.textContent =
            tasks[i].text

        /* Completed Style */

        if (
            tasks[i].completed
        ) {

            li.classList.add(
                "completed"
            )

        }

        /* Complete Button */

        let completeButton =
            document.createElement(
                "button"
            )

        completeButton.textContent =
            "Complete"

        completeButton.onclick =
            function () {

                toggleComplete(i)

            }

        /* Delete Button */

        let deleteButton =
            document.createElement(
                "button"
            )

        deleteButton.textContent =
            "Delete"

        deleteButton.onclick =
            function () {

                deleteTask(i)

            }

        li.appendChild(
            completeButton
        )

        li.appendChild(
            deleteButton
        )

        list.appendChild(
            li
        )

    }

}

/*
Mark task as completed
*/

function toggleComplete(index) {

    tasks[index].completed =
        !tasks[index].completed

    saveTasks()

    displayTasks()

}

/*
Delete a task
*/

function deleteTask(index) {

    tasks.splice(index, 1)

    saveTasks()

    displayTasks()

}

/*
Display summary statistics
*/

function showSummary() {

    let total =
        document.getElementById(
            "totalTasks"
        )

    let completed =
        document.getElementById(
            "completedTasks"
        )

    if (!total || !completed) {

        return

    }

    total.textContent =
        "Total Tasks: " +
        tasks.length

    let completedCount = 0

    for (
        let i = 0;
        i < tasks.length;
        i++
    ) {

        if (
            tasks[i].completed
        ) {

            completedCount++

        }

    }

    completed.textContent =
        "Completed Tasks: " +
        completedCount

}

/*
Run when page loads
*/

loadTasks()

displayTasks()

showSummary()