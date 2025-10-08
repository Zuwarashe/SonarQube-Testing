# Task Manager - Next.js App

A minimal Next.js application with TypeScript, Jest, ESLint, and Prettier configured, featuring an in-memory task management API.

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript support
- ✅ Jest testing framework
- ✅ ESLint + Prettier configuration
- ✅ In-memory task management API
- ✅ RESTful API endpoints (GET, POST, PATCH)
- ✅ Frontend-backend integration
- ✅ Responsive UI with modern design
- ✅ Task filtering (All, Pending, Completed)
- ✅ Real-time task management
- ✅ Loading states and error handling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run Jest in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── tasks/         # Tasks API endpoint
│   │       ├── route.ts  # GET /api/tasks, POST /api/tasks
│   │       └── [id]/     # Dynamic task routes
│   │           └── route.ts # PATCH /api/tasks/:id
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── page.module.css    # Page styles
├── lib/                   # Utility libraries
│   ├── task-api.ts        # In-memory task API
│   └── api-client.ts     # API client for HTTP requests
├── types/                 # TypeScript type definitions
│   └── task.ts           # Task-related types
├── __tests__/            # Test files
│   ├── api/              # API route tests
│   │   ├── tasks.test.ts # GET/POST /api/tasks tests
│   │   └── tasks-id.test.ts # PATCH /api/tasks/:id tests
│   ├── lib/              # Library tests
│   │   └── api-client.test.ts # API client tests
│   └── task-api.test.ts  # Task API tests
└── ...config files
```

## Task API

The application includes a simple in-memory task management API with the following methods:

- `getAllTasks()` - Get all tasks
- `getTaskById(id)` - Get task by ID
- `createTask(taskData)` - Create new task
- `updateTask(id, updates)` - Update task
- `deleteTask(id)` - Delete task
- `toggleTask(id)` - Toggle task completion
- `getCompletedTasks()` - Get completed tasks
- `getPendingTasks()` - Get pending tasks

## API Routes

### GET /api/tasks
Returns all tasks from the in-memory store.

**Response:**
```json
{
  "tasks": [
    {
      "id": "uuid-string",
      "title": "Task title",
      "description": "Task description",
      "completed": false,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  ]
}
```

**Error Response:**
```json
{
  "error": "Failed to fetch tasks"
}
```

### POST /api/tasks
Creates a new task in the in-memory store.

**Request Body:**
```json
{
  "title": "Task title",
  "description": "Task description (optional)"
}
```

**Success Response (201):**
```json
{
  "id": "uuid-string",
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

**Error Responses (400):**
```json
{
  "error": "Title is required and must be a non-empty string"
}
```

```json
{
  "error": "Request body must be a valid JSON object"
}
```

```json
{
  "error": "Invalid JSON in request body"
}
```

**Error Response (500):**
```json
{
  "error": "Failed to create task"
}
```

### PATCH /api/tasks/:id
Toggles the completed state of a task.

**URL Parameters:**
- `id` - Task ID (UUID string)

**Success Response (200):**
```json
{
  "id": "uuid-string",
  "title": "Task title",
  "description": "Task description",
  "completed": true,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

**Error Responses (400):**
```json
{
  "error": "Task ID is required"
}
```

**Error Response (404):**
```json
{
  "error": "Task not found"
}
```

**Error Response (500):**
```json
{
  "error": "Failed to toggle task completion"
}
```

## Testing

Run tests with:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

### Testing Stack
- **Jest** - Testing framework with ts-jest for TypeScript support
- **@testing-library/react** - React component testing utilities
- **@testing-library/jest-dom** - Custom Jest matchers for DOM testing
- **@testing-library/user-event** - User interaction simulation
- **Coverage reporting** - 80% threshold for branches, functions, lines, and statements

## Code Quality

- **ESLint**: Configured with TypeScript rules and Prettier integration
- **Prettier**: Consistent code formatting
- **TypeScript**: Full type safety

## Styling

The app uses CSS modules for styling with a modern, responsive design featuring:
- Gradient background
- Card-based layout
- Pink accent color (#FF1DCF)
- Mobile-responsive design
- Smooth transitions and hover effects
