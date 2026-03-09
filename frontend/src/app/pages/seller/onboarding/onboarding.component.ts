import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="onboarding-container">
      <h1>Seller Onboarding</h1>
      <p>Complete your seller profile to start selling tickets.</p>
      
      <div *ngIf="loading" class="loading">Loading...</div>
      
      <form *ngIf="!loading" (ngSubmit)="submitOnboarding()" class="onboarding-form">
        <div class="form-group">
          <label>Business Name</label>
          <input type="text" [(ngModel)]="businessName" name="businessName" required />
        </div>
        
        <div class="form-group">
          <label>Description</label>
          <textarea [(ngModel)]="description" name="description" rows="4"></textarea>
        </div>
        
        <div class="form-group">
          <label>Phone Number</label>
          <input type="tel" [(ngModel)]="phoneNumber" name="phoneNumber" />
        </div>
        
        <div class="form-group">
          <label>Address</label>
          <textarea [(ngModel)]="address" name="address" rows="2"></textarea>
        </div>
        
        <div class="form-group">
          <label>Tax ID</label>
          <input type="text" [(ngModel)]="taxId" name="taxId" />
        </div>
        
        <div *ngIf="error" class="error-message">{{ error }}</div>
        
        <button type="submit" [disabled]="submitting" class="btn-primary">
          {{ submitting ? 'Submitting...' : 'Complete Onboarding' }}
        </button>
      </form>
    </div>
  `,
  styles: [`
    .onboarding-container { padding: 20px; max-width: 600px; margin: 0 auto; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
    .form-group input, .form-group textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
    .btn-primary { background: #007bff; color: white; padding: 12px 24px; border: none; cursor: pointer; width: 100%; }
    .btn-primary:disabled { background: #ccc; }
    .error-message { color: red; margin-bottom: 15px; }
  `]
})
export class OnboardingComponent implements OnInit {
  loading = true;
  submitting = false;
  error = '';
  
  businessName = '';
  description = '';
  phoneNumber = '';
  address = '';
  taxId = '';

  constructor(private sellerService: SellerService) {}

  ngOnInit() {
    this.loadSellerProfile();
  }

  loadSellerProfile() {
    this.sellerService.getProfile().subscribe({
      next: (data) => {
        if (data) {
          this.businessName = data.business_name || '';
          this.description = data.description || '';
          this.phoneNumber = data.phone_number || '';
          this.address = data.address || '';
          this.taxId = data.tax_id || '';
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  submitOnboarding() {
    this.submitting = true;
    this.error = '';
    
    this.sellerService.updateProfile({
      business_name: this.businessName,
      description: this.description,
      phone_number: this.phoneNumber,
      address: this.address,
      tax_id: this.taxId
    }).subscribe({
      next: () => {
        this.submitting = false;
        // Redirect to seller tickets page
      },
      error: (err) => {
        this.error = 'Failed to submit onboarding. Please try again.';
        this.submitting = false;
      }
    });
  }
}

