import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TaskRepository } from './task.repository';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskStatus } from './task-status.enum';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';

@Injectable()
export class TasksService {
  constructor(private readonly taskRepository: TaskRepository) {}

  private isUUID(value: string) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      value,
    );
  }

  async getAllTasks(filterDTO: GetTasksFilterDto) {
    return await this.taskRepository.getTasks(filterDTO);
  }

  async getTaskById(id: string): Promise<Task> {
    if (!this.isUUID(id)) {
      throw new BadRequestException('Invalid id format');
    }

    const task = await this.taskRepository.findOne({ where: { id: id } });

    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return task;
  }

  // getTasksWithFilters(filterDto: GetTasksFilterDto) {
  //   return this.tasks;
  // }
  //
  createTask(createTaskDto: CreateTaskDto): Promise<Task> {
    return this.taskRepository.createTask(createTaskDto);
  }

  //
  // getTaskById(id: string): Task {
  //   const task = this.tasks.find((task) => task.id === id);
  //
  //   if (!task) {
  //     throw new NotFoundException(`Task with id ${id} not found`);
  //   }
  //   return task;
  // }

  async deleteById(id: string): Promise<string> {
    const task = await this.getTaskById(id);

    await this.taskRepository.remove(task);

    return id;
  }

  async updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.getTaskById(id);

    task.status = status;

    await this.taskRepository.save(task);

    return task;
  }
}
