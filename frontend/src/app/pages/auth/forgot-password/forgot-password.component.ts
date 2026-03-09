import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatCardModule, MatInputModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <div class="auth-header">
          <div class="logo">
            <span class="logo-icon">T</span>
            <span class="logo-text">TicketMarket</span>
          </div>
          <h1>Reset Password</h1>
          <p>Enter your email and we'll send you a reset link</p>
        </div>
        
        <form *ngIf="!isSubmitted" [formGroup]="forgotForm" (ngSubmit)="onSubmit()" class="auth-form">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email</mat-label>
            <input matInput type="email" formControlName="email" placeholder="Enter your email">
            <mat-icon matPrefix>email</mat-icon>
            <mat-error *ngIf="forgotForm.get('email')?.hasError('required')">
              Email is required
            </mat-error>
            <mat-error *ngIf="forgotForm.get('email')?.hasError('email')">
              Please enter a valid email
            </mat-error>
          </mat-form-field>
          
          <button 
            mat-raised-button 
            color="primary" 
            type="submit" 
            class="full-width submit-btn"
            [disabled]="forgotForm.invalid || isLoading"
          >
            <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
            <span *ngIf="!isLoading">Send Reset Link</span>
          </button>
        </form>
        
        <div *ngIf="isSubmitted" class="success-message">
          <mat-icon class="success-icon">check_circle</mat-icon>
          <h3>Check your email</h3>
          <p>We've sent a password reset link to {{ forgotForm.get('email')?.value }}</p>
        </div>
        
        <div class="auth-footer">
          <p>Remember your password? <a routerLink="/auth/login">Sign in</a></p>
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
    
    .auth-header {
      text-align: center;
      margin-bottom: var(--space-8);
    }
    
    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-3);
      margin-bottom: var(--space-6);
    }
    
    .logo-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-primary);
      color: white;
      font-family: var(--font-heading);
      font-size: 28px;
      font-weight: 700;
      border-radius: var(--radius-lg);
    }
    
    .logo-text {
      font-family: var(--font-heading);
      font-size: var(--text-2xl);
      font-weight: 700;
      color: var(--color-ink-100);
    }
    
    .auth-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-2);
    }
    
    .auth-header p {
      color: var(--color-ink-60);
      margin: 0;
    }
    
    .auth-form {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    
    .full-width {
      width: 100%;
    }
    
    .submit-btn {
      height: 48px;
      font-size: var(--text-base);
      font-weight: 600;
    }
    
    .success-message {
      text-align: center;
      padding: var(--space-6) 0;
    }
    
    .success-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: var(--color-success);
      margin-bottom: var(--space-4);
    }
    
    .success-message h3 {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-2);
    }
    
    .success-message p {
      color: var(--color-ink-60);
    }
    
    .auth-footer {
      text-align: center;
      margin-top: var(--space-6);
      padding-top: var(--space-6);
      border-top: 1px solid var(--color-ink-20);
    }
    
    .auth-footer p {
      color: var(--color-ink-60);
      margin: 0;
    }
    
    .auth-footer a {
      color: var(--color-primary);
      font-weight: 600;
      text-decoration: none;
    }
  `]
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  isLoading = false;
  isSubmitted = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.forgotForm.invalid) {
      return;
    }

    this.isLoading = true;
    
    this.authService.requestPasswordReset(this.forgotForm.value.email).subscribe({
      next: () => {
        this.isLoading = false;
        this.isSubmitted = true;
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open(error || 'Failed to send reset link', 'Close', {
          duration: 5000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      }
    });
  }
}