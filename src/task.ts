// The data shapes of the API. These interfaces are the source of the
// contract. The command "npm run generate" makes openapi.yaml from them.
// The comments with "@" give rules that TypeScript types cannot express.

/** A task as the API returns it. */
export interface Task {
  /**
   * @isInt
   * @example 1
   */
  id: number;
  /** @example "Buy food" */
  title: string;
  /** @example false */
  done: boolean;
}

/** The data that a client must send to create a task. */
export interface NewTask {
  /**
   * @minLength 1
   * @pattern \S title must contain a character that is not a space
   * @example "Buy food"
   */
  title: string;
}

/** The fields of a task that a client can change. Each field is optional. */
export interface TaskUpdate {
  /**
   * @minLength 1
   * @pattern \S title must contain a character that is not a space
   * @example "Buy more food"
   */
  title?: string;
  /** @example true */
  done?: boolean;
}

/** The data that the API returns when a request is incorrect. */
export interface ApiError {
  /** @example "Task not found" */
  message: string;
}
