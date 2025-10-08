import { fetchTasks, createTask, toggleTask } from '@/lib/api-client';

// Mock fetch globally
global.fetch = jest.fn();

const mockFetch = fetch as jest.MockedFunction<typeof fetch>;

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchTasks', () => {
    it('should fetch tasks successfully', async () => {
      const mockTasks = [
        {
          id: 'uuid-1',
          title: 'Task 1',
          description: 'Description 1',
          completed: false,
          createdAt: new Date('2023-01-01'),
          updatedAt: new Date('2023-01-01'),
        },
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ tasks: mockTasks }),
      } as Response);

      const result = await fetchTasks();

      expect(result.data).toEqual({ tasks: mockTasks });
      expect(result.error).toBeUndefined();
      expect(mockFetch).toHaveBeenCalledWith('/api/tasks');
    });

    it('should handle API errors', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Server error' }),
      } as Response);

      const result = await fetchTasks();

      expect(result.error).toBe('Server error');
      expect(result.data).toBeUndefined();
    });

    it('should handle network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      const result = await fetchTasks();

      expect(result.error).toBe('Network error while fetching tasks');
      expect(result.data).toBeUndefined();
    });
  });

  describe('createTask', () => {
    it('should create task successfully', async () => {
      const newTask = {
        id: 'uuid-2',
        title: 'New Task',
        description: 'New Description',
        completed: false,
        createdAt: new Date('2023-01-02'),
        updatedAt: new Date('2023-01-02'),
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => newTask,
      } as Response);

      const result = await createTask({
        title: 'New Task',
        description: 'New Description',
      });

      expect(result.data).toEqual(newTask);
      expect(result.error).toBeUndefined();
      expect(mockFetch).toHaveBeenCalledWith('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: 'New Task',
          description: 'New Description',
        }),
      });
    });

    it('should handle creation errors', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Title is required' }),
      } as Response);

      const result = await createTask({
        title: '',
        description: 'Test',
      });

      expect(result.error).toBe('Title is required');
      expect(result.data).toBeUndefined();
    });

    it('should handle network errors during creation', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      const result = await createTask({
        title: 'Test Task',
      });

      expect(result.error).toBe('Network error while creating task');
      expect(result.data).toBeUndefined();
    });
  });

  describe('toggleTask', () => {
    it('should toggle task successfully', async () => {
      const toggledTask = {
        id: 'uuid-1',
        title: 'Task 1',
        description: 'Description 1',
        completed: true,
        createdAt: new Date('2023-01-01'),
        updatedAt: new Date('2023-01-01'),
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => toggledTask,
      } as Response);

      const result = await toggleTask('uuid-1');

      expect(result.data).toEqual(toggledTask);
      expect(result.error).toBeUndefined();
      expect(mockFetch).toHaveBeenCalledWith('/api/tasks/uuid-1', {
        method: 'PATCH',
      });
    });

    it('should handle toggle errors', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Task not found' }),
      } as Response);

      const result = await toggleTask('non-existent');

      expect(result.error).toBe('Task not found');
      expect(result.data).toBeUndefined();
    });

    it('should handle network errors during toggle', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      const result = await toggleTask('uuid-1');

      expect(result.error).toBe('Network error while toggling task');
      expect(result.data).toBeUndefined();
    });
  });
});

