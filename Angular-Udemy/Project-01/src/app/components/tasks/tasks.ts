import { Component, inject, Input } from '@angular/core';
import { Users } from '../users/users';
import { Task } from './task/task';
import { DummyUsers } from '../../interfaces/dummy-users';
import { DummyTasks } from '../../interfaces/dummy-tasks';
import { UserService } from '../../services/user-service';
import { NewTask } from '../new-task/new-task';

@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  private tasksService = inject(UserService);
  isAddingTask = false;

  @Input({ required: true }) user!: DummyUsers;

  get tasks() {
    return this.tasksService.getTasksById(this.user.id);
  }

  OnAddTask() {
    this.isAddingTask = true;
  }

  onCancelAddTask() {
    this.isAddingTask = false;
  }

  onAddNewTask(taskData: { title: string; summary: string; date: string }) {
    this.tasksService.addTask(this.user.id, taskData.title, taskData.summary, taskData.date);
    this.isAddingTask = false;
  }

  onDeleteTask(taskId: string) {
    this.tasksService.deleteTask(taskId);
  }
}
