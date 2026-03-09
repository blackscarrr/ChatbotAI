import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Notification {
  id: string;
  type: 'order' | 'payout' | 'approval' | 'system' | 'ad_campaign';
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatListModule, MatBadgeModule],
  template: `
    <div class="notifications-page">
      <div class="page-header">
        <div>
          <h1>Notifications</h1>
          <p class="text-muted">Stay updated with your account activity</p>
        </div>
        <button mat-button color="primary" (click)="markAllAsRead()" [disabled]="unreadCount === 0">
          Mark All as Read
        </button>
      </div>
      
      <mat-card class="notifications-card">
        <mat-list *ngIf="notifications.length > 0">
          <mat-list-item 
            *ngFor="let notification of notifications" 
            [class.unread]="!notification.is_read"
            (click)="markAsRead(notification.id)"
          >
            <mat-icon matListItemIcon [class]="'icon-' + notification.type">
              {{ getIcon(notification.type) }}
            </mat-icon>
            <div matListItemTitle>{{ notification.title }}</div>
            <div matListItemLine>{{ notification.message }}</div>
            <div matListItemMeta>
              <span class="time">{{ formatTime(notification.created_at) }}</span>
              <span class="unread-dot" *ngIf="!notification.is_read"></span>
            </div>
          </mat-list-item>
        </mat-list>
        
        <div class="empty-state" *ngIf="notifications.length === 0">
          <mat-icon>notifications_none</mat-icon>
          <h3>No notifications</h3>
          <p>You're all caught up!</p>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    .notifications-page {
      padding-bottom: var(--space-8);
    }
    
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-6);
    }
    
    .page-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-1);
    }
    
    .notifications-card {
      overflow: hidden;
    }
    
    mat-list-item {
      cursor: pointer;
      transition: background var(--transition-fast);
    }
    
    mat-list-item:hover {
      background: var(--color-ink-10);
    }
    
    mat-list-item.unread {
      background: rgba(26, 78, 58, 0.03);
    }
    
    .icon-order { color: var(--color-primary); }
    .icon-payout { color: var(--color-success); }
    .icon-approval { color: var(--color-accent); }
    .icon-system { color: var(--color-info); }
    .icon-ad_campaign { color: var(--color-warning); }
    
    .time {
      font-size: var(--text-sm);
      color: var(--color-ink-50);
      margin-right: var(--space-3);
    }
    
    .unread-dot {
      width: 8px;
      height: 8px;
      background: var(--color-primary);
      border-radius: 50%;
    }
    
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-12);
      text-align: center;
    }
    
    .empty-state mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: var(--color-ink-40);
      margin-bottom: var(--space-4);
    }
    
    .empty-state h3 {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      color: var(--color-ink-80);
      margin-bottom: var(--space-2);
    }
    
    .empty-state p {
      color: var(--color-ink-60);
    }
  `]
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];
  unreadCount = 0;

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    // TODO: Load notifications from service
  }

  getIcon(type: string): string {
    const icons: Record<string, string> = {
      order: 'shopping_cart',
      payout: 'payments',
      approval: 'check_circle',
      system: 'info',
      ad_campaign: 'campaign'
    };
    return icons[type] || 'notifications';
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString();
  }

  markAsRead(id: string): void {
    // TODO: Implement mark as read
  }

  markAllAsRead(): void {
    // TODO: Implement mark all as read
    this.snackBar.open('All notifications marked as read', 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }
}