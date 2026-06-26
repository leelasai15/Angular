import { Component, inject, Input, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Users } from './components/users/users';
import { Tasks } from './components/tasks/tasks';
import { UserService } from './services/user-service';
import { DummyUsers } from './interfaces/dummy-users';

@Component({
  selector: 'app-root',
  imports: [Header, Users, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Project-01');

  private userService = inject(UserService);

  users: DummyUsers[] = this.userService.getUsers();
  selectedUser?: DummyUsers;

  onSelectUser(user: DummyUsers) {
    this.selectedUser = user;
  }

  // users = DUMMY_USERS;
  // selectedUserId?: string;

  // get selectedUser() {
  //   return this.users.find(user => user.id === this.selectedUserId);
  // }

  // onSelectUser(id: string) {
  //   this.selectedUserId = id;
  // }
}
