import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Path,
  Post,
  Response,
  Route,
  SuccessResponse,
} from "tsoa";
import { BadRequestError, NotFoundError } from "./errors.ts";
import { InMemoryTaskRepository } from "./task-repository.ts";
import type { TaskRepository } from "./task-repository.ts";
import type { ApiError, NewTask, Task, TaskUpdate } from "./task.ts";

// The variable has the type of the interface, not of the class. Thus the
// code below operates with each implementation of TaskRepository.
const tasks: TaskRepository = new InMemoryTaskRepository();

// The controller is the source of the endpoints. The lines that start with
// "@" are decorators. They add data that an interface cannot contain: the
// path, the HTTP method, and the status codes. The tool tsoa reads them and
// makes the routes and the file openapi.yaml.
@Route("tasks")
export class TaskController extends Controller {
  /** Get all tasks */
  @Get()
  public getTasks(): Task[] {
    return tasks.findAll();
  }

  /**
   * Get one task
   * @isInt id id must be an integer
   */
  @Get("{id}")
  @Response<ApiError>(400, "The input is incorrect")
  @Response<ApiError>(404, "The task does not exist")
  public getTask(@Path() id: number): Task {
    const task = tasks.findById(id);
    if (!task) {
      throw new NotFoundError("Task not found");
    }
    return task;
  }

  /** Create a task */
  @Post()
  @SuccessResponse(201, "The new task")
  @Response<ApiError>(400, "The input is incorrect")
  public createTask(@Body() newTask: NewTask): Task {
    this.setStatus(201);
    return tasks.create({ title: newTask.title.trim() });
  }

  /**
   * Change a task. Send only the fields that you want to change.
   * @isInt id id must be an integer
   */
  @Patch("{id}")
  @Response<ApiError>(400, "The input is incorrect")
  @Response<ApiError>(404, "The task does not exist")
  public updateTask(@Path() id: number, @Body() changes: TaskUpdate): Task {
    if (changes.title === undefined && changes.done === undefined) {
      throw new BadRequestError("Send title, done, or the two fields");
    }
    if (changes.title !== undefined) {
      changes.title = changes.title.trim();
    }
    const task = tasks.update(id, changes);
    if (!task) {
      throw new NotFoundError("Task not found");
    }
    return task;
  }

  /**
   * Delete a task
   * @isInt id id must be an integer
   */
  @Delete("{id}")
  @SuccessResponse(204, "The task is deleted. The response has no data.")
  @Response<ApiError>(400, "The input is incorrect")
  @Response<ApiError>(404, "The task does not exist")
  public deleteTask(@Path() id: number): void {
    if (!tasks.delete(id)) {
      throw new NotFoundError("Task not found");
    }
  }
}
