import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  users: any[] = [
    { name: 'Pavani', email: 'pavani@gmail.com', editMode: false },
    { name: 'Rahul', email: 'rahul@gmail.com', editMode: false }
  ];

  newUser = { name: '', email: '' };

  addUser() {
    if (this.newUser.name && this.newUser.email) {
      this.users.push({ ...this.newUser, editMode: false });
      this.newUser = { name: '', email: '' };
    }
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
  }

  logout() {
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
}
