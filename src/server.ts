import { readFileSync } from "node:fs";
import { join } from "node:path";
import express from "express";
import type { ErrorRequestHandler } from "express";
import swaggerUi from "swagger-ui-express";
import { ValidateError } from "tsoa";
import { parse } from "yaml";
import { BadRequestError, NotFoundError } from "./errors.ts";
import { RegisterRoutes } from "./generated/routes.ts";
import type { ApiError } from "./task.ts";

const app = express();
app.use(express.json()); // reads JSON from the request body into req.body

// The generated code attaches each method of the controller to its path.
// It also examines the data of each request against the interfaces.
RegisterRoutes(app);

// The generated contract, shown as documentation at /docs.
const specPath = join(import.meta.dirname, "..", "openapi.yaml");
const openApiSpec = parse(readFileSync(specPath, "utf8"));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

// The error handler. Express calls it when a controller or the generated
// code throws an error. It changes the error into a response.
const handleError: ErrorRequestHandler = (err, _req, res, next) => {
  let status: number;
  let message: string;

  if (err instanceof ValidateError) {
    // The generated code found data that does not agree with an interface.
    status = 400;
    message = Object.entries(err.fields)
      .map(([field, problem]) => `${field}: ${problem.message}`)
      .join("; ");
  } else if (err instanceof BadRequestError) {
    status = 400;
    message = err.message;
  } else if (err instanceof NotFoundError) {
    status = 404;
    message = err.message;
  } else {
    next(err); // an error that this handler does not know
    return;
  }

  const error: ApiError = { message };
  res.status(status).json(error);
};
app.use(handleError);

const port = 3000;
app.listen(port, () => {
  console.log(`API:        http://localhost:${port}/tasks`);
  console.log(`Swagger UI: http://localhost:${port}/docs`);
});
