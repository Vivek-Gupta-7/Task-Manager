"use strict";


/* =====================================
   TASKFLOW - TASK MANAGER
===================================== */


/* =====================================
   1. GET HTML ELEMENTS
===================================== */

const STORAGE_KEY = "taskFlowTasks";

const $ = id => document.getElementById(id);


const elements = {

    addTaskBtn: $("addTaskBtn"),

    emptyAddBtn: $("emptyAddBtn"),

    modal: $("taskModal"),

    closeModal: $("closeModal"),

    cancelModal: $("cancelModal"),

    form: $("taskForm"),

    search: $("searchInput"),

    title: $("taskTitle"),

    description: $("taskDescription"),

    type: $("taskType"),

    priority: $("taskPriority"),

    status: $("taskStatus"),

    date: $("taskDate"),

    id: $("taskId"),

    modalTitle: $("modalTitle"),

    pageTitle: $("pageTitle"),

    pageDescription: $("pageDescription"),

    board: $("boardView"),

    empty: $("emptyState"),

    priorityFilter: $("priorityFilter"),

    toast: $("toast")

};


const statuses = [
    "todo",
    "progress",
    "review",
    "done"
];


const statusNames = {

    todo: "To Do",

    progress: "In Progress",

    review: "Review",

    done: "Done"

};


let currentView = "dashboard";

let toastTimer = null;

let tasks = loadTasks();


/* =====================================
   2. GENERATE UNIQUE ID
===================================== */

function createId() {

    return Date.now() + Math.floor(Math.random() * 10000);

}


/* =====================================
   3. LOAD TASKS FROM LOCAL STORAGE
===================================== */

function loadTasks() {

    try {

        const stored = localStorage.getItem(STORAGE_KEY);

        if (!stored) {
            return [];
        }

        const parsed = JSON.parse(stored);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.map(task => ({

            ...task,

            type: task.type === "personal"
                ? "personal"
                : "professional",

            status: statuses.includes(task.status)
                ? task.status
                : "todo",

            priority: ["low", "medium", "high"].includes(task.priority)
                ? task.priority
                : "medium"

        }));

    } catch (error) {

        console.error("Could not load tasks:", error);

        return [];

    }

}


/* =====================================
   4. SAVE TASKS
===================================== */

function saveTasks() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.error("Could not save tasks:", error);

        showToast("Unable to save tasks in this browser.");

    }

}


/* =====================================
   5. SHOW NOTIFICATION
===================================== */

function showToast(message) {

    elements.toast.textContent = message;

    elements.toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        elements.toast.classList.remove("show");

    }, 2300);

}


/* =====================================
   6. FILTER TASKS
===================================== */

function getFilteredTasks() {

    const query = elements.search.value
        .trim()
        .toLowerCase();

    const priority = elements.priorityFilter.value;


    return tasks.filter(task => {

        const matchesView =

            currentView === "dashboard" ||

            (
                currentView === "professional" &&
                task.type === "professional"
            ) ||

            (
                currentView === "personal" &&
                task.type === "personal"
            );


        const matchesQuery =

            !query ||

            `${task.title} ${task.description}`
                .toLowerCase()
                .includes(query);


        const matchesPriority =

            priority === "all" ||
            task.priority === priority;


        return matchesView && matchesQuery && matchesPriority;

    });

}


/* =====================================
   7. FORMAT DATE
===================================== */

