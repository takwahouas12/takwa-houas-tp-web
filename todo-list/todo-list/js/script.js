// TaskBloom - simple task manager using vanilla JavaScript.
class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = "all";
        this.editingTaskId = null;

        this.elements = {
            taskForm: document.getElementById("taskForm"),
            taskInput: document.getElementById("taskInput"),
            addButton: document.getElementById("addBtn"),
            tasksList: document.getElementById("tasksList"),
            emptyState: document.getElementById("emptyState"),
            emptyText: document.querySelector(".empty-text"),
            clearCompletedButton: document.getElementById("clearCompletedBtn"),
            filterButtons: document.querySelectorAll(".filter-btn"),
            editModal: document.getElementById("editModal"),
            editForm: document.getElementById("editForm"),
            editInput: document.getElementById("editInput"),
            cancelEditButton: document.getElementById("cancelEditBtn")
        };

        this.loadTasks();
        this.bindEvents();
        this.render();
        this.updateAddButton();
    }

    bindEvents() {
        this.elements.taskForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.addTask();
        });

        this.elements.taskInput.addEventListener("input", () => {
            this.updateAddButton();
        });

        this.elements.filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                this.setFilter(button.dataset.filter);
            });
        });

        this.elements.clearCompletedButton.addEventListener("click", () => {
            this.clearCompleted();
        });

        this.elements.tasksList.addEventListener("click", (event) => {
            const actionButton = event.target.closest("[data-action]");
            if (!actionButton) return;

            const taskItem = actionButton.closest("[data-task-id]");
            if (!taskItem) return;

            const taskId = taskItem.dataset.taskId;
            const action = actionButton.dataset.action;

            if (action === "toggle") this.toggleTask(taskId);
            if (action === "edit") this.openEditModal(taskId);
            if (action === "delete") this.deleteTask(taskId);
        });

        this.elements.editForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.saveEdit();
        });

        this.elements.cancelEditButton.addEventListener("click", () => {
            this.closeEditModal();
        });

        this.elements.editModal.addEventListener("click", (event) => {
            if (event.target === this.elements.editModal) this.closeEditModal();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !this.elements.editModal.hidden) {
                this.closeEditModal();
            }
        });
    }

    addTask() {
        const text = this.elements.taskInput.value.trim();
        if (!text) return;

        this.tasks.unshift({
            id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            text,
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: null
        });

        this.elements.taskInput.value = "";
        this.updateAddButton();
        this.saveTasks();
        this.render();
        this.elements.taskInput.focus();
    }

    editTask(taskId, newText) {
        const task = this.tasks.find((item) => item.id === taskId);
        const text = newText.trim();
        if (!task || !text) return;

        task.text = text;
        task.updatedAt = new Date().toISOString();
        this.saveTasks();
        this.render();
    }

    deleteTask(taskId) {
        this.tasks = this.tasks.filter((task) => task.id !== taskId);
        this.saveTasks();
        this.render();
    }

    toggleTask(taskId) {
        const task = this.tasks.find((item) => item.id === taskId);
        if (!task) return;

        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();
        this.saveTasks();
        this.render();
    }

    clearCompleted() {
        this.tasks = this.tasks.filter((task) => !task.completed);
        this.saveTasks();
        this.render();
    }

    setFilter(filter) {
        this.currentFilter = filter;

        this.elements.filterButtons.forEach((button) => {
            const isActive = button.dataset.filter === filter;
            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        this.render();
    }

    getFilteredTasks() {
        if (this.currentFilter === "pending") {
            return this.tasks.filter((task) => !task.completed);
        }
        if (this.currentFilter === "completed") {
            return this.tasks.filter((task) => task.completed);
        }
        return this.tasks;
    }

    openEditModal(taskId) {
        const task = this.tasks.find((item) => item.id === taskId);
        if (!task) return;

        this.editingTaskId = taskId;
        this.elements.editInput.value = task.text;
        this.elements.editModal.hidden = false;
        this.elements.editInput.focus();
        this.elements.editInput.select();
    }

    closeEditModal() {
        this.editingTaskId = null;
        this.elements.editModal.hidden = true;
        this.elements.editInput.value = "";
    }

    saveEdit() {
        const newText = this.elements.editInput.value.trim();
        if (!newText || !this.editingTaskId) return;

        this.editTask(this.editingTaskId, newText);
        this.closeEditModal();
    }

    updateAddButton() {
        this.elements.addButton.disabled = !this.elements.taskInput.value.trim();
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter((task) => task.completed).length;
        const remaining = total - completed;
        const progress = total ? Math.round((completed / total) * 100) : 0;

        document.getElementById("totalTasks").textContent = total;
        document.getElementById("pendingTasks").textContent = remaining;
        document.getElementById("completedTasks").textContent = completed;
        document.getElementById("progressRate").textContent = `${progress}%`;
    }

    getEmptyMessage() {
        if (this.currentFilter === "pending" && this.tasks.length > 0) {
            return "All tasks are completed! 🎉";
        }
        if (this.currentFilter === "completed") {
            return "No completed tasks yet.";
        }
        return "No tasks yet. Add one above!";
    }

    createTaskElement(task) {
        const item = document.createElement("li");
        item.className = `task-item${task.completed ? " completed" : ""}`;
        item.dataset.taskId = task.id;

        const toggleButton = document.createElement("button");
        toggleButton.type = "button";
        toggleButton.className = `task-checkbox${task.completed ? " checked" : ""}`;
        toggleButton.dataset.action = "toggle";
        toggleButton.setAttribute("aria-label", task.completed ? "Mark task as active" : "Mark task as completed");
        toggleButton.setAttribute("aria-pressed", String(task.completed));

        const content = document.createElement("div");
        content.className = "task-content";

        const taskText = document.createElement("p");
        taskText.className = `task-text${task.completed ? " completed" : ""}`;
        taskText.textContent = task.text;

        const taskMeta = document.createElement("p");
        taskMeta.className = "task-meta";
        taskMeta.textContent = task.updatedAt ? "Edited" : "Added";

        content.append(taskText, taskMeta);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "task-btn edit-btn";
        editButton.dataset.action = "edit";
        editButton.setAttribute("aria-label", "Edit task");
        editButton.textContent = "✏️";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "task-btn delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.setAttribute("aria-label", "Delete task");
        deleteButton.textContent = "🗑️";

        actions.append(editButton, deleteButton);
        item.append(toggleButton, content, actions);
        return item;
    }

    render() {
        const filteredTasks = this.getFilteredTasks();
        this.elements.tasksList.replaceChildren();

        filteredTasks.forEach((task) => {
            this.elements.tasksList.appendChild(this.createTaskElement(task));
        });

        const isEmpty = filteredTasks.length === 0;
        this.elements.emptyState.hidden = !isEmpty;
        this.elements.emptyText.textContent = this.getEmptyMessage();
        this.elements.clearCompletedButton.hidden = !this.tasks.some((task) => task.completed);
        this.updateStats();
    }

    saveTasks() {
        try {
            localStorage.setItem("taskbloom-tasks", JSON.stringify(this.tasks));
        } catch (error) {
            console.error("Unable to save tasks:", error);
        }
    }

    loadTasks() {
        try {
            const savedTasks = localStorage.getItem("taskbloom-tasks");
            const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];
            this.tasks = Array.isArray(parsedTasks) ? parsedTasks : [];
        } catch (error) {
            console.error("Unable to load saved tasks:", error);
            this.tasks = [];
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new TaskManager();
});
