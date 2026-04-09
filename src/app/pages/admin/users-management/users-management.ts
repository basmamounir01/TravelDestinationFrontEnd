import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../../../service/admin/users.service';

@Component({
  selector: 'app-users-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users-management.html',
  styleUrl: './users-management.css',
})
export class UsersManagement implements OnInit {
  users: any[] = [];

  constructor(private usersService: UsersService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.usersService.getAllUsers().subscribe({
      next: (res) => (this.users = res.data),
      error: (err) => console.error(err),
    });
  }

  changeRole(user: any) {
    const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
    this.usersService.updateRole(user.id, newRole).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error(err),
    });
  }

  toggleStatus(user: any) {
    const newStatus = !user.active;
    this.usersService.updateStatus(user.id, newStatus).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error(err),
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.usersService.deleteUser(id).subscribe({
        next: () => this.loadUsers(),
        error: (err) => console.error(err),
      });
    }
  }
}
