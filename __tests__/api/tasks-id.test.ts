import { PATCH } from '@/app/api/tasks/[id]/route';
import { taskAPI } from '@/lib/task-api';
import { NextRequest } from 'next/server';

// Mock the task API
jest.mock('@/lib/task-api', () => ({
  taskAPI: {
    getTaskById: jest.fn(),
    toggleTask: jest.fn(),
  },
}));

const mockTaskAPI = taskAPI as jest.Mocked<typeof taskAPI>;

describe('/api/tasks/[id]', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('PATCH', () => {
    it('should toggle task completion successfully', async () => {
      const existingTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      const toggledTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: true,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.getTaskById.mockReturnValue(existingTask);
      mockTaskAPI.toggleTask.mockReturnValue(toggledTask);

      const request = new NextRequest('http://localhost:3000/api/tasks/uuid-123', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: 'uuid-123' } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual(toggledTask);
      expect(mockTaskAPI.getTaskById).toHaveBeenCalledWith('uuid-123');
      expect(mockTaskAPI.toggleTask).toHaveBeenCalledWith('uuid-123');
    });

    it('should toggle from completed to pending', async () => {
      const existingTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: true,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      const toggledTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.getTaskById.mockReturnValue(existingTask);
      mockTaskAPI.toggleTask.mockReturnValue(toggledTask);

      const request = new NextRequest('http://localhost:3000/api/tasks/uuid-123', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: 'uuid-123' } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.completed).toBe(false);
      expect(mockTaskAPI.getTaskById).toHaveBeenCalledWith('uuid-123');
      expect(mockTaskAPI.toggleTask).toHaveBeenCalledWith('uuid-123');
    });

    it('should return 404 for non-existent task', async () => {
      mockTaskAPI.getTaskById.mockReturnValue(null);

      const request = new NextRequest('http://localhost:3000/api/tasks/non-existent', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: 'non-existent' } });
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data).toEqual({ error: 'Task not found' });
      expect(mockTaskAPI.getTaskById).toHaveBeenCalledWith('non-existent');
      expect(mockTaskAPI.toggleTask).not.toHaveBeenCalled();
    });

    it('should return 400 for empty ID', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks/', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: '' } });
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Task ID is required' });
      expect(mockTaskAPI.getTaskById).not.toHaveBeenCalled();
      expect(mockTaskAPI.toggleTask).not.toHaveBeenCalled();
    });

    it('should return 400 for whitespace-only ID', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks/   ', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: '   ' } });
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Task ID is required' });
      expect(mockTaskAPI.getTaskById).not.toHaveBeenCalled();
      expect(mockTaskAPI.toggleTask).not.toHaveBeenCalled();
    });

    it('should trim whitespace from ID', async () => {
      const existingTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      const toggledTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: true,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.getTaskById.mockReturnValue(existingTask);
      mockTaskAPI.toggleTask.mockReturnValue(toggledTask);

      const request = new NextRequest('http://localhost:3000/api/tasks/  uuid-123  ', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: '  uuid-123  ' } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual(toggledTask);
      expect(mockTaskAPI.getTaskById).toHaveBeenCalledWith('uuid-123');
      expect(mockTaskAPI.toggleTask).toHaveBeenCalledWith('uuid-123');
    });

    it('should return 500 when toggleTask fails', async () => {
      const existingTask = {
        id: 'uuid-123',
        title: 'Test Task',
        description: 'Test Description',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.getTaskById.mockReturnValue(existingTask);
      mockTaskAPI.toggleTask.mockReturnValue(null);

      const request = new NextRequest('http://localhost:3000/api/tasks/uuid-123', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: 'uuid-123' } });
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to update task' });
      expect(mockTaskAPI.getTaskById).toHaveBeenCalledWith('uuid-123');
      expect(mockTaskAPI.toggleTask).toHaveBeenCalledWith('uuid-123');
    });

    it('should handle unexpected errors', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      mockTaskAPI.getTaskById.mockImplementation(() => {
        throw new Error('Database connection failed');
      });

      const request = new NextRequest('http://localhost:3000/api/tasks/uuid-123', {
        method: 'PATCH',
      });

      const response = await PATCH(request, { params: { id: 'uuid-123' } });
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to toggle task completion' });
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error toggling task:',
        expect.any(Error)
      );

      consoleSpy.mockRestore();
    });
  });
});

