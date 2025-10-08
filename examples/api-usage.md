# API Usage Examples

## Creating a Task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Next.js", "description": "Study Next.js API routes"}'
```

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Learn Next.js",
  "description": "Study Next.js API routes",
  "completed": false,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

## Fetching All Tasks

```bash
curl http://localhost:3000/api/tasks
```

**Response:**
```json
{
  "tasks": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Learn Next.js",
      "description": "Study Next.js API routes",
      "completed": false,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  ]
}
```

## Error Examples

### Missing Title
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"description": "No title provided"}'
```

**Response (400):**
```json
{
  "error": "Title is required and must be a non-empty string"
}
```

### Empty Title
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": ""}'
```

**Response (400):**
```json
{
  "error": "Title is required and must be a non-empty string"
}
```

### Invalid JSON
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d 'invalid json'
```

**Response (400):**
```json
{
  "error": "Invalid JSON in request body"
}
```

## Toggling Task Completion

```bash
curl -X PATCH http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Learn Next.js",
  "description": "Study Next.js API routes",
  "completed": true,
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

## Error Examples for PATCH

### Task Not Found
```bash
curl -X PATCH http://localhost:3000/api/tasks/non-existent-id
```

**Response (404):**
```json
{
  "error": "Task not found"
}
```

### Missing Task ID
```bash
curl -X PATCH http://localhost:3000/api/tasks/
```

**Response (400):**
```json
{
  "error": "Task ID is required"
}
```
