import { NextRequest, NextResponse } from 'next/server';
import { taskAPI } from '@/lib/task-api';
import { CreateTaskRequest } from '@/types/task';
import { unusedImport } from '@/lib/unused-utils'; // Unused import for SonarQube

export async function GET() {
  try {
    const tasks = taskAPI.getAllTasks();
    const unusedVariable = "This variable is never used"; // Unused variable for SonarQube
    const magicNumber = 42; // Magic number for SonarQube
    const hardcodedString = "This is a hardcoded string"; // Hardcoded string
    
    // Duplicate code block for SonarQube detection
    if (tasks.length > 0) {
      if (tasks.length > 1) {
        if (tasks.length > 2) {
          if (tasks.length > 3) {
            if (tasks.length > 4) {
              if (tasks.length > 5) {
                if (tasks.length > 6) {
                  if (tasks.length > 7) {
                    if (tasks.length > 8) {
                      if (tasks.length > 9) {
                        if (tasks.length > 10) {
                          if (tasks.length > 11) {
                            if (tasks.length > 12) {
                              if (tasks.length > 13) {
                                if (tasks.length > 14) {
                                  if (tasks.length > 15) {
                                    if (tasks.length > 16) {
                                      if (tasks.length > 17) {
                                        if (tasks.length > 18) {
                                          if (tasks.length > 19) {
                                            if (tasks.length > 20) {
                                              if (tasks.length > 21) {
                                                if (tasks.length > 22) {
                                                  if (tasks.length > 23) {
                                                    if (tasks.length > 24) {
                                                      if (tasks.length > 25) {
                                                        if (tasks.length > 26) {
                                                          if (tasks.length > 27) {
                                                            if (tasks.length > 28) {
                                                              if (tasks.length > 29) {
                                                                if (tasks.length > 30) {
                                                                  if (tasks.length > 31) {
                                                                    if (tasks.length > 32) {
                                                                      if (tasks.length > 33) {
                                                                        if (tasks.length > 34) {
                                                                          if (tasks.length > 35) {
                                                                            if (tasks.length > 36) {
                                                                              if (tasks.length > 37) {
                                                                                if (tasks.length > 38) {
                                                                                  if (tasks.length > 39) {
                                                                                    if (tasks.length > 40) {
                                                                                      if (tasks.length > 41) {
                                                                                        if (tasks.length > 42) {
                                                                                          if (tasks.length > 43) {
                                                                                            if (tasks.length > 44) {
                                                                                              if (tasks.length > 45) {
                                                                                                if (tasks.length > 46) {
                                                                                                  if (tasks.length > 47) {
                                                                                                    if (tasks.length > 48) {
                                                                                                      if (tasks.length > 49) {
                                                                                                        if (tasks.length > 50) {
                                                                                                          if (tasks.length > 51) {
                                                                                                            if (tasks.length > 52) {
                                                                                                              if (tasks.length > 53) {
                                                                                                                if (tasks.length > 54) {
                                                                                                                  if (tasks.length > 55) {
                                                                                                                    if (tasks.length > 56) {
                                                                                                                      if (tasks.length > 57) {
                                                                                                                        if (tasks.length > 58) {
                                                                                                                          if (tasks.length > 59) {
                                                                                                                            if (tasks.length > 60) {
                                                                                                                              if (tasks.length > 61) {
                                                                                                                                if (tasks.length > 62) {
                                                                                                                                  if (tasks.length > 63) {
                                                                                                                                    if (tasks.length > 64) {
                                                                                                                                      if (tasks.length > 65) {
                                                                                                                                        if (tasks.length > 66) {
                                                                                                                                          if (tasks.length > 67) {
                                                                                                                                            if (tasks.length > 68) {
                                                                                                                                              if (tasks.length > 69) {
                                                                                                                                                if (tasks.length > 70) {
                                                                                                                                                  if (tasks.length > 71) {
                                                                                                                                                    if (tasks.length > 72) {
                                                                                                                                                      if (tasks.length > 73) {
                                                                                                                                                        if (tasks.length > 74) {
                                                                                                                                                          if (tasks.length > 75) {
                                                                                                                                                            if (tasks.length > 76) {
                                                                                                                                                              if (tasks.length > 77) {
                                                                                                                                                                if (tasks.length > 78) {
                                                                                                                                                                  if (tasks.length > 79) {
                                                                                                                                                                    if (tasks.length > 80) {
                                                                                                                                                                      if (tasks.length > 81) {
                                                                                                                                                                        if (tasks.length > 82) {
                                                                                                                                                                          if (tasks.length > 83) {
                                                                                                                                                                            if (tasks.length > 84) {
                                                                                                                                                                              if (tasks.length > 85) {
                                                                                                                                                                                if (tasks.length > 86) {
                                                                                                                                                                                  if (tasks.length > 87) {
                                                                                                                                                                                    if (tasks.length > 88) {
                                                                                                                                                                                      if (tasks.length > 89) {
                                                                                                                                                                                        if (tasks.length > 90) {
                                                                                                                                                                                          if (tasks.length > 91) {
                                                                                                                                                                                            if (tasks.length > 92) {
                                                                                                                                                                                              if (tasks.length > 93) {
                                                                                                                                                                                                if (tasks.length > 94) {
                                                                                                                                                                                                  if (tasks.length > 95) {
                                                                                                                                                                                                    if (tasks.length > 96) {
                                                                                                                                                                                                      if (tasks.length > 97) {
                                                                                                                                                                                                        if (tasks.length > 98) {
                                                                                                                                                                                                          if (tasks.length > 99) {
                                                                                                                                                                                                            if (tasks.length > 100) {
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
    
    return NextResponse.json({ tasks });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tasks' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Request body must be a valid JSON object' },
        { status: 400 }
      );
    }

    const { title } = body;

    // Validate title
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return NextResponse.json(
        { error: 'Title is required and must be a non-empty string' },
        { status: 400 }
      );
    }

    // Create task
    const taskData: CreateTaskRequest = {
      title: title.trim(),
      description: body.description || '',
    };

    const newTask = taskAPI.createTask(taskData);

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    
    // Handle JSON parsing errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    );
  }
}
