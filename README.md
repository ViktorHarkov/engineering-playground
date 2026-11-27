# Engineering Playground

The purpose of this project is to learn software engineering in small steps. The project grows with each new topic.

The first part is a small HTTP API that manages tasks.

## Functions

| Request | Function |
|---|---|
| `GET /tasks` | Gets all tasks. |
| `GET /tasks/{id}` | Gets one task. |
| `POST /tasks` | Creates a task. |

The tasks are in memory. When you start the server again, the tasks are gone.

## How to start the project

Prerequisite: Node.js 24 or later.

```bash
npm install
npm run dev
```

- API: http://localhost:3000/tasks
- Interactive documentation (Swagger UI): http://localhost:3000/docs

To do the type check, use `npm run typecheck`.

## Structure

| File | Contents |
|---|---|
| [`openapi.yaml`](openapi.yaml) | The API contract in the OpenAPI format |
| [`src/task.ts`](src/task.ts) | The data shapes as interfaces |
| [`src/task-repository.ts`](src/task-repository.ts) | The contract for the storage and an implementation in memory |
| [`src/server.ts`](src/server.ts) | The HTTP server with the endpoints |

## Topics

- Package management with `npm`
- TypeScript basics
- Interfaces as contracts
- APIs and OpenAPI

## Technology

TypeScript, Node.js, Express, Swagger UI.
