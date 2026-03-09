import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { OrderService } from '../../../services/order.service';
import { Order, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, PAYMENT_STATUS_LABELS, TicketDelivery } from '../../../models/order.model';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="order-detail-container">
      <h1>Order Details</h1>
      
      <div *ngIf="loading" class="loading">Loading...</div>
      
      <div *ngIf="!loading && order" class="order-content">
        <div class="order-header">
          <div>
            <h2>Order #{{ order.id }}</h2>
            <p>Placed on {{ order.created_at | date:'medium' }}</p>
          </div>
          <div class="order-status">
            <span class="status-badge" [class]="getStatusClass(order.status)">
              {{ getStatusLabel(order.status) }}
            </span>
            <span class="payment-status" [class]="getPaymentClass(order.payment_status)">
              {{ getPaymentLabel(order.payment_status) }}
            </span>
          </div>
        </div>
        
        <div class="order-items">
          <h3>Items</h3>
          <table>
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of order.items">
                <td>{{ item.ticket?.title }}</td>
                <td>{{ item.quantity }}</td>
                <td>{{ item.unit_price | currency:order.currency }}</td>
                <td>{{ item.total_price | currency:order.currency }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div class="order-summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>{{ order.total_amount - order.platform_fee | currency:order.currency }}</span>
          </div>
          <div class="summary-row">
            <span>Platform Fee:</span>
            <span>{{ order.platform_fee | currency:order.currency }}</span>
          </div>
          <div class="summary-row total">
            <span>Total:</span>
            <span>{{ order.total_amount | currency:order.currency }}</span>
          </div>
        </div>
        
        <div class="order-tickets" *ngIf="tickets.length > 0">
          <h3>Your Tickets</h3>
          <div *ngFor="let ticket of tickets" class="ticket-card">
            <div class="ticket-info">
              <strong>Ticket Code:</strong> {{ ticket.ticket_code }}
              <span *ngIf="ticket.is_used" class="used-badge">Used</span>
              <span *ngIf="!ticket.is_used" class="valid-badge">Valid</span>
            </div>
            <div *ngIf="ticket.qr_code" class="qr-code">
              <img [src]="ticket.qr_code" alt="QR Code" />
            </div>
          </div>
        </div>
        
        <div class="order-actions">
          <button *ngIf="canRequestRefund()" (click)="requestRefund()" class="btn-refund">
            Request Refund
          </button>
          <a routerLink="/orders" class="btn-back">Back to Orders</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .order-detail-container { padding: 20px; }
    .order-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .order-status { display: flex; gap: 10px; }
    .status-badge, .payment-status { padding: 4px 12px; border-radius: 4px; font-size: 0.85em; }
    .order-items { margin-bottom: 20px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .order-summary { background: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
    .summary-row { display: flex; justify-content: space-between; padding: 5px 0; }
    .summary-row.total { font-weight: bold; font-size: 1.2em; margin-top: 10px; border-top: 1px solid #ddd; padding-top: 10px; }
    .ticket-card { background: #fff; border: 1px solid #ddd; padding: 15px; margin-bottom: 10px; border-radius: 8px; }
    .used-badge { background: #dc3545; color: white; padding: 2px 8px; border-radius: 4px; margin-left: 10px; }
    .valid-badge { background: #28a745; color: white; padding: 2px 8px; border-radius: 4px; margin-left: 10px; }
    .order-actions { display: flex; gap: 10px; }
    .btn-refund { background: #dc3545; color: white; padding: 10px 20px; border: none; cursor: pointer; }
    .btn-back { background: #6c757d; color: white; padding: 10px 20px; text-decoration: none; }
  `]
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  tickets: TicketDelivery[] = [];
  loading = true;
  orderId = '';

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit() {
    this.orderId = this.route.snapshot.paramMap.get('id') || '';
    this.loadOrder();
  }

  loadOrder() {
    this.loading = true;
    this.orderService.getOrder(this.orderId).subscribe({
      next: (data) => {
        this.order = data;
        this.loadTickets();
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  loadTickets() {
    this.orderService.getOrderTickets(this.orderId).subscribe({
      next: (data) => {
        this.tickets = data;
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
    return ORDER_STATUS_COLORS[status as keyof typeof ORDER_STATUS_COLORS] || 'info';
  }

  getPaymentLabel(status: string): string {
    return PAYMENT_STATUS_LABELS[status as keyof typeof PAYMENT_STATUS_LABELS] || status;
  }

  getPaymentClass(status: string): string {
    switch (status) {
      case 'succeeded': return 'success';
      case 'failed': return 'danger';
      case 'pending': return 'warning';
      default: return 'info';
    }
  }

  canRequestRefund(): boolean {
    return this.order?.status === 'completed' || this.order?.status === 'paid';
  }

  requestRefund() {
    const reason = prompt('Please enter a reason for the refund:');
    if (reason) {
      this.orderService.requestRefund(this.orderId, { amount: this.order?.total_amount || 0, reason }).subscribe({
        next: () => {
          this.loadOrder();
        },
        error: () => {
          alert('Failed to request refund');
        }
      });
    }
  }
}

