// Errors that a controller can throw. The error handler in server.ts
// changes each error into an HTTP response with the applicable status code.

/** The request is incorrect. Status code 400. */
export class BadRequestError extends Error {}

/** The item does not exist. Status code 404. */
export class NotFoundError extends Error {}
