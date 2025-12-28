// Demonstrates UI module pattern
export class UI {
  constructor() {
    this.taskList = document.getElementById('taskList');
    this.totalTasks = document.getElementById('totalTasks');
    this.completedTasks = document.getElementById('completedTasks');
    this.remainingTasks = document.getElementById('remainingTasks');
  }

  renderTasks(tasks) {
    if (tasks.length === 0) {
      this.taskList.innerHTML = '<div class="empty-state">No tasks yet. Add one above! 🎯</div>';
      return;
    }

    this.taskList.innerHTML = tasks.map(task => `
      <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
        <span class="task-text">${this.escapeHtml(task.text)}</span>
        <span class="task-priority priority-${task.priority}">${task.priority}</span>
        <button class="delete-btn">Delete</button>
      </div>
    `).join('');
  }

  updateStats(stats) {
    this.totalTasks.textContent = stats.total;
    this.completedTasks.textContent = stats.completed;
    this.remainingTasks.textContent = stats.remaining;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  showNotification(message, type = 'success') {
    // Simple notification system
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 25px;
      background: ${type === 'success' ? '#28a745' : '#ff4757'};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}