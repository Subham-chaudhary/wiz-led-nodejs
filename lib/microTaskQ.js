class TaskQueue {
  constructor(concurrency = 1) {
    this.tasks = [];
    this.isRunning = false;
    this.concurrency = concurrency;
  }

  enqueue(task) {
    this.tasks.push(task);
    this.run();
  }

  // Clear pending tasks if needed
  clear() {
    this.tasks = [];
  }

  async run() {
    if (!this.isRunning && this.tasks.length > 0) {
      this.isRunning = true;
      const task = this.tasks.shift();

      try {
        await task();
      } catch (err) {
        console.error("Task failed:", err.message);
      }

      this.isRunning = false;

      // Continue processing remaining tasks
      if (this.tasks.length > 0) {
        // Small delay to prevent overwhelming the system
        setTimeout(() => this.run(), 50);
      }
    }
  }
}

export default TaskQueue;