import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatTableModule],
  template: `
    <div class="admin-dashboard">
      <div class="page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p class="text-muted">Platform overview and management</p>
        </div>
      </div>
      
      <div class="stats-grid">
        <mat-card class="stat-card">
          <div class="stat-icon users">
            <mat-icon>people</mat-icon>
          </div>
          <div class="stat-content">
            <span class="stat-value">0</span>
            <span class="stat-label">Total Users</span>
          </div>
        </mat-card>
        
        <mat-card class="stat-card">
          <div class="stat-icon sellers">
            <mat-icon>business</mat-icon>
          </div>
          <div class="stat-content">
            <span class="stat-value">0</span>
            <span class="stat-label">Active Sellers</span>
          </div>
        </mat-card>
        
        <mat-card class="stat-card">
          <div class="stat-icon tickets">
            <mat-icon>confirmation_number</mat-icon>
          </div>
          <div class="stat-content">
            <span class="stat-value">0</span>
            <span class="stat-label">Active Tickets</span>
          </div>
        </mat-card>
        
        <mat-card class="stat-card">
          <div class="stat-icon revenue">
            <mat-icon>attach_money</mat-icon>
          </div>
          <div class="stat-content">
            <span class="stat-value">$0</span>
            <span class="stat-label">Today's Revenue</span>
          </div>
        </mat-card>
      </div>
      
      <div class="dashboard-sections">
        <mat-card class="section-card">
          <div class="section-header">
            <h3>Pending Approvals</h3>
            <a mat-button color="primary" routerLink="/admin/sellers">View All</a>
          </div>
          <div class="empty-state">
            <mat-icon>check_circle</mat-icon>
            <p>No pending approvals</p>
          </div>
        </mat-card>
        
        <mat-card class="section-card">
          <div class="section-header">
            <h3>Recent Activity</h3>
          </div>
          <div class="empty-state">
            <mat-icon>history</mat-icon>
            <p>No recent activity</p>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      padding-bottom: var(--space-8);
    }
    
    .page-header {
      margin-bottom: var(--space-6);
    }
    
    .page-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-1);
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: var(--space-5);
      margin-bottom: var(--space-8);
    }
    
    .stat-card {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-5);
    }
    
    .stat-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--radius-md);
    }
    
    .stat-icon.users { background: var(--color-info-bg); color: var(--color-info); }
    .stat-icon.sellers { background: var(--color-success-bg); color: var(--color-success); }
    .stat-icon.tickets { background: var(--color-warning-bg); color: var(--color-warning); }
    .stat-icon.revenue { background: var(--color-accent); color: var(--color-ink-100); }
    
    .stat-content {
      display: flex;
      flex-direction: column;
    }
    
    .stat-value {
      font-family: var(--font-heading);
      font-size: 28px;
      font-weight: 700;
      color: var(--color-ink-100);
    }
    
    .stat-label {
      font-size: var(--text-sm);
      color: var(--color-ink-60);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    
    .dashboard-sections {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: var(--space-5);
    }
    
    .section-card {
      padding: var(--space-5);
    }
    
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-4);
    }
    
    .section-header h3 {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--color-ink-100);
      margin: 0;
    }
    
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-8);
      color: var(--color-ink-50);
    }
    
    .empty-state mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: var(--space-3);
    }
  `]
})
export class AdminDashboardComponent {}