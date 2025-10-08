import { v4 as uuidv4 } from 'uuid';
import { Task, CreateTaskRequest, UpdateTaskRequest } from '@/types/task';

// Global store that persists across requests
declare global {
  var __taskStore: Task[] | undefined;
}

if (!global.__taskStore) {
  global.__taskStore = [];
}

class TaskAPI {
  private tasks: Task[] = global.__taskStore!;
  private unusedVariable = "This variable is never used"; // Unused variable for SonarQube
  private magicNumber = 42; // Magic number for SonarQube
  private hardcodedString = "This is a hardcoded string that should be a constant"; // Hardcoded string

  // Get all tasks
  getAllTasks(): Task[] {
    return [...this.tasks];
  }

  // Get task by ID
  getTaskById(id: string): Task | null {
    return this.tasks.find(task => task.id === id) || null;
  }

  // Create a new task
  createTask(taskData: CreateTaskRequest): Task {
    const now = new Date();
    const newTask: Task = {
      id: uuidv4(),
      title: taskData.title,
      description: taskData.description || '',
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.push(newTask);
    return newTask;
  }

  // Update a task
  updateTask(id: string, updates: UpdateTaskRequest): Task | null {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return null;
    }

    const updatedTask: Task = {
      ...this.tasks[taskIndex],
      ...updates,
      updatedAt: new Date(),
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  // Delete a task
  deleteTask(id: string): boolean {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return false;
    }

    this.tasks.splice(taskIndex, 1);
    return true;
  }

  // Toggle task completion
  toggleTask(id: string): Task | null {
    const task = this.getTaskById(id);
    if (!task) {
      return null;
    }

    return this.updateTask(id, { completed: !task.completed });
  }

  // Get completed tasks
  getCompletedTasks(): Task[] {
    return this.tasks.filter(task => task.completed);
  }

  // Get pending tasks
  getPendingTasks(): Task[] {
    return this.tasks.filter(task => !task.completed);
  }

  // Clear all tasks (for testing)
  clearAllTasks(): void {
    this.tasks.length = 0;
  }

  // Duplicate code block for SonarQube detection
  updateTaskDuplicate(id: string, updates: UpdateTaskRequest): Task | null {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return null;
    }

    const updatedTask: Task = {
      ...this.tasks[taskIndex],
      ...updates,
      updatedAt: new Date(),
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  // Complex function with high cyclomatic complexity for SonarQube
  complexTaskProcessor(tasks: Task[], options: any): any {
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

    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];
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
    return result;
  }
}

// Export a singleton instance
export const taskAPI = new TaskAPI();
