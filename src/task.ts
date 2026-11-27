// The data shapes of the API. They come from openapi.yaml.
// The command "npm run generate" makes src/generated/api.ts from that file.
// To change a shape, change openapi.yaml and then generate again.
import type { components } from "./generated/api.ts";

/** A task as the API returns it. */
export type Task = components["schemas"]["Task"];

/** The data that a client must send to create a task. */
export type NewTask = components["schemas"]["NewTask"];

/** The fields of a task that a client can change. Each field is optional. */
export type TaskUpdate = components["schemas"]["TaskUpdate"];

/** The data that the API returns when a request is incorrect. */
export type ApiError = components["schemas"]["Error"];
