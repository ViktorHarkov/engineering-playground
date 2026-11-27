import { readFileSync } from "node:fs";
import { join } from "node:path";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { parse } from "yaml";
import { InMemoryTaskRepository } from "./task-repository.ts";
import type { ApiError } from "./task.ts";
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

// Load the contract from openapi.yaml and show it as documentation at /docs.
const specPath = join(import.meta.dirname, "..", "openapi.yaml");
const openApiSpec = parse(readFileSync(specPath, "utf8"));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

const port = 3000;
app.listen(port, () => {
  console.log(`API:        http://localhost:${port}/tasks`);
  console.log(`Swagger UI: http://localhost:${port}/docs`);
});
