import { Component, signal, computed, Input, Output, EventEmitter, input } from '@angular/core';

interface User {
  id: string;
  name: string;
  avatar: string;
}

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  @Input({ required: true }) user!: User;
  @Input({ required: true }) selected!: boolean;
  @Output() selectedUser = new EventEmitter<User>();

  getImage(): string {
    return `assets/users/${this.user.avatar}`;
  }

  onSelectedUser() {
    this.selectedUser.emit(this.user);
  }
}
