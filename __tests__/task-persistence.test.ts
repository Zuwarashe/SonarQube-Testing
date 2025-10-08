import { taskAPI } from '@/lib/task-api';
import { CreateTaskRequest } from '@/types/task';

describe('Task Persistence', () => {
  beforeEach(() => {
    taskAPI.clearAllTasks();
  });

  it('should persist tasks across multiple operations', () => {
    // Create a task
    const taskData: CreateTaskRequest = {
      title: 'Test Task',
      description: 'Test Description',
    };

    const createdTask = taskAPI.createTask(taskData);
    expect(createdTask.title).toBe('Test Task');
    expect(createdTask.id).toBeDefined();

    // Verify task exists
    const allTasks = taskAPI.getAllTasks();
    expect(allTasks).toHaveLength(1);
    expect(allTasks[0].id).toBe(createdTask.id);

    // Toggle task completion
    const toggledTask = taskAPI.toggleTask(createdTask.id);
    expect(toggledTask).not.toBeNull();
    expect(toggledTask?.completed).toBe(true);

    // Verify the change persisted
    const updatedTasks = taskAPI.getAllTasks();
    expect(updatedTasks).toHaveLength(1);
    expect(updatedTasks[0].completed).toBe(true);
  });

  it('should handle multiple tasks correctly', () => {
    // Create multiple tasks
    const task1 = taskAPI.createTask({ title: 'Task 1' });
    const task2 = taskAPI.createTask({ title: 'Task 2' });

    // Verify both tasks exist
    const allTasks = taskAPI.getAllTasks();
    expect(allTasks).toHaveLength(2);
    expect(allTasks.map(t => t.title)).toContain('Task 1');
    expect(allTasks.map(t => t.title)).toContain('Task 2');

    // Toggle one task
    const toggledTask = taskAPI.toggleTask(task1.id);
    expect(toggledTask?.completed).toBe(true);

    // Verify only one task is completed
    const completedTasks = taskAPI.getCompletedTasks();
    const pendingTasks = taskAPI.getPendingTasks();
    
    expect(completedTasks).toHaveLength(1);
    expect(pendingTasks).toHaveLength(1);
    expect(completedTasks[0].id).toBe(task1.id);
    expect(pendingTasks[0].id).toBe(task2.id);
  });

  it('should maintain task order and IDs', () => {
    // Create tasks
    const task1 = taskAPI.createTask({ title: 'First Task' });
    const task2 = taskAPI.createTask({ title: 'Second Task' });

    // Get all tasks
    const allTasks = taskAPI.getAllTasks();
    expect(allTasks).toHaveLength(2);
    expect(allTasks[0].id).toBe(task1.id);
    expect(allTasks[1].id).toBe(task2.id);

    // Verify individual task retrieval
    const retrievedTask1 = taskAPI.getTaskById(task1.id);
    const retrievedTask2 = taskAPI.getTaskById(task2.id);
    
    expect(retrievedTask1).not.toBeNull();
    expect(retrievedTask2).not.toBeNull();
    expect(retrievedTask1?.title).toBe('First Task');
    expect(retrievedTask2?.title).toBe('Second Task');
  });
});
