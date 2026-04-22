/**
 * FlowPilot | Kanban Task Manager
 * Core Logic & State Management
 */

// --- State Management ---
let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];
let currentTheme = localStorage.getItem('kanban-theme') || 'light';

// --- Selectors ---
const board = document.getElementById('board');
const searchInput = document.getElementById('searchInput');
const priorityFilter = document.getElementById('priorityFilter');
const themeToggle = document.getElementById('themeToggle');
const taskModal = document.getElementById('taskModal');
const taskForm = document.getElementById('taskForm');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const addTaskBtn = document.getElementById('addTaskBtn');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderTasks();
    setupEventListeners();
});

// --- Theme Management ---
function initTheme() {
    document.body.className = currentTheme === 'dark' ? 'dark-mode' : 'light-mode';
    themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('kanban-theme', currentTheme);
    initTheme();
}

// --- Task Operations ---
function saveTasks() {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
}

function addTask(taskData) {
    const newTask = {
        id: Date.now().toString(),
        title: taskData.title,
        desc: taskData.desc,
        priority: taskData.priority,
        dueDate: taskData.dueDate,
        status: taskData.status || 'todo',
        createdAt: new Date().toLocaleDateString()
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
}

function updateTask(id, updatedData) {
    tasks = tasks.map(t => t.id === id ? { ...t, ...updatedData } : t);
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    }
}

// --- UI Rendering ---
function renderTasks() {
    const searchQuery = searchInput.value.toLowerCase();
    const filterValue = priorityFilter.value;

    // Clear existing lists
    const lists = {
        'backlog': document.getElementById('backlog'),
        'todo': document.getElementById('todo'),
        'in-progress': document.getElementById('in-progress'),
        'review': document.getElementById('review'),
        'done': document.getElementById('done')
    };

    Object.values(lists).forEach(list => {
        if (list) list.innerHTML = '';
    });

    // Filter and Render
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery) || 
                            task.desc.toLowerCase().includes(searchQuery);
        const matchesPriority = filterValue === 'all' || task.priority === filterValue;
        return matchesSearch && matchesPriority;
    });

    filteredTasks.forEach(task => {
        const card = createTaskCard(task);
        if (lists[task.status]) {
            lists[task.status].appendChild(card);
        }
    });

    // Update Counts
    updateCounts();
}

function createTaskCard(task) {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.draggable = true;
    card.dataset.id = task.id;
    card.id = `task-${task.id}`;

    card.innerHTML = `
        <div class="task-header">
            <span class="priority-badge priority-${task.priority}">${task.priority}</span>
            <div class="task-actions">
                <button class="action-btn edit" onclick="editTaskModal('${task.id}')">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="action-btn delete" onclick="deleteTask('${task.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
        <h4 class="task-title">${task.title}</h4>
        <p class="task-desc">${task.desc}</p>
        <div class="task-footer">
            <div class="task-date">
                <i class="far fa-calendar-alt"></i> ${task.dueDate ? task.dueDate : task.createdAt}
            </div>
            <div class="task-user">
                <i class="far fa-user-circle"></i>
            </div>
        </div>
    `;

    // Drag events
    card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        card.classList.add('dragging');
    });

    card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
    });

    return card;
}

function updateCounts() {
    const statuses = ['backlog', 'todo', 'in-progress', 'review', 'done'];
    statuses.forEach(status => {
        const count = tasks.filter(t => t.status === status).length;
        const countElement = document.getElementById(`count-${status}`);
        if (countElement) countElement.textContent = count;
    });
}

// --- Drag & Drop Core ---
function allowDrop(e) {
    e.preventDefault();
    const column = e.currentTarget;
    column.classList.add('drag-over');
}

function drop(e) {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    const targetStatus = e.currentTarget.dataset.status;
    
    e.currentTarget.classList.remove('drag-over');
    
    const task = tasks.find(t => t.id === taskId);
    if (task && task.status !== targetStatus) {
        task.status = targetStatus;
        saveTasks();
        renderTasks();
        
        // Bonus: Confetti for "Done"
        if (targetStatus === 'done') {
            triggerConfetti();
        }
    }
}

// --- Modal Logic ---
function openModal(status = 'todo') {
    document.getElementById('modalTitle').textContent = 'Add New Task';
    document.getElementById('taskId').value = '';
    document.getElementById('taskStatusInput').value = status;
    taskForm.reset();
    document.getElementById('taskStatusInput').value = status;
    taskModal.classList.add('show');
}

function editTaskModal(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    document.getElementById('modalTitle').textContent = 'Edit Task';
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskStatusInput').value = task.status;
    document.getElementById('title').value = task.title;
    document.getElementById('description').value = task.desc;
    document.getElementById('priority').value = task.priority;
    document.getElementById('dueDate').value = task.dueDate || '';

    taskModal.classList.add('show');
}

function hideModal() {
    taskModal.classList.remove('show');
}

// --- Event Listeners ---
function setupEventListeners() {
    // Modal
    addTaskBtn.addEventListener('click', () => openModal());
    closeModal.addEventListener('click', hideModal);
    cancelBtn.addEventListener('click', hideModal);
    
    window.addEventListener('click', (e) => {
        if (e.target === taskModal) hideModal();
    });

    // Form
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('taskId').value;
        const taskData = {
            title: document.getElementById('title').value,
            desc: document.getElementById('description').value,
            priority: document.getElementById('priority').value,
            dueDate: document.getElementById('dueDate').value,
            status: document.getElementById('taskStatusInput').value
        };

        if (id) {
            updateTask(id, taskData);
        } else {
            addTask(taskData);
        }
        hideModal();
    });

    // Search & Filter
    searchInput.addEventListener('input', renderTasks);
    priorityFilter.addEventListener('change', renderTasks);

    // Theme
    themeToggle.addEventListener('click', toggleTheme);

    // Column drag effects
    const columns = document.querySelectorAll('.column');
    columns.forEach(col => {
        col.addEventListener('dragenter', () => col.classList.add('drag-over'));
        col.addEventListener('dragleave', (e) => {
            if (!col.contains(e.relatedTarget)) {
                col.classList.remove('drag-over');
            }
        });
    });
}

// --- Bonus: Simple Feedback ---
function triggerConfetti() {
    // We could add a library here, but for vanilla we'll just log or add a small class
    console.log('Task Completed! 🎉');
    const doneColumn = document.getElementById('done');
    doneColumn.classList.add('pulse');
    setTimeout(() => doneColumn.classList.remove('pulse'), 500);
}
