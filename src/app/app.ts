import { Component, signal } from '@angular/core';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { Task } from './task';

@Component({
  imports: [TaskForm, TaskList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly tasks = signal<Task[]>([]);
  private nextTaskId = 1;

  protected addTask(title: string): void {
    this.tasks.update((tasks) => [...tasks, { id: this.nextTaskId++, title }]);
  }

  protected deleteTask(id: number): void {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
