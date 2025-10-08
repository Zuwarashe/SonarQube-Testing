'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { fetchTasks, createTask, toggleTask } from '@/lib/api-client';
import styles from './page.module.css';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    
    const response = await fetchTasks();
    
    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setTasks(response.data.tasks);
    }
    
    setLoading(false);
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setLoading(true);
    setError(null);

    const response = await createTask({
      title: newTaskTitle.trim(),
      description: newTaskDescription.trim(),
    });

    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setTasks(prev => [...prev, response.data!]);
      setNewTaskTitle('');
      setNewTaskDescription('');
    }

    setLoading(false);
  };

  const handleToggleTask = async (id: string) => {
    setLoading(true);
    setError(null);

    const response = await toggleTask(id);

    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setTasks(prev =>
        prev.map(task => (task.id === id ? response.data! : task))
      );
    }

    setLoading(false);
  };

  // Note: Delete functionality removed as DELETE API endpoint not implemented yet

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'pending':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Task Manager</h1>
        <p className={styles.subtitle}>Organize your tasks efficiently</p>
      </header>

      <main className={styles.main}>
        {error && (
          <div className={styles.errorMessage}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleAddTask} className={styles.taskForm}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              placeholder="Task title..."
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              className={styles.input}
              required
              disabled={loading}
            />
            <input
              type="text"
              placeholder="Description (optional)..."
              value={newTaskDescription}
              onChange={e => setNewTaskDescription(e.target.value)}
              className={styles.input}
              disabled={loading}
            />
            <button 
              type="submit" 
              className={styles.addButton}
              disabled={loading || !newTaskTitle.trim()}
            >
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          </div>
        </form>

        <div className={styles.filters}>
          <button
            onClick={() => setFilter('all')}
            className={`${styles.filterButton} ${
              filter === 'all' ? styles.active : ''
            }`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`${styles.filterButton} ${
              filter === 'pending' ? styles.active : ''
            }`}
          >
            Pending ({tasks.filter(t => !t.completed).length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`${styles.filterButton} ${
              filter === 'completed' ? styles.active : ''
            }`}
          >
            Completed ({tasks.filter(t => t.completed).length})
          </button>
        </div>

        <div className={styles.taskList}>
          {loading && tasks.length === 0 ? (
            <p className={styles.loadingMessage}>Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className={styles.emptyMessage}>
              {filter === 'all'
                ? 'No tasks yet. Add one above!'
                : `No ${filter} tasks.`}
            </p>
          ) : (
            filteredTasks.map(task => (
              <div
                key={task.id}
                className={`${styles.taskItem} ${
                  task.completed ? styles.completed : ''
                }`}
              >
                <div className={styles.taskContent}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(task.id)}
                    className={styles.checkbox}
                    disabled={loading}
                  />
                  <div className={styles.taskText}>
                    <h3 className={styles.taskTitle}>{task.title}</h3>
                    {task.description && (
                      <p className={styles.taskDescription}>
                        {task.description}
                      </p>
                    )}
                    <small className={styles.taskDate}>
                      Created: {new Date(task.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
