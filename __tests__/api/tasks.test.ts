import { GET, POST } from '@/app/api/tasks/route';
import { taskAPI } from '../lib/task-api';
import { NextRequest } from 'next/server';

// Mock the task API
jest.mock('@/lib/task-api', () => ({
  taskAPI: {
    getAllTasks: jest.fn(),
    createTask: jest.fn(),
  },
}));

const mockTaskAPI = taskAPI as jest.Mocked<typeof taskAPI>;

describe('/api/tasks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET', () => {
    it('should return tasks successfully', async () => {
      const mockTasks = [
        {
          id: '1',
          title: 'Test Task 1',
          description: 'Description 1',
          completed: false,
          createdAt: new Date('2023-01-01'),
          updatedAt: new Date('2023-01-01'),
        },
        {
          id: '2',
          title: 'Test Task 2',
          description: 'Description 2',
          completed: true,
          createdAt: new Date('2023-01-02'),
          updatedAt: new Date('2023-01-02'),
        },
      ];

      mockTaskAPI.getAllTasks.mockReturnValue(mockTasks);

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual({ tasks: mockTasks });
      expect(mockTaskAPI.getAllTasks).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no tasks exist', async () => {
      mockTaskAPI.getAllTasks.mockReturnValue([]);

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual({ tasks: [] });
      expect(mockTaskAPI.getAllTasks).toHaveBeenCalledTimes(1);
    });

    it('should handle errors and return 500 status', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      mockTaskAPI.getAllTasks.mockImplementation(() => {
        throw new Error('Database connection failed');
      });

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to fetch tasks' });
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error fetching tasks:',
        expect.any(Error)
      );

      consoleSpy.mockRestore();
    });

    it('should return tasks with correct structure', async () => {
      const mockTasks = [
        {
          id: 'uuid-123',
          title: 'Sample Task',
          description: 'Sample Description',
          completed: false,
          createdAt: new Date('2023-01-01T00:00:00Z'),
          updatedAt: new Date('2023-01-01T00:00:00Z'),
        },
      ];

      mockTaskAPI.getAllTasks.mockReturnValue(mockTasks);

      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.tasks).toHaveLength(1);
      expect(data.tasks[0]).toMatchObject({
        id: 'uuid-123',
        title: 'Sample Task',
        description: 'Sample Description',
        completed: false,
      });
      expect(data.tasks[0].createdAt).toBeInstanceOf(Date);
      expect(data.tasks[0].updatedAt).toBeInstanceOf(Date);
    });
  });

  describe('POST', () => {
    it('should create a new task successfully', async () => {
      const mockTask = {
        id: 'uuid-123',
        title: 'New Task',
        description: '',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.createTask.mockReturnValue(mockTask);

      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: 'New Task' }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data).toEqual(mockTask);
      expect(mockTaskAPI.createTask).toHaveBeenCalledWith({
        title: 'New Task',
        description: '',
      });
    });

    it('should create a task with description', async () => {
      const mockTask = {
        id: 'uuid-123',
        title: 'New Task',
        description: 'Task description',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.createTask.mockReturnValue(mockTask);

      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ 
          title: 'New Task',
          description: 'Task description'
        }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data).toEqual(mockTask);
      expect(mockTaskAPI.createTask).toHaveBeenCalledWith({
        title: 'New Task',
        description: 'Task description',
      });
    });

    it('should trim whitespace from title', async () => {
      const mockTask = {
        id: 'uuid-123',
        title: 'Trimmed Task',
        description: '',
        completed: false,
        createdAt: new Date('2023-01-01T00:00:00Z'),
        updatedAt: new Date('2023-01-01T00:00:00Z'),
      };

      mockTaskAPI.createTask.mockReturnValue(mockTask);

      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: '  Trimmed Task  ' }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);

      expect(response.status).toBe(201);
      expect(mockTaskAPI.createTask).toHaveBeenCalledWith({
        title: 'Trimmed Task',
        description: '',
      });
    });

    it('should return 400 for missing title', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ description: 'No title' }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({
        error: 'Title is required and must be a non-empty string',
      });
      expect(mockTaskAPI.createTask).not.toHaveBeenCalled();
    });

    it('should return 400 for empty title', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: '' }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({
        error: 'Title is required and must be a non-empty string',
      });
      expect(mockTaskAPI.createTask).not.toHaveBeenCalled();
    });

    it('should return 400 for whitespace-only title', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: '   ' }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({
        error: 'Title is required and must be a non-empty string',
      });
      expect(mockTaskAPI.createTask).not.toHaveBeenCalled();
    });

    it('should return 400 for non-string title', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: 123 }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({
        error: 'Title is required and must be a non-empty string',
      });
      expect(mockTaskAPI.createTask).not.toHaveBeenCalled();
    });

    it('should return 400 for invalid JSON', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: 'invalid json',
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({
        error: 'Invalid JSON in request body',
      });
      expect(mockTaskAPI.createTask).not.toHaveBeenCalled();
    });

    it('should return 400 for null body', async () => {
      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify(null),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data).toEqual({
        error: 'Request body must be a valid JSON object',
      });
      expect(mockTaskAPI.createTask).not.toHaveBeenCalled();
    });

    it('should return 500 on task creation error', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      mockTaskAPI.createTask.mockImplementation(() => {
        throw new Error('Database error');
      });

      const request = new NextRequest('http://localhost:3000/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: 'Test Task' }),
        headers: { 'Content-Type': 'application/json' },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to create task' });
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error creating task:',
        expect.any(Error)
      );

      consoleSpy.mockRestore();
    });
  });
});
