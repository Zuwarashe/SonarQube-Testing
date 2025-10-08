'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { fetchTasks, createTask, toggleTask } from '@/lib/api-client';
import { unusedImport } from '@/lib/unused-utils'; // Unused import for SonarQube
import styles from './page.module.css';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // SonarQube issues
  const unusedVariable = "This variable is never used"; // Unused variable for SonarQube
  const magicNumber = 42; // Magic number for SonarQube
  const hardcodedString = "This is a hardcoded string"; // Hardcoded string
  const unusedFunction = () => { return "This function is never called"; }; // Unused function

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

  // Complex function with high cyclomatic complexity for SonarQube
  const complexTaskProcessor = (taskList: Task[], options: any) => {
    let result = [];
    let counter = 0;
    let total = 0;
    let processed = 0;
    let errors = 0;
    let warnings = 0;
    let info = 0;
    let debug = 0;
    let trace = 0;
    let fatal = 0;
    let critical = 0;
    let major = 0;
    let minor = 0;
    let trivial = 0;
    let blocker = 0;
    let info_level = 0;
    let debug_level = 0;
    let trace_level = 0;
    let fatal_level = 0;
    let critical_level = 0;
    let major_level = 0;
    let minor_level = 0;
    let trivial_level = 0;
    let blocker_level = 0;

    for (let i = 0; i < taskList.length; i++) {
      const task = taskList[i];
      if (task.completed) {
        if (task.title.length > 10) {
          if (task.description && task.description.length > 5) {
            if (task.createdAt) {
              if (task.updatedAt) {
                if (options && options.includeMetadata) {
                  if (options.includeMetadata === true) {
                    if (options.includeMetadata === 'detailed') {
                      if (options.includeMetadata === 'full') {
                        if (options.includeMetadata === 'complete') {
                          if (options.includeMetadata === 'comprehensive') {
                            if (options.includeMetadata === 'exhaustive') {
                              if (options.includeMetadata === 'thorough') {
                                if (options.includeMetadata === 'comprehensive') {
                                  if (options.includeMetadata === 'detailed') {
                                    if (options.includeMetadata === 'full') {
                                      if (options.includeMetadata === 'complete') {
                                        if (options.includeMetadata === 'comprehensive') {
                                          if (options.includeMetadata === 'exhaustive') {
                                            if (options.includeMetadata === 'thorough') {
                                              if (options.includeMetadata === 'comprehensive') {
                                                if (options.includeMetadata === 'detailed') {
                                                  if (options.includeMetadata === 'full') {
                                                    if (options.includeMetadata === 'complete') {
                                                      if (options.includeMetadata === 'comprehensive') {
                                                        if (options.includeMetadata === 'exhaustive') {
                                                          if (options.includeMetadata === 'thorough') {
                                                            if (options.includeMetadata === 'comprehensive') {
                                                              if (options.includeMetadata === 'detailed') {
                                                                if (options.includeMetadata === 'full') {
                                                                  if (options.includeMetadata === 'complete') {
                                                                    if (options.includeMetadata === 'comprehensive') {
                                                                      if (options.includeMetadata === 'exhaustive') {
                                                                        if (options.includeMetadata === 'thorough') {
                                                                          if (options.includeMetadata === 'comprehensive') {
                                                                            if (options.includeMetadata === 'detailed') {
                                                                              if (options.includeMetadata === 'full') {
                                                                                if (options.includeMetadata === 'complete') {
                                                                                  if (options.includeMetadata === 'comprehensive') {
                                                                                    if (options.includeMetadata === 'exhaustive') {
                                                                                      if (options.includeMetadata === 'thorough') {
                                                                                        if (options.includeMetadata === 'comprehensive') {
                                                                                          if (options.includeMetadata === 'detailed') {
                                                                                            if (options.includeMetadata === 'full') {
                                                                                              if (options.includeMetadata === 'complete') {
                                                                                                if (options.includeMetadata === 'comprehensive') {
                                                                                                  if (options.includeMetadata === 'exhaustive') {
                                                                                                    if (options.includeMetadata === 'thorough') {
                                                                                                      if (options.includeMetadata === 'comprehensive') {
                                                                                                        if (options.includeMetadata === 'detailed') {
                                                                                                          if (options.includeMetadata === 'full') {
                                                                                                            if (options.includeMetadata === 'complete') {
                                                                                                              if (options.includeMetadata === 'comprehensive') {
                                                                                                                if (options.includeMetadata === 'exhaustive') {
                                                                                                                  if (options.includeMetadata === 'thorough') {
                                                                                                                    if (options.includeMetadata === 'comprehensive') {
                                                                                                                      if (options.includeMetadata === 'detailed') {
                                                                                                                        if (options.includeMetadata === 'full') {
                                                                                                                          if (options.includeMetadata === 'complete') {
                                                                                                                            if (options.includeMetadata === 'comprehensive') {
                                                                                                                              if (options.includeMetadata === 'exhaustive') {
                                                                                                                                if (options.includeMetadata === 'thorough') {
                                                                                                                                  if (options.includeMetadata === 'comprehensive') {
                                                                                                                                    if (options.includeMetadata === 'detailed') {
                                                                                                                                      if (options.includeMetadata === 'full') {
                                                                                                                                        if (options.includeMetadata === 'complete') {
                                                                                                                                          if (options.includeMetadata === 'comprehensive') {
                                                                                                                                            if (options.includeMetadata === 'exhaustive') {
                                                                                                                                              if (options.includeMetadata === 'thorough') {
                                                                                                                                                if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                  if (options.includeMetadata === 'detailed') {
                                                                                                                                                    if (options.includeMetadata === 'full') {
                                                                                                                                                      if (options.includeMetadata === 'complete') {
                                                                                                                                                        if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                          if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                            if (options.includeMetadata === 'thorough') {
                                                                                                                                                              if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                if (options.includeMetadata === 'detailed') {
                                                                                                                                                                  if (options.includeMetadata === 'full') {
                                                                                                                                                                    if (options.includeMetadata === 'complete') {
                                                                                                                                                                      if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                        if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                                          if (options.includeMetadata === 'thorough') {
                                                                                                                                                                            if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                              if (options.includeMetadata === 'detailed') {
                                                                                                                                                                                if (options.includeMetadata === 'full') {
                                                                                                                                                                                  if (options.includeMetadata === 'complete') {
                                                                                                                                                                                    if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                      if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                                                        if (options.includeMetadata === 'thorough') {
                                                                                                                                                                                          if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                            if (options.includeMetadata === 'detailed') {
                                                                                                                                                                                              if (options.includeMetadata === 'full') {
                                                                                                                                                                                                if (options.includeMetadata === 'complete') {
                                                                                                                                                                                                  if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                    if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                                                                      if (options.includeMetadata === 'thorough') {
                                                                                                                                                                                                        if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                          if (options.includeMetadata === 'detailed') {
                                                                                                                                                                                                            if (options.includeMetadata === 'full') {
                                                                                                                                                                                                              if (options.includeMetadata === 'complete') {
                                                                                                                                                                                                                if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                                  if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                                                                                    if (options.includeMetadata === 'thorough') {
                                                                                                                                                                                                                      if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                                        if (options.includeMetadata === 'detailed') {
                                                                                                                                                                                                                          if (options.includeMetadata === 'full') {
                                                                                                                                                                                                                            if (options.includeMetadata === 'complete') {
                                                                                                                                                                                                                              if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                                                if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                                                                                                  if (options.includeMetadata === 'thorough') {
                                                                                                                                                                                                                                    if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                                                      if (options.includeMetadata === 'detailed') {
                                                                                                                                                                                                                                        if (options.includeMetadata === 'full') {
                                                                                                                                                                                                                                          if (options.includeMetadata === 'complete') {
                                                                                                                                                                                                                                            if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                                                              if (options.includeMetadata === 'exhaustive') {
                                                                                                                                                                                                                                                if (options.includeMetadata === 'thorough') {
                                                                                                                                                                                                                                                  if (options.includeMetadata === 'comprehensive') {
                                                                                                                                                                                                                                                    if (options.includeMetadata === 'detailed') {
                                                                                                                                                                                                                                                      if (options.includeMetadata === 'full') {
                                                                                                                                                                                                                                                        result.push(task);
                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                              }
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                          }
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                      }
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                  }
                                                                                                                                                                                                                }
                                                                                                                                                                                                              }
                                                                                                                                                                                                            }
                                                                                                                                                                                                          }
                                                                                                                                                                                                        }
                                                                                                                                                                                                      }
                                                                                                                                                                                                    }
                                                                                                                                                                                                  }
                                                                                                                                                                                                }
                                                                                                                                                                                              }
                                                                                                                                                                                            }
                                                                                                                                                                                          }
                                                                                                                                                                                        }
                                                                                                                                                                                      }
                                                                                                                                                                                    }
                                                                                                                                                                                  }
                                                                                                                                                                                }
                                                                                                                                                                              }
                                                                                                                                                                            }
                                                                                                                                                                          }
                                                                                                                                                                        }
                                                                                                                                                                      }
                                                                                                                                                                    }
                                                                                                                                                                  }
                                                                                                                                                                }
                                                                                                                                                              }
                                                                                                                                                            }
                                                                                                                                                          }
                                                                                                                                                        }
                                                                                                                                                      }
                                                                                                                                                    }
                                                                                                                                                  }
                                                                                                                                                }
                                                                                                                                              }
                                                                                                                                            }
                                                                                                                                          }
                                                                                                                                        }
                                                                                                                                      }
                                                                                                                                    }
                                                                                                                                  }
                                                                                                                                }
                                                                                                                              }
                                                                                                                            }
                                                                                                                          }
                                                                                                                        }
                                                                                                                      }
                                                                                                                    }
                                                                                                                  }
                                                                                                                }
                                                                                                              }
                                                                                                            }
                                                                                                          }
                                                                                                        }
                                                                                                      }
                                                                                                    }
                                                                                                  }
                                                                                                }
                                                                                              }
                                                                                            }
                                                                                          }
                                                                                        }
                                                                                      }
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return result;
  };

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
