import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from '@/app/page';

// Mock the API client
const mockApiClient = {
  fetchTasks: jest.fn(),
  createTask: jest.fn(),
  toggleTask: jest.fn(),
};

jest.mock('@/lib/api-client', () => ({
  fetchTasks: mockApiClient.fetchTasks,
  createTask: mockApiClient.createTask,
  toggleTask: mockApiClient.toggleTask,
}));

describe('Home Page', () => {
  beforeEach(() => {
    mockApiClient.fetchTasks.mockResolvedValue({ data: { tasks: [] } });
    mockApiClient.createTask.mockResolvedValue({ data: null });
    mockApiClient.toggleTask.mockResolvedValue({ data: null });
  });

  it('renders the task manager title', () => {
    render(<Home />);
    expect(screen.getByText('Task Manager')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    render(<Home />);
    expect(screen.getByText('Organize your tasks efficiently')).toBeInTheDocument();
  });

  it('renders the task form', () => {
    render(<Home />);
    expect(screen.getByPlaceholderText('Task title...')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Description (optional)...')).toBeInTheDocument();
    expect(screen.getByText('Add Task')).toBeInTheDocument();
  });

  it('renders filter buttons', () => {
    render(<Home />);
    expect(screen.getByText(/All \(0\)/)).toBeInTheDocument();
    expect(screen.getByText(/Pending \(0\)/)).toBeInTheDocument();
    expect(screen.getByText(/Completed \(0\)/)).toBeInTheDocument();
  });

  it('shows empty message when no tasks', async () => {
    render(<Home />);
    await waitFor(() => {
      expect(screen.getByText('No tasks yet. Add one above!')).toBeInTheDocument();
    });
  });

  it('allows adding a new task', async () => {
    const user = userEvent.setup();
    const mockTask = {
      id: 'test-uuid-123',
      title: 'Test Task',
      description: '',
      completed: false,
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2023-01-01'),
    };

    mockApiClient.createTask.mockResolvedValue({ data: mockTask });

    render(<Home />);
    
    const titleInput = screen.getByPlaceholderText('Task title...');
    const addButton = screen.getByText('Add Task');

    await user.type(titleInput, 'Test Task');
    await user.click(addButton);

    await waitFor(() => {
      expect(mockApiClient.createTask).toHaveBeenCalledWith({
        title: 'Test Task',
        description: '',
      });
    });
  });

  it('allows adding a task with description', async () => {
    const user = userEvent.setup();
    const mockTask = {
      id: 'test-uuid-123',
      title: 'Test Task',
      description: 'Test Description',
      completed: false,
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2023-01-01'),
    };

    mockApiClient.createTask.mockResolvedValue({ data: mockTask });

    render(<Home />);
    
    const titleInput = screen.getByPlaceholderText('Task title...');
    const descriptionInput = screen.getByPlaceholderText('Description (optional)...');
    const addButton = screen.getByText('Add Task');

    await user.type(titleInput, 'Test Task');
    await user.type(descriptionInput, 'Test Description');
    await user.click(addButton);

    await waitFor(() => {
      expect(mockApiClient.createTask).toHaveBeenCalledWith({
        title: 'Test Task',
        description: 'Test Description',
      });
    });
  });

  it('shows error when task creation fails', async () => {
    const user = userEvent.setup();
    mockApiClient.createTask.mockResolvedValue({ error: 'Failed to create task' });

    render(<Home />);
    
    const titleInput = screen.getByPlaceholderText('Task title...');
    const addButton = screen.getByText('Add Task');

    await user.type(titleInput, 'Test Task');
    await user.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Failed to create task')).toBeInTheDocument();
    });
  });
});
