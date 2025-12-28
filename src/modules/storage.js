// Demonstrates module pattern and separation of concerns
export const storage = {
  save(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  },

  load() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
  },

  clear() {
    localStorage.removeItem('tasks');
  }
};