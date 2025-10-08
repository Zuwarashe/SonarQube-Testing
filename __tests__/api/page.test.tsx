import { render, screen, fireEvent } from '@testing-library/react';
import Home from '../app/page';

describe('Task Manager UI', () => {
  it('shows empty state', () => {
    render(<Home />);
    expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
  });

  it('adds a new task', () => {
    render(<Home />);
    const input = screen.getByPlaceholderText(/Task title/i);
    fireEvent.change(input, { target: { value: 'Learn Jest' } });
    fireEvent.click(screen.getByText(/Add Task/i));
    expect(screen.getByText(/Learn Jest/i)).toBeInTheDocument();
  });
});
