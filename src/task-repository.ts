import type { NewTask, Task, TaskUpdate } from "./task.ts";

// The interface is a contract. It specifies WHAT a task storage must do,
// but not HOW. The server knows only this contract.
export interface TaskRepository {
  findAll(): Task[];
  findById(id: number): Task | undefined;
  create(newTask: NewTask): Task;
  /** Returns the changed task, or undefined if the task does not exist. */
  update(id: number, changes: TaskUpdate): Task | undefined;
  /** Returns true if the task existed and is now deleted. */
  delete(id: number): boolean;
}

// One implementation of the contract. The tasks are in an array in memory.
// When the server starts again, the tasks are gone.
// A second implementation (for example, with a database) is possible later
// without changes to the server code.
export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];
  private nextId = 1;

  findAll(): Task[] {
    return this.tasks;
  }

  findById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  create(newTask: NewTask): Task {
    const task: Task = { id: this.nextId, title: newTask.title, done: false };
    this.nextId += 1;
    this.tasks.push(task);
    return task;
  }

  update(id: number, changes: TaskUpdate): Task | undefined {
    const task = this.findById(id);
    if (!task) {
      return undefined;
    }
    // Change only the fields that the client sent.
    if (changes.title !== undefined) {
      task.title = changes.title;
    }
    if (changes.done !== undefined) {
      task.done = changes.done;
    }
    return task;
  }

  delete(id: number): boolean {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      return false; // findIndex returns -1 when it finds nothing
    }
    this.tasks.splice(index, 1); // remove 1 element at this position
    return true;
  }
}
