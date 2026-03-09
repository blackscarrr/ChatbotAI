import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { UserProfile, UserRole } from '../../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  template: `
    <div class="dashboard">
      <div class="page-header">
        <div>
          <h1>Welcome back, {{ currentUser?.first_name }}!</h1>
          <p class="text-muted">Here's what's happening with your account</p>
        </div>
      </div>
      
      <!-- Role-specific content -->
      <div class="dashboard-content" [ngSwitch]="currentUser?.role">
        <!-- Buyer Dashboard -->
        <div *ngSwitchCase="'buyer'" class="buyer-dashboard">
          <div class="stats-grid">
            <mat-card class="stat-card">
              <div class="stat-icon orders">
                <mat-icon>receipt</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">Orders</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon tickets">
                <mat-icon>confirmation_number</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">My Tickets</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon spending">
                <mat-icon>payments</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">$0</span>
                <span class="stat-label">Total Spent</span>
              </div>
            </mat-card>
          </div>
          
          <div class="quick-actions">
            <h3>Quick Actions</h3>
            <div class="action-buttons">
              <a mat-raised-button color="primary" routerLink="/marketplace">
                <mat-icon>search</mat-icon>
                Browse Tickets
              </a>
              <a mat-stroked-button routerLink="/orders">
                <mat-icon>receipt</mat-icon>
                View Orders
              </a>
            </div>
          </div>
        </div>
        
        <!-- Seller Dashboard -->
        <div *ngSwitchCase="'seller'" class="seller-dashboard">
          <div class="stats-grid">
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
              <div class="stat-icon sales">
                <mat-icon>trending_up</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">Total Sales</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon revenue">
                <mat-icon>attach_money</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">$0</span>
                <span class="stat-label">Revenue</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon payout">
                <mat-icon>account_balance</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">$0</span>
                <span class="stat-label">Pending Payout</span>
              </div>
            </mat-card>
          </div>
          
          <div class="quick-actions">
            <h3>Quick Actions</h3>
            <div class="action-buttons">
              <a mat-raised-button color="primary" routerLink="/seller/tickets/create">
                <mat-icon>add</mat-icon>
                Create Ticket
              </a>
              <a mat-stroked-button routerLink="/seller/tickets">
                <mat-icon>confirmation_number</mat-icon>
                My Tickets
              </a>
              <a mat-stroked-button routerLink="/seller/sales">
                <mat-icon>trending_up</mat-icon>
                Sales
              </a>
            </div>
          </div>
        </div>
        
        <!-- Admin Dashboard -->
        <div *ngSwitchCase="'admin'" class="admin-dashboard">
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
              <div class="stat-icon revenue">
                <mat-icon>attach_money</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">$0</span>
                <span class="stat-label">Daily Revenue</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon pending">
                <mat-icon>pending_actions</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">Pending Approvals</span>
              </div>
            </mat-card>
          </div>
          
          <div class="quick-actions">
            <h3>Quick Actions</h3>
            <div class="action-buttons">
              <a mat-raised-button color="primary" routerLink="/admin/dashboard">
                <mat-icon>dashboard</mat-icon>
                Admin Dashboard
              </a>
              <a mat-stroked-button routerLink="/admin/users">
                <mat-icon>people</mat-icon>
                Manage Users
              </a>
              <a mat-stroked-button routerLink="/admin/sellers">
                <mat-icon>business</mat-icon>
                Approve Sellers
              </a>
            </div>
          </div>
        </div>
        
        <!-- Ads Agent Dashboard -->
        <div *ngSwitchCase="'ads_agent'" class="ads-dashboard">
          <div class="stats-grid">
            <mat-card class="stat-card">
              <div class="stat-icon campaigns">
                <mat-icon>campaign</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">Active Campaigns</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon impressions">
                <mat-icon>visibility</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">Impressions</span>
              </div>
            </mat-card>
            
            <mat-card class="stat-card">
              <div class="stat-icon clicks">
                <mat-icon>mouse</mat-icon>
              </div>
              <div class="stat-content">
                <span class="stat-value">0</span>
                <span class="stat-label">Clicks</span>
              </div>
            </mat-card>
          </div>
          
          <div class="quick-actions">
            <h3>Quick Actions</h3>
            <div class="action-buttons">
              <a mat-raised-button color="primary" routerLink="/ads/campaigns/create">
                <mat-icon>add</mat-icon>
                Create Campaign
              </a>
              <a mat-stroked-button routerLink="/ads/campaigns">
                <mat-icon>campaign</mat-icon>
                My Campaigns
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding-bottom: var(--space-8);
    }
    
    .page-header {
      margin-bottom: var(--space-8);
    }
    
    .page-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-2);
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
    
    .stat-icon.orders { background: var(--color-info-bg); color: var(--color-info); }
    .stat-icon.tickets { background: var(--color-success-bg); color: var(--color-success); }
    .stat-icon.spending { background: var(--color-warning-bg); color: var(--color-warning); }
    .stat-icon.sales { background: var(--color-success-bg); color: var(--color-success); }
    .stat-icon.revenue { background: var(--color-accent); color: var(--color-ink-100); }
    .stat-icon.payout { background: var(--color-enterprise-bg); color: var(--color-enterprise); }
    .stat-icon.users { background: var(--color-info-bg); color: var(--color-info); }
    .stat-icon.sellers { background: var(--color-success-bg); color: var(--color-success); }
    .stat-icon.pending { background: var(--color-warning-bg); color: var(--color-warning); }
    .stat-icon.campaigns { background: var(--color-success-bg); color: var(--color-success); }
    .stat-icon.impressions { background: var(--color-info-bg); color: var(--color-info); }
    .stat-icon.clicks { background: var(--color-accent); color: var(--color-ink-100); }
    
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
    
    .quick-actions {
      margin-top: var(--space-8);
    }
    
    .quick-actions h3 {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-4);
    }
    
    .action-buttons {
      display: flex;
      gap: var(--space-3);
      flex-wrap: wrap;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: UserProfile | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }
}