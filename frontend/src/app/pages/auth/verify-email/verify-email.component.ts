import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <div class="verify-content">
          <div *ngIf="isLoading" class="loading-state">
            <mat-spinner diameter="48"></mat-spinner>
            <p>Verifying your email...</p>
          </div>
          
          <div *ngIf="!isLoading && isSuccess" class="success-state">
            <div class="icon-circle success">
              <mat-icon>check</mat-icon>
            </div>
            <h1>Email Verified!</h1>
            <p>Your email has been successfully verified. You can now access all features.</p>
            <a mat-raised-button color="primary" routerLink="/dashboard">
              Go to Dashboard
            </a>
          </div>
          
          <div *ngIf="!isLoading && !isSuccess" class="error-state">
            <div class="icon-circle error">
              <mat-icon>close</mat-icon>
            </div>
            <h1>Verification Failed</h1>
            <p>{{ errorMessage }}</p>
            <a mat-raised-button color="primary" routerLink="/auth/login">
              Back to Login
            </a>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-6);
      background: var(--color-background);
    }
    
    .auth-card {
      width: 100%;
      max-width: 440px;
      padding: var(--space-8);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-elevated);
    }
    
    .verify-content {
      text-align: center;
    }
    
    .loading-state,
    .success-state,
    .error-state {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    
    .icon-circle {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--space-6);
    }
    
    .icon-circle.success {
      background: var(--color-success-bg);
      color: var(--color-success);
    }
    
    .icon-circle.error {
      background: var(--color-danger-bg);
      color: var(--color-danger);
    }
    
    .icon-circle mat-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
    }
    
    h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-3);
    }
    
    p {
      color: var(--color-ink-60);
      margin-bottom: var(--space-8);
    }
  `]
})
export class VerifyEmailComponent implements OnInit {
  isLoading = true;
  isSuccess = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token');
    
    if (!token) {
      this.isLoading = false;
      this.isSuccess = false;
      this.errorMessage = 'Invalid verification link';
      return;
    }

    this.authService.verifyEmail(token).subscribe({
      next: () => {
        this.isLoading = false;
        this.isSuccess = true;
      },
      error: (error) => {
        this.isLoading = false;
        this.isSuccess = false;
        this.errorMessage = error || 'Verification failed. The link may have expired.';
      }
    });
  }
}