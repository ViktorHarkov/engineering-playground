# Engineering Playground

The purpose of this project is to learn software engineering in small steps. The project grows with each new topic.

The first part is a small HTTP API that manages tasks.

## Functions

| Request | Function |
|---|---|
| `GET /tasks` | Gets all tasks. |
| `GET /tasks/{id}` | Gets one task. |
| `POST /tasks` | Creates a task. |
| `PATCH /tasks/{id}` | Changes the title or the status of a task. |
| `DELETE /tasks/{id}` | Deletes a task. |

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

## How to change the API

This branch uses the code-first procedure. The TypeScript code is the source of the contract. The branch `main` shows the opposite procedure (spec-first) for the same API.

1. Change the interfaces in `src/task.ts` or the controller in `src/task-controller.ts`.
2. Run `npm run generate`. This command makes `openapi.yaml` and `src/generated/routes.ts` again.
3. Run `npm run typecheck`.

Do not change `openapi.yaml` or `src/generated/routes.ts` manually.

Note: The generator `tsoa` has the version `7.0.0-rc.0`. This is a release candidate, not a final release. It is the version that `npm` installs by default at this time.

## Structure

| File | Contents |
|---|---|
| [`src/task.ts`](src/task.ts) | The data shapes as interfaces. They are the source of the contract. |
| [`src/task-controller.ts`](src/task-controller.ts) | The endpoints as methods of a class, with decorators for the path and the status codes |
| [`src/task-repository.ts`](src/task-repository.ts) | The contract for the storage and an implementation in memory |
| [`src/errors.ts`](src/errors.ts) | The errors that a controller can throw |
| [`src/server.ts`](src/server.ts) | The HTTP server and the error handler |
| [`openapi.yaml`](openapi.yaml) | The API contract. A tool generates it from the code. |
| [`src/generated/routes.ts`](src/generated/routes.ts) | The routes and the input checks. A tool generates them from the code. |
| [`tsoa.json`](tsoa.json) | The configuration of the generator |

## Topics

- Package management with `npm`
- TypeScript basics
- Interfaces as contracts
- APIs and OpenAPI
- Code-first: a generated OpenAPI file from interfaces and a controller

## Technology

TypeScript, Node.js, Express, Swagger UI, tsoa.
