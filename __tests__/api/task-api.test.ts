import { createTask, getTasks, toggleTask } from '../lib/task-api';

describe('Task API (in-memory)', () => {
  it('creates a task', () => {
    const task = createTask('Wash dishes');
    expect(task).toHaveProperty('id');
    expect(task.title).toBe('Wash dishes');
    expect(task.completed).toBe(false);
  });

  it('toggles completion', () => {
    const task = createTask('Do laundry');
    const updated = toggleTask(task.id);
    expect(updated?.completed).toBe(true);
  });

  it('returns all tasks', () => {
    const tasks = getTasks();
    expect(Array.isArray(tasks)).toBe(true);
  });
});
