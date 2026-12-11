import { Component, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  readonly inputId = input.required<string>();
  readonly taskAdded = output<string>();
  protected title = '';
  protected showError = false;

  protected submit(form: NgForm): void {
    const title = this.title.trim();
    if (!title) {
      this.showError = true;
      return;
    }

    this.taskAdded.emit(title);
    this.title = '';
    form.resetForm({ taskTitle: '' });
    this.showError = false;
  }
}
