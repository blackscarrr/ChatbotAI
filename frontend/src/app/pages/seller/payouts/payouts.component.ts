import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SellerService } from '../../../services/seller.service';

@Component({
  selector: 'app-payouts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="payouts-container">
      <h1>Payouts</h1>
      
      <div class="balance-summary">
        <div class="balance-card">
          <h3>Available Balance</h3>
          <p class="balance-value">{{ availableBalance | currency }}</p>
        </div>
        <div class="balance-card pending">
          <h3>Pending</h3>
          <p class="balance-value">{{ pendingBalance | currency }}</p>
        </div>
      </div>
      
      <div class="payout-actions">
        <button (click)="showRequestForm = true" class="btn-primary" [disabled]="availableBalance <= 0">
          Request Payout
        </button>
      </div>
      
      <div *ngIf="showRequestForm" class="request-form">
        <h3>Request Payout</h3>
        <div class="form-group">
          <label>Amount</label>
          <input type="number" [(ngModel)]="payoutAmount" [max]="availableBalance" min="1" />
        </div>
        <div class="form-actions">
          <button (click)="requestPayout()" [disabled]="processing" class="btn-primary">
            {{ processing ? 'Processing...' : 'Submit Request' }}
          </button>
          <button (click)="showRequestForm = false" class="btn-secondary">Cancel</button>
        </div>
      </div>
      
      <div class="payout-history">
        <h2>Payout History</h2>
        <div *ngIf="loading" class="loading">Loading...</div>
        
        <table *ngIf="!loading && payouts.length > 0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Requested</th>
              <th>Processed</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let payout of payouts">
              <td>{{ payout.id }}</td>
              <td>{{ payout.amount | currency:payout.currency }}</td>
              <td>
                <span class="status-badge" [class]="getStatusClass(payout.status)">
                  {{ payout.status }}
                </span>
              </td>
              <td>{{ payout.created_at | date:'medium' }}</td>
              <td>{{ payout.processed_at ? (payout.processed_at | date:'medium') : '-' }}</td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="!loading && payouts.length === 0" class="no-data">
          No payouts yet.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .payouts-container { padding: 20px; }
    .balance-summary { display: flex; gap: 20px; margin-bottom: 20px; }
    .balance-card { flex: 1; background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; }
    .balance-card.pending { background: #fff3cd; }
    .balance-value { font-size: 2em; font-weight: bold; margin: 10px 0 0; }
    .payout-actions { margin-bottom: 20px; }
    .btn-primary { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; }
    .btn-primary:disabled { background: #ccc; }
    .btn-secondary { background: #6c757d; color: white; padding: 10px 20px; border: none; cursor: pointer; margin-left: 10px; }
    .request-form { background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
    .form-group { margin-bottom: 15px; }
    .form-group label { display: block; margin-bottom: 5px; }
    .form-group input { width: 100%; padding: 8px; }
    .form-actions { display: flex; gap: 10px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; }
    .status-badge.completed { background: #28a745; color: white; }
    .status-badge.pending { background: #ffc107; color: #000; }
    .status-badge.rejected { background: #dc3545; color: white; }
    .no-data { text-align: center; padding: 40px; color: #666; }
  `]
})
export class PayoutsComponent implements OnInit {
  payouts: any[] = [];
  loading = true;
  availableBalance = 0;
  pendingBalance = 0;
  showRequestForm = false;
  payoutAmount = 0;
  processing = false;

  constructor(private sellerService: SellerService) {}

  ngOnInit() {
    this.loadPayouts();
  }

  loadPayouts() {
    this.loading = true;
    this.sellerService.getPayouts().subscribe({
      next: (data: any) => {
        this.payouts = data.payouts || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });

    this.sellerService.getStats().subscribe({
      next: (data) => {
        this.availableBalance = data.total_revenue - data.pending_payouts;
        this.pendingBalance = data.pending_payouts;
      }
    });
  }

  requestPayout() {
    if (this.payoutAmount <= 0 || this.payoutAmount > this.availableBalance) {
      return;
    }

    this.processing = true;
    this.sellerService.requestPayout(this.payoutAmount).subscribe({
      next: () => {
        this.processing = false;
        this.showRequestForm = false;
        this.loadPayouts();
      },
      error: () => {
        this.processing = false;
        alert('Failed to request payout');
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'completed': return 'completed';
      case 'pending': return 'pending';
      case 'rejected': return 'rejected';
      default: return '';
    }
  }
}

