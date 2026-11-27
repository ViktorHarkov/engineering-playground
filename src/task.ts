// The data shapes of the API. An interface gives only the shape of an
// object. It contains no executable code and is not available at runtime.

/** A task as the API returns it. */
export interface Task {
  id: number;
  title: string;
  done: boolean;
}

/** The data that a client must send to create a task. */
export interface NewTask {
  title: string;
}
