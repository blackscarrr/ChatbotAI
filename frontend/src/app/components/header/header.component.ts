import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { UserProfile } from '../../models/user.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule, MatButtonModule, MatBadgeModule, MatMenuModule],
  template: `
    <header class="header">
      <div class="header-left">
        <button class="menu-btn" mat-icon-button>
          <mat-icon>menu</mat-icon>
        </button>
        <h1 class="page-title">{{ getPageTitle() }}</h1>
      </div>
      
      <div class="header-right">
        <!-- Public: Search button visible to all -->
        <button class="icon-btn" mat-icon-button routerLink="/marketplace">
          <mat-icon>search</mat-icon>
        </button>
        
        <!-- Cart visible to all users (even guests can add to cart) -->
        <button class="icon-btn" mat-icon-button routerLink="/cart">
          <mat-icon [matBadge]="cartItemCount" [matBadgeHidden]="cartItemCount === 0" matBadgeColor="accent">
            shopping_cart
          </mat-icon>
        </button>
        
        <!-- Authenticated: Show notifications -->
        <ng-container *ngIf="(currentUser$ | async) as currentUser; else authButtons">
          <button class="icon-btn" mat-icon-button routerLink="/notifications">
            <mat-icon [matBadge]="notificationCount" [matBadgeHidden]="notificationCount === 0" matBadgeColor="warn">
              notifications
            </mat-icon>
          </button>
          
          <!-- User menu -->
          <button mat-button [matMenuTriggerFor]="userMenu" class="user-btn">
            <span class="user-name">{{ currentUser.first_name || currentUser.email }}</span>
            <mat-icon>arrow_drop_down</mat-icon>
          </button>
          <mat-menu #userMenu="matMenu">
            <button mat-menu-item routerLink="/profile">
              <mat-icon>person</mat-icon>
              <span>Profile</span>
            </button>
            <button mat-menu-item routerLink="/dashboard">
              <mat-icon>dashboard</mat-icon>
              <span>Dashboard</span>
            </button>
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </ng-container>
        
        <!-- Guest: Show login/register -->
        <ng-template #authButtons>
          <button mat-button routerLink="/auth/login" class="auth-btn">
            Login
          </button>
          <button mat-raised-button color="primary" routerLink="/auth/register" class="auth-btn">
            Register
          </button>
        </ng-template>
      </div>
    </header>
  `,
  styles: [`
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-4) var(--space-6);
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-ink-20);
      height: var(--header-height);
    }
    
    .header-left {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }
    
    .menu-btn {
      display: none;
      color: var(--color-ink-80);
    }
    
    @media (max-width: 1024px) {
      .menu-btn {
        display: flex;
      }
    }
    
    .page-title {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin: 0;
    }
    
    .header-right {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    
    .icon-btn {
      color: var(--color-ink-70);
      transition: color var(--transition-fast);
    }
    
    .icon-btn:hover {
      color: var(--color-ink-100);
    }
    
    .auth-btn {
      margin-left: var(--space-2);
    }
    
    .user-btn {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      color: var(--color-ink-80);
    }
    
    .user-name {
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `]
})
export class HeaderComponent implements OnInit {
  currentUser$: Observable<UserProfile | null>;
  cartItemCount = 0;
  notificationCount = 0;

  constructor(private authService: AuthService, private router: Router) {
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    // Load cart and notification counts if authenticated
    if (this.authService.isAuthenticated()) {
      this.authService.getCurrentUser().subscribe();
    }
  }

  getPageTitle(): string {
    return 'Marketplace';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}

