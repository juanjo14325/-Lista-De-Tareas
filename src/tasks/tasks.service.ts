import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {

  private tasks: Task[] = [];
  private idCounter = 1;


  create(title: string, description: string): Task {

    const task: Task = {
      id: this.idCounter++,
      title,
      description,
      isCompleted: false
    };

    this.tasks.push(task);

    return task;

  }
 
  update(
    id: number,
    title?: string,
    description?: string,
    isCompleted?: boolean,
  ): Task {
    let task = this.tasks.find((task) => task.id === id);
    if (!task) throw new NotFoundException('Tarea no encontrada');
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (isCompleted !== undefined) task.isCompleted = isCompleted;

    return task;
  }

  findAll():Task[] {

    return this.tasks;

  }

  
  remove(id: number) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    return { deleted: true};
  }
}
