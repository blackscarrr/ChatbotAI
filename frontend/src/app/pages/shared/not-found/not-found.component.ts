import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="not-found">
      <mat-icon class="error-icon">error_outline</mat-icon>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <a mat-raised-button color="primary" routerLink="/">
        <mat-icon>home</mat-icon>
        Go Home
      </a>
    </div>
  `,
  styles: [`
    .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      padding: var(--space-6);
    }
    
    .error-icon {
      font-size: 80px;
      width: 80px;
      height: 80px;
      color: var(--color-ink-30);
      margin-bottom: var(--space-4);
    }
    
    h1 {
      font-family: var(--font-heading);
      font-size: 120px;
      font-weight: 800;
      color: var(--color-primary);
      line-height: 1;
      margin-bottom: var(--space-2);
    }
    
    h2 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-4);
    }
    
    p {
      color: var(--color-ink-60);
      margin-bottom: var(--space-8);
      max-width: 400px;
    }
  `]
})
export class NotFoundComponent {}