import type { NewTask, Task } from "./task.ts";

// The interface is a contract. It specifies WHAT a task storage must do,
// but not HOW. The server knows only this contract.
export interface TaskRepository {
  findAll(): Task[];
  findById(id: number): Task | undefined;
  create(newTask: NewTask): Task;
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
}
