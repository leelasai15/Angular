import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Output() isCancelAddTask = new EventEmitter<void>();
  @Output() addtask = new EventEmitter<{ title: string; summary: string; date: string }>();

  onCancelAddTask() {
    this.isCancelAddTask.emit();
  }

  onSubmit(AddNewTakForm: NgForm) {
    this.addtask.emit({
      title: AddNewTakForm.value.title,
      summary: AddNewTakForm.value.summary,
      date: AddNewTakForm.value['due-date'],
    });
  }
}
