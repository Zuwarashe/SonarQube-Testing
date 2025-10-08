import { Task } from '@/types/task';

const API_BASE_URL = '/api/tasks';

export interface CreateTaskRequest {
  title: string;
  description?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

// Fetch all tasks
export async function fetchTasks(): Promise<ApiResponse<{ tasks: Task[] }>> {
  try {
    const response = await fetch(API_BASE_URL);
    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || 'Failed to fetch tasks' };
    }

    return { data };
  } catch (error) {
    return { error: 'Network error while fetching tasks' };
  }
}

// Create a new task
export async function createTask(taskData: CreateTaskRequest): Promise<ApiResponse<Task>> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || 'Failed to create task' };
    }

    return { data };
  } catch (error) {
    return { error: 'Network error while creating task' };
  }
}

// Toggle task completion
export async function toggleTask(id: string): Promise<ApiResponse<Task>> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PATCH',
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || 'Failed to toggle task' };
    }

    return { data };
  } catch (error) {
    return { error: 'Network error while toggling task' };
  }
}

