import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

interface UserListResult {
  users: User[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  is_verified: boolean;
  created_at: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="users-container">
      <h1>User Management</h1>
      
      <div class="filters">
        <input type="text" placeholder="Search users..." [(ngModel)]="searchTerm" (input)="searchUsers()" />
        <select [(ngModel)]="roleFilter" (change)="loadUsers()">
          <option value="">All Roles</option>
          <option value="user">User</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
          <option value="ads_agent">Ads Agent</option>
        </select>
      </div>
      
      <div *ngIf="loading" class="loading">Loading...</div>
      
      <table *ngIf="!loading && users.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users">
            <td>{{ user.id }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.first_name }} {{ user.last_name }}</td>
            <td>{{ user.role }}</td>
            <td>
              <span class="status-badge" [class]="user.is_verified ? 'active' : 'inactive'">
                {{ user.is_verified ? 'Verified' : 'Unverified' }}
              </span>
            </td>
            <td>{{ user.created_at | date:'short' }}</td>
            <td>
              <button (click)="viewUser(user)" class="btn-view">View</button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div *ngIf="!loading && users.length === 0" class="no-data">No users found.</div>
    </div>
  `,
  styles: [`
    .users-container { padding: 20px; }
    .filters { display: flex; gap: 10px; margin-bottom: 20px; }
    .filters input, .filters select { padding: 8px; border: 1px solid #ddd; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; }
    .status-badge.active { background: #28a745; color: white; }
    .status-badge.inactive { background: #dc3545; color: white; }
    .btn-view { background: #007bff; color: white; padding: 5px 10px; border: none; cursor: pointer; }
    .no-data { text-align: center; padding: 40px; }
  `]
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  loading = true;
  searchTerm = '';
  roleFilter = '';
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    let params: any = {};
    if (this.roleFilter) params.role = this.roleFilter;
    
    this.http.get(`${this.apiUrl}/admin/users`, { params }).subscribe({
      next: (data: any) => {
        this.users = data.users || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  searchUsers() {
    // Implement search
  }

  viewUser(user: any) {
    // Implement view user details
  }
}

