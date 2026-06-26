import { Injectable } from '@angular/core';
import { DummyUsers } from '../interfaces/dummy-users';
import { DummyTasks } from '../interfaces/dummy-tasks';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  DUMMY_USERS = [
    {
      id: 'u1',
      name: 'Jasmine Washington',
      avatar: 'user-1.jpg',
    },
    {
      id: 'u2',
      name: 'Emily Thompson',
      avatar: 'user-2.jpg',
    },
    {
      id: 'u3',
      name: 'Marcus Johnson',
      avatar: 'user-3.jpg',
    },
    {
      id: 'u4',
      name: 'David Miller',
      avatar: 'user-4.jpg',
    },
    {
      id: 'u5',
      name: 'Priya Patel',
      avatar: 'user-5.jpg',
    },
    {
      id: 'u6',
      name: 'Arjun Singh',
      avatar: 'user-6.jpg',
    },
  ];

  getUsers(): DummyUsers[] {
    return this.DUMMY_USERS;
  }

  dummyTasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary: 'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    },
    {
      id: 't4',
      userId: 'u2',
      title: 'Complete project report',
      summary: 'Draft and review the final status report for the quarterly review.',
      dueDate: '2024-07-20',
    },
    {
      id: 't5',
      userId: 'u2',
      title: 'Design landing page',
      summary: 'Create user-friendly wireframes and visual design proposals for the new homepage.',
      dueDate: '2024-08-15',
    },
    {
      id: 't6',
      userId: 'u4',
      title: 'Refactor user authentication',
      summary: 'Upgrade login handlers to use modern token-based authorization and session management.',
      dueDate: '2024-09-01',
    },
    {
      id: 't7',
      userId: 'u4',
      title: 'Write unit tests',
      summary: 'Create and run automated specs for authentication and validation flows.',
      dueDate: '2024-09-10',
    },
    {
      id: 't8',
      userId: 'u5',
      title: 'Implement translation keys',
      summary: 'Add multilingual support by mapping existing text elements to dynamic translation strings.',
      dueDate: '2024-10-05',
    },
    {
      id: 't9',
      userId: 'u5',
      title: 'Set up deployment pipeline',
      summary: 'Establish automated continuous integration and continuous delivery build targets.',
      dueDate: '2024-10-25',
    },
    {
      id: 't10',
      userId: 'u6',
      title: 'Review pull requests',
      summary: 'Review submitted code changes for performance, formatting guidelines, and architectural fit.',
      dueDate: '2024-11-12',
    },
    {
      id: 't11',
      userId: 'u6',
      title: 'Write API documentation',
      summary: 'Document public HTTP route payloads, request methods, response schemas, and error codes.',
      dueDate: '2024-11-30',
    }
  ];

  getTasksById(userID: string) {
    return this.dummyTasks.filter((task) => task.userId === userID);
  }

  addTask(userId: string, title: string, summary: string, dueDate: string) {
    const task = {
      id: 't' + (this.dummyTasks.length + 1),
      userId,
      title,
      summary,
      dueDate,
    };
    this.dummyTasks.push(task);
  }

  deleteTask(taskId: string) {
    this.dummyTasks = this.dummyTasks.filter((task) => task.id !== taskId);
  }
}
