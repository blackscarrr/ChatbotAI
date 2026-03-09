import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth.service';
import { UserProfile } from '../../../models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatButtonModule, MatIconModule, MatTabsModule],
  template: `
    <div class="profile-page">
      <div class="page-header">
        <div>
          <h1>Profile Settings</h1>
          <p class="text-muted">Manage your account information</p>
        </div>
      </div>
      
      <mat-card class="profile-card">
        <mat-tab-group>
          <mat-tab label="Profile">
            <div class="tab-content">
              <div class="avatar-section">
                <div class="avatar">
                  <img *ngIf="currentUser?.avatar_url" [src]="currentUser?.avatar_url" alt="Avatar">
                  <mat-icon *ngIf="!currentUser?.avatar_url">account_circle</mat-icon>
                </div>
                <button mat-stroked-button type="button">
                  <mat-icon>upload</mat-icon>
                  Change Avatar
                </button>
              </div>
              
              <form [formGroup]="profileForm" (ngSubmit)="onSubmit()" class="profile-form">
                <div class="form-row">
                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>First Name</mat-label>
                    <input matInput formControlName="first_name">
                  </mat-form-field>
                  
                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>Last Name</mat-label>
                    <input matInput formControlName="last_name">
                  </mat-form-field>
                </div>
                
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Email</mat-label>
                  <input matInput type="email" [value]="currentUser?.email" disabled>
                  <mat-icon matSuffix>lock</mat-icon>
                </mat-form-field>
                
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Phone</mat-label>
                  <input matInput formControlName="phone" placeholder="+1 234 567 890">
                </mat-form-field>
                
                <div class="form-actions">
                  <button 
                    mat-raised-button 
                    color="primary" 
                    type="submit"
                    [disabled]="profileForm.invalid || isLoading"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </mat-tab>
          
          <mat-tab label="Security">
            <div class="tab-content">
              <h3>Change Password</h3>
              <form [formGroup]="passwordForm" (ngSubmit)="onChangePassword()" class="password-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Current Password</mat-label>
                  <input matInput type="password" formControlName="current_password">
                </mat-form-field>
                
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>New Password</mat-label>
                  <input matInput type="password" formControlName="new_password">
                </mat-form-field>
                
                <div class="form-actions">
                  <button 
                    mat-raised-button 
                    color="primary" 
                    type="submit"
                    [disabled]="passwordForm.invalid"
                  >
                    Change Password
                  </button>
                </div>
              </form>
            </div>
          </mat-tab>
        </mat-tab-group>
      </mat-card>
    </div>
  `,
  styles: [`
    .profile-page {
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
    
    .profile-card {
      overflow: hidden;
    }
    
    .tab-content {
      padding: var(--space-6);
    }
    
    .avatar-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-4);
      margin-bottom: var(--space-8);
    }
    
    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      overflow: hidden;
      background: var(--color-ink-10);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .avatar mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: var(--color-ink-40);
    }
    
    .profile-form,
    .password-form {
      max-width: 600px;
    }
    
    .form-row {
      display: flex;
      gap: var(--space-4);
    }
    
    .full-width {
      width: 100%;
      margin-bottom: var(--space-4);
    }
    
    .half-width {
      flex: 1;
      margin-bottom: var(--space-4);
    }
    
    .form-actions {
      margin-top: var(--space-4);
    }
    
    h3 {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-4);
    }
  `]
})
export class ProfileComponent implements OnInit {
  currentUser: UserProfile | null = null;
  profileForm: FormGroup;
  passwordForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.profileForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['']
    });

    this.passwordForm = this.fb.group({
      current_password: ['', Validators.required],
      new_password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.profileForm.patchValue({
          first_name: user.first_name,
          last_name: user.last_name,
          phone: user.phone || ''
        });
      }
    });
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.authService.updateCurrentUser(this.profileForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.snackBar.open('Profile updated successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open(error || 'Failed to update profile', 'Close', {
          duration: 5000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      }
    });
  }

  onChangePassword(): void {
    if (this.passwordForm.invalid) {
      return;
    }

    this.authService.changePassword(this.passwordForm.value).subscribe({
      next: () => {
        this.snackBar.open('Password changed successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
        this.passwordForm.reset();
      },
      error: (error) => {
        this.snackBar.open(error || 'Failed to change password', 'Close', {
          duration: 5000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      }
    });
  }
}