import { taskAPI } from '@/lib/task-api';
import { CreateTaskRequest } from '@/types/task';

// Reset the task API before each test
beforeEach(() => {
  taskAPI.clearAllTasks();
});

describe('TaskAPI', () => {
  describe('createTask', () => {
    it('should create a new task with required fields', () => {
      const taskData: CreateTaskRequest = {
        title: 'Test Task',
        description: 'Test Description',
      };

      const task = taskAPI.createTask(taskData);

      expect(task).toMatchObject({
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
      });
      expect(task.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
      expect(task.createdAt).toBeInstanceOf(Date);
      expect(task.updatedAt).toBeInstanceOf(Date);
    });

    it('should create a task without description', () => {
      const taskData: CreateTaskRequest = {
        title: 'Simple Task',
      };

      const task = taskAPI.createTask(taskData);

      expect(task.title).toBe('Simple Task');
      expect(task.description).toBe('');
      expect(task.completed).toBe(false);
    });
  });

  describe('getAllTasks', () => {
    it('should return empty array initially', () => {
      const tasks = taskAPI.getAllTasks();
      expect(tasks).toEqual([]);
    });

    it('should return all created tasks', () => {
      taskAPI.createTask({ title: 'Task 1' });
      taskAPI.createTask({ title: 'Task 2' });

      const tasks = taskAPI.getAllTasks();
      expect(tasks).toHaveLength(2);
      expect(tasks[0].title).toBe('Task 1');
      expect(tasks[1].title).toBe('Task 2');
    });
  });

  describe('getTaskById', () => {
    it('should return null for non-existent task', () => {
      const task = taskAPI.getTaskById('999');
      expect(task).toBeNull();
    });

    it('should return the correct task', () => {
      const createdTask = taskAPI.createTask({ title: 'Test Task' });
      const retrievedTask = taskAPI.getTaskById(createdTask.id);

      expect(retrievedTask).toEqual(createdTask);
    });
  });

  describe('updateTask', () => {
    it('should return null for non-existent task', () => {
      const result = taskAPI.updateTask('999', { title: 'Updated' });
      expect(result).toBeNull();
    });

    it('should update task fields', () => {
      const task = taskAPI.createTask({ title: 'Original Title' });
      const updatedTask = taskAPI.updateTask(task.id, {
        title: 'Updated Title',
        completed: true,
      });

      expect(updatedTask?.title).toBe('Updated Title');
      expect(updatedTask?.completed).toBe(true);
      expect(updatedTask?.updatedAt).not.toEqual(task.updatedAt);
    });
  });

  describe('deleteTask', () => {
    it('should return false for non-existent task', () => {
      const result = taskAPI.deleteTask('999');
      expect(result).toBe(false);
    });

    it('should delete the task and return true', () => {
      const task = taskAPI.createTask({ title: 'To Delete' });
      const result = taskAPI.deleteTask(task.id);

      expect(result).toBe(true);
      expect(taskAPI.getTaskById(task.id)).toBeNull();
    });
  });

  describe('toggleTask', () => {
    it('should toggle task completion status', () => {
      const task = taskAPI.createTask({ title: 'Toggle Test' });
      expect(task.completed).toBe(false);

      const toggledTask = taskAPI.toggleTask(task.id);
      expect(toggledTask?.completed).toBe(true);

      const toggledAgain = taskAPI.toggleTask(task.id);
      expect(toggledAgain?.completed).toBe(false);
    });

    it('should return null for non-existent task', () => {
      const result = taskAPI.toggleTask('999');
      expect(result).toBeNull();
    });
  });

  describe('filtering methods', () => {
    beforeEach(() => {
      taskAPI.createTask({ title: 'Pending Task 1' });
      taskAPI.createTask({ title: 'Pending Task 2' });
      const completedTask = taskAPI.createTask({ title: 'Completed Task' });
      taskAPI.toggleTask(completedTask.id);
    });

    it('should return only completed tasks', () => {
      const completedTasks = taskAPI.getCompletedTasks();
      expect(completedTasks).toHaveLength(1);
      expect(completedTasks[0].title).toBe('Completed Task');
    });

    it('should return only pending tasks', () => {
      const pendingTasks = taskAPI.getPendingTasks();
      expect(pendingTasks).toHaveLength(2);
      expect(pendingTasks.every(task => !task.completed)).toBe(true);
    });
  });
});
