import { readFileSync } from "node:fs";
import { join } from "node:path";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { parse } from "yaml";
import { InMemoryTaskRepository } from "./task-repository.ts";
import type { ApiError, TaskUpdate } from "./task.ts";
import type { TaskRepository } from "./task-repository.ts";

const app = express();
app.use(express.json()); // reads JSON from the request body into req.body

// The variable has the type of the interface, not of the class. Thus the
// code below operates with each implementation of TaskRepository.
const tasks: TaskRepository = new InMemoryTaskRepository();

app.get("/tasks", (_req, res) => {
  res.json(tasks.findAll());
});

app.get("/tasks/:id", (req, res) => {
  const task = tasks.findById(Number(req.params.id));
  if (!task) {
    const error: ApiError = { message: "Task not found" };
    res.status(404).json(error);
    return;
  }
  res.json(task);
});

app.post("/tasks", (req, res) => {
  // Do not trust external data. Examine the data before you use it.
  const title: unknown = req.body?.title;
  if (typeof title !== "string" || title.trim() === "") {
    const error: ApiError = { message: "title must be a text that is not empty" };
    res.status(400).json(error);
    return;
  }
  res.status(201).json(tasks.create({ title: title.trim() }));
});

app.patch("/tasks/:id", (req, res) => {
  const title: unknown = req.body?.title;
  const done: unknown = req.body?.done;

  // Build the changes from the fields that are present and correct.
  const changes: TaskUpdate = {};
  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      const error: ApiError = { message: "title must be a text that is not empty" };
      res.status(400).json(error);
      return;
    }
    changes.title = title.trim();
  }
  if (done !== undefined) {
    if (typeof done !== "boolean") {
      const error: ApiError = { message: "done must be true or false" };
      res.status(400).json(error);
      return;
    }
    changes.done = done;
  }
  if (title === undefined && done === undefined) {
    const error: ApiError = { message: "Send title, done, or the two fields" };
    res.status(400).json(error);
    return;
  }

  const task = tasks.update(Number(req.params.id), changes);
  if (!task) {
    const error: ApiError = { message: "Task not found" };
    res.status(404).json(error);
    return;
  }
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const deleted = tasks.delete(Number(req.params.id));
  if (!deleted) {
    const error: ApiError = { message: "Task not found" };
    res.status(404).json(error);
    return;
  }
  res.status(204).end(); // 204 = successful, and the response has no data
});

// Load the contract from openapi.yaml and show it as documentation at /docs.
const specPath = join(import.meta.dirname, "..", "openapi.yaml");
const openApiSpec = parse(readFileSync(specPath, "utf8"));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

const port = 3000;
app.listen(port, () => {
  console.log(`API:        http://localhost:${port}/tasks`);
  console.log(`Swagger UI: http://localhost:${port}/docs`);
});
