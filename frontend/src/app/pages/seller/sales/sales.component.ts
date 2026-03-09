import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../services/order.service';
import { SellerService } from '../../../services/seller.service';
import { Order, ORDER_STATUS_LABELS } from '../../../models/order.model';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sales-container">
      <h1>Sales Overview</h1>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Sales</h3>
          <p class="stat-value">{{ stats.total_sales }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Revenue</h3>
          <p class="stat-value">{{ stats.total_revenue | currency }}</p>
        </div>
        <div class="stat-card">
          <h3>Pending Payouts</h3>
          <p class="stat-value">{{ stats.pending_payouts | currency }}</p>
        </div>
        <div class="stat-card">
          <h3>Completed Payouts</h3>
          <p class="stat-value">{{ stats.completed_payouts | currency }}</p>
        </div>
      </div>
      
      <div class="sales-list">
        <h2>Recent Orders</h2>
        <div *ngIf="loading" class="loading">Loading...</div>
        
        <table *ngIf="!loading && orders.length > 0">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Ticket</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let order of orders">
              <td>{{ order.id }}</td>
              <td>
                <span *ngFor="let item of order.items">
                  {{ item.ticket?.title }}
                </span>
              </td>
              <td>
                <span *ngFor="let item of order.items">
                  {{ item.quantity }}
                </span>
              </td>
              <td>{{ order.seller_amount | currency:order.currency }}</td>
              <td>
                <span class="status-badge" [class]="getStatusClass(order.status)">
                  {{ getStatusLabel(order.status) }}
                </span>
              </td>
              <td>{{ order.created_at | date:'short' }}</td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="!loading && orders.length === 0" class="no-data">
          No sales yet.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .sales-container { padding: 20px; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; }
    .stat-card { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; }
    .stat-card h3 { margin: 0 0 10px; color: #666; font-size: 0.9em; }
    .stat-value { font-size: 1.8em; font-weight: bold; color: #333; margin: 0; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; }
    .status-badge.success { background: #28a745; color: white; }
    .status-badge.warning { background: #ffc107; color: #000; }
    .status-badge.danger { background: #dc3545; color: white; }
    .no-data { text-align: center; padding: 40px; color: #666; }
  `]
})
export class SalesComponent implements OnInit {
  orders: Order[] = [];
  stats = {
    total_sales: 0,
    total_revenue: 0,
    pending_payouts: 0,
    completed_payouts: 0
  };
  loading = true;

  constructor(
    private orderService: OrderService,
    private sellerService: SellerService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    
    this.sellerService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
      }
    });

    this.orderService.getSellerOrders().subscribe({
      next: (data) => {
        this.orders = data.orders;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getStatusLabel(status: string): string {
    return ORDER_STATUS_LABELS[status as keyof typeof ORDER_STATUS_LABELS] || status;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': 
      case 'processing': return 'warning';
      case 'cancelled': 
      case 'refunded': return 'danger';
      default: return '';
    }
  }
}

