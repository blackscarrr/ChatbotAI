import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TicketService } from '../../../../services/ticket.service';
import { TICKET_CATEGORIES } from '../../../../models/ticket.model';

@Component({
  selector: 'app-edit-ticket',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="edit-ticket">
      <div class="page-header">
        <button mat-icon-button (click)="goBack()">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <div>
          <h1>Edit Ticket</h1>
          <p class="text-muted">Update your ticket listing</p>
        </div>
      </div>
      
      <mat-card class="form-card" *ngIf="ticketForm">
        <form [formGroup]="ticketForm" (ngSubmit)="onSubmit()">
          <div class="form-section">
            <h3>Basic Information</h3>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Title</mat-label>
              <input matInput formControlName="title" placeholder="Enter ticket title">
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Category</mat-label>
              <mat-select formControlName="category">
                <mat-option *ngFor="let cat of categories" [value]="cat.value">
                  {{ cat.label }}
                </mat-option>
              </mat-select>
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Description</mat-label>
              <textarea matInput formControlName="description" rows="4"></textarea>
            </mat-form-field>
          </div>
          
          <div class="form-section">
            <h3>Pricing & Quantity</h3>
            
            <div class="form-row">
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Price</mat-label>
                <input matInput type="number" formControlName="price">
                <span matPrefix>$&nbsp;</span>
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
              <span *ngIf="!isLoading">Save Changes</span>
            </button>
          </div>
        </form>
      </mat-card>
    </div>
  `,
  styles: [`
    .edit-ticket {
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
export class EditTicketComponent implements OnInit {
  ticketForm: FormGroup | null = null;
  isLoading = false;
  ticketId = '';
  categories = TICKET_CATEGORIES;

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.ticketId = this.route.snapshot.paramMap.get('id') || '';
    if (this.ticketId) {
      this.loadTicket();
    }
  }

  loadTicket(): void {
    this.ticketService.getTicket(this.ticketId).subscribe({
      next: (detail) => {
        const ticket = detail.ticket;
        this.ticketForm = this.fb.group({
          title: [ticket.title, Validators.required],
          description: [ticket.description, Validators.required],
          category: [ticket.category, Validators.required],
          price: [ticket.price, [Validators.required, Validators.min(0)]],
          currency: [ticket.currency],
          location: [ticket.location || ''],
          start_datetime: [ticket.start_datetime || ''],
          end_datetime: [ticket.end_datetime || '']
        });
      }
    });
  }

  onSubmit(): void {
    if (!this.ticketForm || this.ticketForm.invalid) {
      return;
    }

    this.isLoading = true;
    
    this.ticketService.updateTicket(this.ticketId, this.ticketForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.snackBar.open('Ticket updated successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
        this.router.navigate(['/seller/tickets']);
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open(error || 'Failed to update ticket', 'Close', {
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