import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DummyTasks } from '../../../interfaces/dummy-tasks';
import { Card } from '../../../shared/card/card';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({ required: true }) task!: DummyTasks;
  @Output() deletetask = new EventEmitter<string>();

  onCompleteTask() {
    this.deletetask.emit(this.task.id);
  }
}
