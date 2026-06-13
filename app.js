// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Internal State: Load existing tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Initial Render on startup
renderTasks();

// Handle Form Submission (Add Task)
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    // Create a robust task object
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveAndRender();
    todoInput.value = ''; // Reset input
});

// Sync data state with localStorage and update user interface
function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Draw the task elements dynamically to the screen
function renderTasks() {
    todoList.innerHTML = ''; // Clear prior elements

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        // Task Context Elements
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = task.text;
        // Event click to toggle completion status
        span.addEventListener('click', () => toggleTask(task.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '&times;'; // Render 'X' symbol
        // Event click to execute deletion
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

// Toggle Completed Flag
function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveAndRender();
}

// Remove Task Element from Data Layer
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}