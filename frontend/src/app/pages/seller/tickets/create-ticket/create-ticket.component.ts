import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TicketService } from '../../../../services/ticket.service';
import { TICKET_CATEGORIES, TicketCategory } from '../../../../models/ticket.model';

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="create-ticket">
      <div class="page-header">
        <button mat-icon-button (click)="goBack()">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <div>
          <h1>Create New Ticket</h1>
          <p class="text-muted">List a new ticket for sale</p>
        </div>
      </div>
      
      <mat-card class="form-card">
        <form [formGroup]="ticketForm" (ngSubmit)="onSubmit()">
          <div class="form-section">
            <h3>Basic Information</h3>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Title</mat-label>
              <input matInput formControlName="title" placeholder="Enter ticket title">
              <mat-error *ngIf="ticketForm.get('title')?.hasError('required')">
                Title is required
              </mat-error>
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Category</mat-label>
              <mat-select formControlName="category">
                <mat-option *ngFor="let cat of categories" [value]="cat.value">
                  {{ cat.label }}
                </mat-option>
              </mat-select>
              <mat-error *ngIf="ticketForm.get('category')?.hasError('required')">
                Category is required
              </mat-error>
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Description</mat-label>
              <textarea matInput formControlName="description" rows="4" placeholder="Describe your ticket..."></textarea>
              <mat-error *ngIf="ticketForm.get('description')?.hasError('required')">
                Description is required
              </mat-error>
            </mat-form-field>
          </div>
          
          <div class="form-section">
            <h3>Pricing & Quantity</h3>
            
            <div class="form-row">
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Price</mat-label>
                <input matInput type="number" formControlName="price" placeholder="0.00">
                <span matPrefix>$&nbsp;</span>
                <mat-error *ngIf="ticketForm.get('price')?.hasError('required')">
                  Price is required
                </mat-error>
                <mat-error *ngIf="ticketForm.get('price')?.hasError('min')">
                  Price must be positive
                </mat-error>
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Currency</mat-label>
                <mat-select formControlName="currency">
                  <mat-option value="USD">USD</mat-option>
                  <mat-option value="EUR">EUR</mat-option>
                  <mat-option value="GBP">GBP</mat-option>
                </mat-select>
              </mat-form-field>
            </div>
            
            <mat-form-field appearance="outline" class="half-width">
              <mat-label>Total Quantity</mat-label>
              <input matInput type="number" formControlName="quantity_total" placeholder="1">
              <mat-error *ngIf="ticketForm.get('quantity_total')?.hasError('required')">
                Quantity is required
              </mat-error>
              <mat-error *ngIf="ticketForm.get('quantity_total')?.hasError('min')">
                Quantity must be at least 1
              </mat-error>
            </mat-form-field>
          </div>
          
          <div class="form-section">
            <h3>Event Details (Optional)</h3>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Location</mat-label>
              <input matInput formControlName="location" placeholder="Event location">
            </mat-form-field>
            
            <div class="form-row">
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Start Date & Time</mat-label>
                <input matInput type="datetime-local" formControlName="start_datetime">
              </mat-form-field>
              
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>End Date & Time</mat-label>
                <input matInput type="datetime-local" formControlName="end_datetime">
              </mat-form-field>
            </div>
          </div>
          
          <div class="form-actions">
            <button mat-button type="button" (click)="goBack()">Cancel</button>
            <button 
              mat-raised-button 
              color="primary" 
              type="submit"
              [disabled]="ticketForm.invalid || isLoading"
            >
              <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
              <span *ngIf="!isLoading">Create Ticket</span>
            </button>
          </div>
        </form>
      </mat-card>
    </div>
  `,
  styles: [`
    .create-ticket {
      padding-bottom: var(--space-8);
    }
    
    .page-header {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      margin-bottom: var(--space-6);
    }
    
    .page-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-1);
    }
    
    .form-card {
      padding: var(--space-6);
    }
    
    .form-section {
      margin-bottom: var(--space-8);
    }
    
    .form-section h3 {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-4);
      padding-bottom: var(--space-3);
      border-bottom: 1px solid var(--color-ink-20);
    }
    
    .full-width {
      width: 100%;
      margin-bottom: var(--space-4);
    }
    
    .form-row {
      display: flex;
      gap: var(--space-4);
    }
    
    .half-width {
      flex: 1;
      margin-bottom: var(--space-4);
    }
    
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--space-3);
      padding-top: var(--space-4);
      border-top: 1px solid var(--color-ink-20);
    }
  `]
})
export class CreateTicketComponent {
  ticketForm: FormGroup;
  isLoading = false;
  categories = TICKET_CATEGORIES;

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.ticketForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      currency: ['USD'],
      quantity_total: ['', [Validators.required, Validators.min(1)]],
      location: [''],
      start_datetime: [''],
      end_datetime: ['']
    });
  }

  onSubmit(): void {
    if (this.ticketForm.invalid) {
      return;
    }

    this.isLoading = true;
    
    this.ticketService.createTicket(this.ticketForm.value).subscribe({
      next: (ticket) => {
        this.isLoading = false;
        this.snackBar.open('Ticket created successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
        this.router.navigate(['/seller/tickets']);
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open(error || 'Failed to create ticket', 'Close', {
          duration: 5000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/seller/tickets']);
  }
}