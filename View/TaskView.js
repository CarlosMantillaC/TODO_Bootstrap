export class TaskView {
    constructor() {
        this.taskForm = document.getElementById('task-form');
        this.taskTitle = document.getElementById('task-title');
        this.taskDesc = document.getElementById('task-desc');
        this.taskPriority = document.getElementById('task-priority');
        this.taskDueAt = document.getElementById('task-due');
        this.tasksList = document.getElementById('tasks-list');
    }

    bindAddTask(handler) {
        this.taskForm.addEventListener('submit', e => {
            e.preventDefault();

            const title = this.taskTitle.value.trim();
            const description = this.taskDesc.value.trim();
            const priority = parseInt(this.taskPriority.value || "0");
            const dueAt = this.taskDueAt.value || new Date().toISOString();

            if (title) {
                handler({
                    title,
                    description,
                    isCompleted: false,
                    priority,
                    dueAt
                });
            }

            this.taskForm.reset();
        });
    }
    
    bindDeleteTask(handler) {
        this.tasksList.addEventListener('click', e => {
            if (e.target.dataset.action === 'delete') {
                handler(e.target.dataset.id);
            }
        });
    }

    renderTasks(tasks) {
        this.tasksList.innerHTML = "";
        tasks.forEach(task => this.appendTask(task));
    }

    appendTask(task) {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.dataset.id = task.id;

        li.innerHTML = `
            <div>
                <h5 class="mb-1">${task.title}</h5>
                <p class="mb-1">${task.description || ""}</p>
                <p>Prioridad: ${task.priority} | Vence: ${new Date(task.dueAt).toLocaleString()}</p>
                <span class="badge bg-${task.isCompleted ? "success" : "warning"} text-dark">${task.isCompleted ? "Completada" : "Pendiente"}</span>
            </div>
            <div>
                <button data-action="view" data-id="${task.id}" class="btn btn-info btn-sm">Ver Detalles</button>
                <button data-action="delete" data-id="${task.id}" class="btn btn-danger btn-sm">Eliminar</button>
            </div>
        `;

        li.querySelector('[data-action="view"]').addEventListener('click', () => {
            window.location.href = `task.html?id=${task.id}`;
        });

        this.tasksList.appendChild(li);
    }

    removeTaskFromView(id) {
        const li = this.tasksList.querySelector(`[data-id="${id}"]`);
        if (li) li.remove();
    }

    updateTaskInView(task) {
        const li = this.tasksList.querySelector(`[data-id="${task.id}"]`);
        if (li) {
            const badge = li.querySelector('.badge');
            badge.className = `badge bg-${task.isCompleted ? "success" : "warning"} text-dark`;
            badge.textContent = task.isCompleted ? "Completada" : "Pendiente";
        }
    }
}