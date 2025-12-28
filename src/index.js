// This is our entry point - Webpack starts here
import './styles/main.css';
import './styles/components.css';
import { TaskManager } from './modules/taskManager.js';
import { UI } from './modules/ui.js';
import { storage } from './modules/storage.js';

// Initialize application
class App {
  constructor() {
    this.taskManager = new TaskManager();
    this.ui = new UI();
    this.init();
  }

  init() {
    // Load saved tasks
    this.taskManager.tasks = storage.load();
    this.render();

    // Set up event listeners
    this.setupEventListeners();

    console.log('✅ Task Manager initialized!');
    console.log('📦 This app was bundled with Webpack!');
  }

  setupEventListeners() {
    // Add task
    const addBtn = document.getElementById('addTaskBtn');
    const taskInput = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');

    addBtn.addEventListener('click', () => this.handleAddTask());
    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleAddTask();
    });

    // Task list delegation
    this.ui.taskList.addEventListener('click', (e) => {
      const taskItem = e.target.closest('.task-item');
      if (!taskItem) return;

      const taskId = Number(taskItem.dataset.id);

      if (e.target.classList.contains('task-checkbox')) {
        this.handleToggleTask(taskId);
      } else if (e.target.classList.contains('delete-btn')) {
        this.handleDeleteTask(taskId);
      }
    });

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.taskManager.setFilter(btn.dataset.filter);
        this.render();
      });
    });
  }

  handleAddTask() {
    const input = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');
    const text = input.value.trim();

    if (!text) {
      this.ui.showNotification('Please enter a task!', 'error');
      return;
    }

    this.taskManager.addTask(text, prioritySelect.value);
    input.value = '';
    this.save();
    this.render();
    this.ui.showNotification('Task added successfully!');
  }

  handleToggleTask(id) {
    this.taskManager.toggleTask(id);
    this.save();
    this.render();
  }

  handleDeleteTask(id) {
    this.taskManager.deleteTask(id);
    this.save();
    this.render();
    this.ui.showNotification('Task deleted!');
  }

  save() {
    storage.save(this.taskManager.tasks);
  }

  render() {
    const filteredTasks = this.taskManager.getFilteredTasks();
    this.ui.renderTasks(filteredTasks);
    this.ui.updateStats(this.taskManager.getStats());
  }
}

// Start the application
const app = new App();