function formatDate(dateValue) {

    if (!dateValue) {
        return "No due date";
    }

    const date = new Date(`${dateValue}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return "No due date";
    }

    return date.toLocaleDateString(undefined, {

        month: "short",

        day: "numeric",

        year: "numeric"

    });

}


/* =====================================
   8. CREATE TASK CARD
===================================== */

function createTaskCard(task) {

    const card = document.createElement("article");

    card.className = "task-card";


    // Priority

    const priority = document.createElement("span");

    priority.className = `priority ${task.priority}`;

    priority.textContent = `${task.priority} priority`;


    // Title

    const title = document.createElement("h4");

    title.textContent = task.title;


    // Description

    const description = document.createElement("p");

    description.textContent = task.description || "";


    // Task type

    const typeLabel = document.createElement("span");

    typeLabel.className = "task-type-label";

    typeLabel.textContent = task.type === "personal"
        ? "My Personal Task"
        : "Professional Task";


    card.append(
        priority,
        title,
        description,
        typeLabel
    );


    // Due date

    if (task.date) {

        const date = document.createElement("div");

        date.className = "task-date";

        date.textContent = `Due: ${formatDate(task.date)}`;

        card.appendChild(date);

    }


    // Action buttons

    const actions = document.createElement("div");

    actions.className = "card-actions";


    // EDIT BUTTON

    const editButton = document.createElement("button");

    editButton.type = "button";

    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {

        openEditModal(task.id);

    });


    // DELETE BUTTON

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {

        deleteTask(task.id);

    });


    // MOVE BUTTON

    const nextStatus = {

        todo: "progress",

        progress: "review",

        review: "done",

        done: "todo"

    };


    const moveButton = document.createElement("button");

    moveButton.type = "button";

    moveButton.textContent = task.status === "done"
        ? "Restart"
        : "Move →";

    moveButton.addEventListener("click", () => {

        moveTask(
            task.id,
            nextStatus[task.status]
        );

    });


    actions.append(
        editButton,
        deleteButton,
        moveButton
    );

    card.appendChild(actions);


    return card;

}


/* =====================================
   9. RENDER TASKS
===================================== */

function renderTasks() {

    const visibleTasks = getFilteredTasks();


    // Clear all columns

    statuses.forEach(status => {

        $(status).innerHTML = "";

    });


    // Display tasks

    visibleTasks.forEach(task => {

        const column = $(task.status);

        if (column) {

            column.appendChild(
                createTaskCard(task)
            );

        }

    });


    // Calculate counts

    const counts = {

        todo: visibleTasks.filter(
            task => task.status === "todo"
        ).length,

        progress: visibleTasks.filter(
            task => task.status === "progress"
        ).length,

        review: visibleTasks.filter(
            task => task.status === "review"
        ).length,

        done: visibleTasks.filter(
            task => task.status === "done"
        ).length

    };


    // Update column counts

    $("todoCount").textContent = counts.todo;

    $("progressColumnCount").textContent = counts.progress;

    $("reviewCount").textContent = counts.review;

    $("doneCount").textContent = counts.done;


    // Update statistics

    $("totalCount").textContent = visibleTasks.length;

    $("progressCount").textContent = counts.progress;

    $("completedCount").textContent = counts.done;


    // Empty state

    elements.empty.classList.toggle(
        "hidden",
        visibleTasks.length !== 0
    );

    elements.board.classList.toggle(
        "hidden",
        visibleTasks.length === 0
    );


    if (visibleTasks.length === 0) {

        elements.empty.querySelector("h3").textContent =

            tasks.length === 0
                ? "Your task board is empty"
                : "No tasks found";


        elements.empty.querySelector("p").textContent =

            tasks.length === 0
                ? "Add your first task to get started."
                : "Try another search or priority filter.";

    }

}


/* =====================================
   10. UPDATE PAGE
===================================== */

function updatePage() {

    const pageDetails = {

        dashboard: {

            title: "Dashboard",

            description:
                "All your professional and personal tasks in one place.",

            boardTitle: "All tasks",

            subtitle:
                "Your tasks, organised by progress."

        },


        professional: {

            title: "Professional Task",

            description:
                "Keep track of your work, studies and professional goals.",

            boardTitle: "Professional tasks",

            subtitle:
                "Your professional tasks, organised by progress."

        },


        personal: {

            title: "My Personal Task",

            description:
                "Organise your personal plans and everyday activities.",

            boardTitle: "Personal tasks",

            subtitle:
                "Your personal tasks, organised by progress."

        }

    };


    const details = pageDetails[currentView];


    elements.pageTitle.textContent = details.title;

    elements.pageDescription.textContent = details.description;

    $("boardTitle").textContent = details.boardTitle;

    $("boardSubtitle").textContent = details.subtitle;


    // Update active sidebar button

    document.querySelectorAll(".nav-link").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.view === currentView
        );

    });


    renderTasks();

}


/* =====================================
   11. OPEN ADD TASK MODAL
===================================== */

function openAddModal() {

    elements.form.reset();

    elements.id.value = "";

    elements.modalTitle.textContent = "Create New Task";


    // Automatically select task type

    if (currentView === "personal") {

        elements.type.value = "personal";

    } else {

        elements.type.value = "professional";

    }


    elements.priority.value = "medium";

    elements.status.value = "todo";


    elements.modal.classList.remove("hidden");

    elements.title.focus();

}


/* =====================================
   12. EDIT TASK
===================================== */

function openEditModal(id) {

    const task = tasks.find(
        item => item.id === id
    );

    if (!task) {
        return;
    }


    elements.id.value = task.id;

    elements.title.value = task.title;

    elements.description.value = task.description || "";

    elements.type.value = task.type;

    elements.priority.value = task.priority;

    elements.status.value = task.status;

    elements.date.value = task.date || "";


    elements.modalTitle.textContent = "Edit Task";


    elements.modal.classList.remove("hidden");

    elements.title.focus();

}


/* =====================================
   13. CLOSE MODAL
===================================== */

function closeTaskModal() {

    elements.modal.classList.add("hidden");

    elements.form.reset();

}


/* =====================================
   14. SAVE OR UPDATE TASK
===================================== */

function saveTask(event) {

    event.preventDefault();


    const title = elements.title.value.trim();


    if (!title) {

        elements.title.focus();

        showToast("Please enter a task title.");

        return;

    }


    const taskData = {

        title: title,

        description: elements.description.value.trim(),

        type: elements.type.value,

        priority: elements.priority.value,

        status: elements.status.value,

        date: elements.date.value

    };


    const id = elements.id.value;


    // UPDATE EXISTING TASK

    if (id) {

        const existingTask = tasks.find(
            task => String(task.id) === id
        );

        if (!existingTask) {
            return;
        }

        Object.assign(existingTask, taskData);

        showToast("Task updated successfully.");

    }


    // CREATE NEW TASK

    else {

        tasks.push({

            id: createId(),

            ...taskData,

            createdAt: new Date().toISOString()

        });

        showToast("Task created successfully.");

    }


    saveTasks();

    closeTaskModal();

    renderTasks();

}


/* =====================================
   15. DELETE TASK
===================================== */

function deleteTask(id) {

    const task = tasks.find(
        item => item.id === id
    );

    if (!task) {
        return;
    }


    const confirmed = confirm(
        `Delete "${task.title}"?`
    );


    if (!confirmed) {
        return;
    }


    tasks = tasks.filter(
        item => item.id !== id
    );


    saveTasks();

    renderTasks();

    showToast("Task deleted.");

}


/* =====================================
   16. MOVE TASK
===================================== */

function moveTask(id, newStatus) {

    const task = tasks.find(
        item => item.id === id
    );

    if (!task) {
        return;
    }


    task.status = newStatus;


    saveTasks();

    renderTasks();


    showToast(
        `Task moved to ${statusNames[newStatus]}.`
    );

}


/* =====================================
   17. SIDEBAR NAVIGATION
===================================== */

document.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", () => {

        currentView = button.dataset.view;

        elements.search.value = "";

        elements.priorityFilter.value = "all";

        updatePage();

    });

});


/* =====================================
   18. ADD TASK BUTTONS
===================================== */

elements.addTaskBtn.addEventListener(
    "click",
    openAddModal
);


elements.emptyAddBtn.addEventListener(
    "click",
    openAddModal
);


/* =====================================
   19. MODAL CONTROLS
===================================== */

elements.closeModal.addEventListener(
    "click",
    closeTaskModal
);


elements.cancelModal.addEventListener(
    "click",
    closeTaskModal
);


elements.modal.addEventListener("click", event => {

    if (event.target === elements.modal) {

        closeTaskModal();

    }

});


document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        !elements.modal.classList.contains("hidden")
    ) {

        closeTaskModal();

    }

});


/* =====================================
   20. FORM, SEARCH AND FILTER
===================================== */

elements.form.addEventListener(
    "submit",
    saveTask
);


elements.search.addEventListener(
    "input",
    renderTasks
);


elements.priorityFilter.addEventListener(
    "change",
    renderTasks
);


/* =====================================
   21. INITIALIZE APPLICATION
===================================== */

updatePage();

console.log("TaskFlow initialized successfully.");