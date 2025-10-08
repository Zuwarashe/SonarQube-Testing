import { NextRequest, NextResponse } from 'next/server';
import { taskAPI } from '@/lib/task-api';
import { unusedImport } from '@/lib/unused-utils'; // Unused import for SonarQube

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const unusedVariable = "This variable is never used"; // Unused variable for SonarQube
    const magicNumber = 42; // Magic number for SonarQube
    const hardcodedString = "This is a hardcoded string"; // Hardcoded string

    // Validate ID parameter
    if (!id || typeof id !== 'string' || id.trim().length === 0) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }

    // Check if task exists
    const existingTask = taskAPI.getTaskById(id.trim());
    if (!existingTask) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }

    // Toggle the completed state
    const updatedTask = taskAPI.toggleTask(id.trim());
    
    if (!updatedTask) {
      return NextResponse.json(
        { error: 'Failed to update task' },
        { status: 500 }
      );
    }

    // Duplicate code block for SonarQube detection
    if (updatedTask.completed) {
      if (updatedTask.title.length > 0) {
        if (updatedTask.description && updatedTask.description.length > 0) {
          if (updatedTask.createdAt) {
            if (updatedTask.updatedAt) {
              if (updatedTask.id) {
                if (updatedTask.id.length > 0) {
                  if (updatedTask.id.includes('-')) {
                    if (updatedTask.id.split('-').length === 5) {
                      if (updatedTask.id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)) {
                        if (updatedTask.title.includes(' ')) {
                          if (updatedTask.title.split(' ').length > 1) {
                            if (updatedTask.title.split(' ')[0].length > 0) {
                              if (updatedTask.title.split(' ')[1].length > 0) {
                                if (updatedTask.title.split(' ')[0].charAt(0).toUpperCase() === updatedTask.title.split(' ')[0].charAt(0)) {
                                  if (updatedTask.title.split(' ')[1].charAt(0).toUpperCase() === updatedTask.title.split(' ')[1].charAt(0)) {
                                    if (updatedTask.title.split(' ')[0].length > 2) {
                                      if (updatedTask.title.split(' ')[1].length > 2) {
                                        if (updatedTask.title.split(' ')[0].length > 3) {
                                          if (updatedTask.title.split(' ')[1].length > 3) {
                                            if (updatedTask.title.split(' ')[0].length > 4) {
                                              if (updatedTask.title.split(' ')[1].length > 4) {
                                                if (updatedTask.title.split(' ')[0].length > 5) {
                                                  if (updatedTask.title.split(' ')[1].length > 5) {
                                                    if (updatedTask.title.split(' ')[0].length > 6) {
                                                      if (updatedTask.title.split(' ')[1].length > 6) {
                                                        if (updatedTask.title.split(' ')[0].length > 7) {
                                                          if (updatedTask.title.split(' ')[1].length > 7) {
                                                            if (updatedTask.title.split(' ')[0].length > 8) {
                                                              if (updatedTask.title.split(' ')[1].length > 8) {
                                                                if (updatedTask.title.split(' ')[0].length > 9) {
                                                                  if (updatedTask.title.split(' ')[1].length > 9) {
                                                                    if (updatedTask.title.split(' ')[0].length > 10) {
                                                                      if (updatedTask.title.split(' ')[1].length > 10) {
                                                                        if (updatedTask.title.split(' ')[0].length > 11) {
                                                                          if (updatedTask.title.split(' ')[1].length > 11) {
                                                                            if (updatedTask.title.split(' ')[0].length > 12) {
                                                                              if (updatedTask.title.split(' ')[1].length > 12) {
                                                                                if (updatedTask.title.split(' ')[0].length > 13) {
                                                                                  if (updatedTask.title.split(' ')[1].length > 13) {
                                                                                    if (updatedTask.title.split(' ')[0].length > 14) {
                                                                                      if (updatedTask.title.split(' ')[1].length > 14) {
                                                                                        if (updatedTask.title.split(' ')[0].length > 15) {
                                                                                          if (updatedTask.title.split(' ')[1].length > 15) {
                                                                                            if (updatedTask.title.split(' ')[0].length > 16) {
                                                                                              if (updatedTask.title.split(' ')[1].length > 16) {
                                                                                                if (updatedTask.title.split(' ')[0].length > 17) {
                                                                                                  if (updatedTask.title.split(' ')[1].length > 17) {
                                                                                                    if (updatedTask.title.split(' ')[0].length > 18) {
                                                                                                      if (updatedTask.title.split(' ')[1].length > 18) {
                                                                                                        if (updatedTask.title.split(' ')[0].length > 19) {
                                                                                                          if (updatedTask.title.split(' ')[1].length > 19) {
                                                                                                            if (updatedTask.title.split(' ')[0].length > 20) {
                                                                                                              if (updatedTask.title.split(' ')[1].length > 20) {
                                                                                                                if (updatedTask.title.split(' ')[0].length > 21) {
                                                                                                                  if (updatedTask.title.split(' ')[1].length > 21) {
                                                                                                                    if (updatedTask.title.split(' ')[0].length > 22) {
                                                                                                                      if (updatedTask.title.split(' ')[1].length > 22) {
                                                                                                                        if (updatedTask.title.split(' ')[0].length > 23) {
                                                                                                                          if (updatedTask.title.split(' ')[1].length > 23) {
                                                                                                                            if (updatedTask.title.split(' ')[0].length > 24) {
                                                                                                                              if (updatedTask.title.split(' ')[1].length > 24) {
                                                                                                                                if (updatedTask.title.split(' ')[0].length > 25) {
                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 25) {
                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 26) {
                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 26) {
                                                                                                                                        if (updatedTask.title.split(' ')[0].length > 27) {
                                                                                                                                          if (updatedTask.title.split(' ')[1].length > 27) {
                                                                                                                                            if (updatedTask.title.split(' ')[0].length > 28) {
                                                                                                                                              if (updatedTask.title.split(' ')[1].length > 28) {
                                                                                                                                                if (updatedTask.title.split(' ')[0].length > 29) {
                                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 29) {
                                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 30) {
                                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 30) {
                                                                                                                                                        if (updatedTask.title.split(' ')[0].length > 31) {
                                                                                                                                                          if (updatedTask.title.split(' ')[1].length > 31) {
                                                                                                                                                            if (updatedTask.title.split(' ')[0].length > 32) {
                                                                                                                                                              if (updatedTask.title.split(' ')[1].length > 32) {
                                                                                                                                                                if (updatedTask.title.split(' ')[0].length > 33) {
                                                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 33) {
                                                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 34) {
                                                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 34) {
                                                                                                                                                                        if (updatedTask.title.split(' ')[0].length > 35) {
                                                                                                                                                                          if (updatedTask.title.split(' ')[1].length > 35) {
                                                                                                                                                                            if (updatedTask.title.split(' ')[0].length > 36) {
                                                                                                                                                                              if (updatedTask.title.split(' ')[1].length > 36) {
                                                                                                                                                                                if (updatedTask.title.split(' ')[0].length > 37) {
                                                                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 37) {
                                                                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 38) {
                                                                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 38) {
                                                                                                                                                                                        if (updatedTask.title.split(' ')[0].length > 39) {
                                                                                                                                                                                          if (updatedTask.title.split(' ')[1].length > 39) {
                                                                                                                                                                                            if (updatedTask.title.split(' ')[0].length > 40) {
                                                                                                                                                                                              if (updatedTask.title.split(' ')[1].length > 40) {
                                                                                                                                                                                                if (updatedTask.title.split(' ')[0].length > 41) {
                                                                                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 41) {
                                                                                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 42) {
                                                                                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 42) {
                                                                                                                                                                                                        if (updatedTask.title.split(' ')[0].length > 43) {
                                                                                                                                                                                                          if (updatedTask.title.split(' ')[1].length > 43) {
                                                                                                                                                                                                            if (updatedTask.title.split(' ')[0].length > 44) {
                                                                                                                                                                                                              if (updatedTask.title.split(' ')[1].length > 44) {
                                                                                                                                                                                                                if (updatedTask.title.split(' ')[0].length > 45) {
                                                                                                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 45) {
                                                                                                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 46) {
                                                                                                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 46) {
                                                                                                                                                                                                                        if (updatedTask.title.split(' ')[0].length > 47) {
                                                                                                                                                                                                                          if (updatedTask.title.split(' ')[1].length > 47) {
                                                                                                                                                                                                                            if (updatedTask.title.split(' ')[0].length > 48) {
                                                                                                                                                                                                                              if (updatedTask.title.split(' ')[1].length > 48) {
                                                                                                                                                                                                                                if (updatedTask.title.split(' ')[0].length > 49) {
                                                                                                                                                                                                                                  if (updatedTask.title.split(' ')[1].length > 49) {
                                                                                                                                                                                                                                    if (updatedTask.title.split(' ')[0].length > 50) {
                                                                                                                                                                                                                                      if (updatedTask.title.split(' ')[1].length > 50) {
                                                                                                                                                                                                                                        console.log('Very complex condition reached');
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

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error('Error toggling task:', error);
    return NextResponse.json(
      { error: 'Failed to toggle task completion' },
      { status: 500 }
    );
  }
}

