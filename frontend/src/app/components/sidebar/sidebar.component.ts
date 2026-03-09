import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { UserProfile, UserRole } from '../../models/user.model';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  roles?: UserRole[];
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatIconModule, MatBadgeModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <a routerLink="/" class="logo">
          <span class="logo-icon">T</span>
          <span class="logo-text">TicketMarket</span>
        </a>
      </div>
      
      <nav class="sidebar-nav">
        <!-- Authenticated: Full navigation -->
        <ng-container *ngIf="currentUser; else guestNav">
          <div class="nav-section" *ngFor="let section of navSections">
            <h4 class="nav-section-title" *ngIf="section.title">{{ section.title }}</h4>
            <ul class="nav-list">
              <li *ngFor="let item of section.items">
                <a 
                  [routerLink]="item.route" 
                  routerLinkActive="active"
                  class="nav-item"
                >
                  <mat-icon class="nav-icon">{{ item.icon }}</mat-icon>
                  <span class="nav-label">{{ item.label }}</span>
                  <span 
                    *ngIf="item.badge" 
                    class="nav-badge"
                  >{{ item.badge }}</span>
                </a>
              </li>
            </ul>
          </div>
        </ng-container>
        
        <!-- Guest: Minimal navigation -->
        <ng-template #guestNav>
          <div class="nav-section">
            <ul class="nav-list">
              <li>
                <a routerLink="/marketplace" routerLinkActive="active" class="nav-item">
                  <mat-icon class="nav-icon">store</mat-icon>
                  <span class="nav-label">Marketplace</span>
                </a>
              </li>
              <li>
                <a routerLink="/auth/login" class="nav-item">
                  <mat-icon class="nav-icon">login</mat-icon>
                  <span class="nav-label">Login</span>
                </a>
              </li>
              <li>
                <a routerLink="/auth/register" class="nav-item">
                  <mat-icon class="nav-icon">person_add</mat-icon>
                  <span class="nav-label">Register</span>
                </a>
              </li>
            </ul>
          </div>
        </ng-template>
      </nav>
      
      <!-- Authenticated: Show user profile -->
      <div class="sidebar-footer" *ngIf="currentUser">
        <a routerLink="/profile" class="user-profile" routerLinkActive="active">
          <div class="user-avatar">
            <img *ngIf="currentUser?.avatar_url" [src]="currentUser?.avatar_url" alt="Avatar">
            <mat-icon *ngIf="!currentUser?.avatar_url">account_circle</mat-icon>
          </div>
          <div class="user-info">
            <span class="user-name">{{ currentUser?.first_name }} {{ currentUser?.last_name }}</span>
            <span class="user-role">{{ getRoleLabel(currentUser?.role) }}</span>
          </div>
        </a>
        <button class="logout-btn" (click)="logout()">
          <mat-icon>logout</mat-icon>
        </button>
      </div>
      
      <!-- Guest: Show login prompt -->
      <div class="sidebar-footer guest-footer" *ngIf="!currentUser">
        <a routerLink="/auth/login" class="guest-login-btn">
          <mat-icon>login</mat-icon>
          <span>Sign In</span>
        </a>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background: var(--color-primary);
      color: white;
    }
    
    .sidebar-header {
      padding: var(--space-6);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      text-decoration: none;
      color: white;
    }
    
    .logo-icon {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-accent);
      color: var(--color-ink-100);
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 700;
      border-radius: var(--radius-md);
    }
    
    .logo-text {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 700;
    }
    
    .sidebar-nav {
      flex: 1;
      padding: var(--space-4);
      overflow-y: auto;
    }
    
    .nav-section {
      margin-bottom: var(--space-6);
    }
    
    .nav-section-title {
      padding: 0 var(--space-4);
      margin-bottom: var(--space-3);
      font-size: var(--text-xs);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: rgba(255, 255, 255, 0.5);
    }
    
    .nav-list {
      list-style: none;
    }
    
    .nav-item {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
      position: relative;
    }
    
    .nav-item:hover {
      background: rgba(255, 255, 255, 0.05);
      color: white;
    }
    
    .nav-item.active {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }
    
    .nav-item.active::after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 3px;
      height: 24px;
      background: var(--color-accent);
      border-radius: 2px 0 0 2px;
    }
    
    .nav-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
    
    .nav-label {
      font-size: var(--text-base);
      font-weight: 500;
    }
    
    .nav-badge {
      margin-left: auto;
      padding: 2px 8px;
      background: var(--color-accent);
      color: var(--color-ink-100);
      font-size: var(--text-xs);
      font-weight: 600;
      border-radius: var(--radius-full);
    }
    
    .sidebar-footer {
      padding: var(--space-4);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }
    
    .user-profile {
      flex: 1;
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-2);
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }
    
    .user-profile:hover,
    .user-profile.active {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }
    
    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .user-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .user-avatar mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    
    .user-info {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    
    .user-name {
      font-size: var(--text-sm);
      font-weight: 500;
      color: white;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    
    .user-role {
      font-size: var(--text-xs);
      color: rgba(255, 255, 255, 0.5);
      text-transform: capitalize;
    }
    
    .logout-btn {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: rgba(255, 255, 255, 0.7);
      border-radius: var(--radius-md);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    
    .logout-btn:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }
    
    /* Guest styles */
    .guest-footer {
      justify-content: center;
    }
    
    .guest-login-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
      width: 100%;
      padding: var(--space-3);
      background: rgba(255, 255, 255, 0.1);
      color: white;
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: background var(--transition-fast);
    }
    
    .guest-login-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  `]
})
export class SidebarComponent implements OnInit {
  currentUser: UserProfile | null = null;
  unreadNotifications = 0;

  navSections: { title?: string; items: NavItem[] }[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.buildNavigation();
    });
  }

  buildNavigation(): void {
    const role = this.currentUser?.role;
    
    this.navSections = [
      {
        items: [
          { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
          { label: 'Marketplace', route: '/marketplace', icon: 'store' },
        ]
      }
    ];

    // Buyer sections
    if (role === 'buyer' || role === 'admin') {
      this.navSections.push({
        title: 'My Account',
        items: [
          { label: 'My Orders', route: '/orders', icon: 'receipt' },
          { label: 'Cart', route: '/cart', icon: 'shopping_cart' },
        ]
      });
    }

    // Seller sections
    if (role === 'seller' || role === 'admin') {
      this.navSections.push({
        title: 'Seller',
        items: [
          { label: 'My Tickets', route: '/seller/tickets', icon: 'confirmation_number' },
          { label: 'Sales', route: '/seller/sales', icon: 'trending_up' },
          { label: 'Payouts', route: '/seller/payouts', icon: 'payments' },
          { label: 'Subscription', route: '/seller/subscription', icon: 'stars' },
        ]
      });
    }

    // Admin sections
    if (role === 'admin') {
      this.navSections.push({
        title: 'Admin',
        items: [
          { label: 'Admin Dashboard', route: '/admin/dashboard', icon: 'admin_panel_settings' },
          { label: 'Users', route: '/admin/users', icon: 'people' },
          { label: 'Sellers', route: '/admin/sellers', icon: 'business' },
          { label: 'Tickets', route: '/admin/tickets', icon: 'local_activity' },
          { label: 'Ads', route: '/admin/ads', icon: 'campaign' },
          { label: 'Reports', route: '/admin/reports', icon: 'assessment' },
          { label: 'Settings', route: '/admin/settings', icon: 'settings' },
        ]
      });
    }

    // Ads Agent sections
    if (role === 'ads_agent' || role === 'admin') {
      this.navSections.push({
        title: 'Advertising',
        items: [
          { label: 'Ad Dashboard', route: '/ads/dashboard', icon: 'dashboard' },
          { label: 'My Campaigns', route: '/ads/campaigns', icon: 'campaign' },
          { label: 'Analytics', route: '/ads/analytics', icon: 'analytics' },
        ]
      });
    }

    // Common sections
    this.navSections.push({
      title: 'Settings',
      items: [
        { label: 'Notifications', route: '/notifications', icon: 'notifications', badge: this.unreadNotifications || undefined },
        { label: 'Profile', route: '/profile', icon: 'person' },
      ]
    });
  }

  getRoleLabel(role?: UserRole): string {
    const labels: Record<UserRole, string> = {
      admin: 'Administrator',
      seller: 'Seller',
      buyer: 'Buyer',
      ads_agent: 'Ads Agent'
    };
    return role ? labels[role] : 'User';
  }

  logout(): void {
    this.authService.logout();
  }
}