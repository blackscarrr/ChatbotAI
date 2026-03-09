import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../services/order.service';
import { Order, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../../models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="orders-container">
      <h1>My Orders</h1>
      
      <div *ngIf="loading" class="loading">Loading...</div>
      
      <div *ngIf="!loading" class="orders-list">
        <table *ngIf="orders.length > 0">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let order of orders">
              <td>{{ order.id }}</td>
              <td>{{ order.created_at | date:'medium' }}</td>
              <td>{{ order.total_amount | currency:order.currency }}</td>
              <td>
                <span class="status-badge" [class]="getStatusClass(order.status)">
                  {{ getStatusLabel(order.status) }}
                </span>
              </td>
              <td>
                <a [routerLink]="['/orders', order.id]" class="btn-view">View Details</a>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="orders.length === 0" class="no-orders">
          <p>No orders found.</p>
        </div>
        
        <div *ngIf="totalPages > 1" class="pagination">
          <button (click)="changePage(page - 1)" [disabled]="page <= 1">Previous</button>
          <span>Page {{ page }} of {{ totalPages }}</span>
          <button (click)="changePage(page + 1)" [disabled]="page >= totalPages">Next</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .orders-container { padding: 20px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; }
    .status-badge.warning { background: #ffc107; color: #000; }
    .status-badge.success { background: #28a745; color: #fff; }
    .status-badge.danger { background: #dc3545; color: #fff; }
    .status-badge.info { background: #17a2b8; color: #fff; }
    .btn-view { color: #007bff; text-decoration: none; }
    .no-orders { text-align: center; padding: 40px; }
    .pagination { margin-top: 20px; display: flex; gap: 10px; justify-content: center; }
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  page = 1;
  pageSize = 10;
  total = 0;
  totalPages = 0;

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.loading = true;
    this.orderService.getOrders({ page: this.page, page_size: this.pageSize }).subscribe({
      next: (data) => {
        this.orders = data.orders;
        this.total = data.total;
        this.totalPages = data.total_pages;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  changePage(newPage: number) {
    this.page = newPage;
    this.loadOrders();
  }

  getStatusLabel(status: string): string {
    return ORDER_STATUS_LABELS[status as keyof typeof ORDER_STATUS_LABELS] || status;
  }

  getStatusClass(status: string): string {
    return ORDER_STATUS_COLORS[status as keyof typeof ORDER_STATUS_COLORS] || 'info';
  }
}

