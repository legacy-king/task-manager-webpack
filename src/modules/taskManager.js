// Demonstrates class-based module
export class TaskManager {
  constructor() {
    this.tasks = [];
    this.currentFilter = 'all';
  }

  addTask(text, priority = 'medium') {
    const task = {
      id: Date.now(),
      text,
      priority,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return task;
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  toggleTask(id) {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  }

  setFilter(filter) {
    this.currentFilter = filter;
  }

  getFilteredTasks() {
    switch(this.currentFilter) {
      case 'active':
        return this.tasks.filter(task => !task.completed);
      case 'completed':
        return this.tasks.filter(task => task.completed);
      default:
        return this.tasks;
    }
  }

  getStats() {
    return {
      total: this.tasks.length,
      completed: this.tasks.filter(t => t.completed).length,
      remaining: this.tasks.filter(t => !t.completed).length
    };
  }
}