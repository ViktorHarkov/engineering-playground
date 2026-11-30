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

The project uses the spec-first procedure. The file `openapi.yaml` is the source of the data shapes.

1. Change `openapi.yaml`.
2. Run `npm run generate`. This command makes `src/generated/api.ts` again.
3. Run `npm run typecheck`. The type check shows the code that does not agree with the new contract.

Do not change `src/generated/api.ts` manually.

## The other procedure: code-first

The branch [`code-first`](https://github.com/ViktorHarkov/engineering-playground/tree/code-first) contains the same API with the opposite procedure. There, the TypeScript interfaces and a controller are the source, and a tool generates `openapi.yaml` from them.

To see the differences, use the [comparison of the two branches](https://github.com/ViktorHarkov/engineering-playground/compare/main...code-first).

## Structure

| File | Contents |
|---|---|
| [`openapi.yaml`](openapi.yaml) | The API contract in the OpenAPI format |
| [`src/generated/api.ts`](src/generated/api.ts) | The types that a tool generates from `openapi.yaml` |
| [`src/task.ts`](src/task.ts) | The data shapes, with short names for the generated types |
| [`src/task-repository.ts`](src/task-repository.ts) | The contract for the storage and an implementation in memory |
| [`src/server.ts`](src/server.ts) | The HTTP server with the endpoints |

## Topics

- Package management with `npm`
- TypeScript basics
- Interfaces as contracts
- APIs and OpenAPI
- Spec-first: generated types from the OpenAPI file

## Technology

TypeScript, Node.js, Express, Swagger UI, openapi-typescript.
