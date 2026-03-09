import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../services/order.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="checkout-container">
      <h1>Checkout</h1>
      
      <div *ngIf="loading" class="loading">Loading...</div>
      
      <div *ngIf="!loading && cart" class="checkout-content">
        <div class="cart-summary">
          <h2>Order Summary</h2>
          <div *ngFor="let item of cart.items" class="cart-item">
            <div class="item-info">
              <h3>{{ item.ticket?.title }}</h3>
              <p>{{ item.quantity }} x {{ item.ticket?.price | currency }}</p>
            </div>
            <div class="item-total">
              {{ item.quantity * (item.ticket?.price || 0) | currency }}
            </div>
          </div>
          <div class="cart-total">
            <strong>Total: {{ cart.subtotal | currency }}</strong>
          </div>
        </div>
        
        <div class="payment-section">
          <h2>Payment</h2>
          <form (ngSubmit)="processPayment()">
            <div class="form-group">
              <label>Payment Method</label>
              <select [(ngModel)]="paymentMethod" name="paymentMethod" required>
                <option value="">Select payment method</option>
                <option value="card">Credit/Debit Card</option>
              </select>
            </div>
            
            <button type="submit" [disabled]="processing" class="btn-primary">
              {{ processing ? 'Processing...' : 'Pay Now' }}
            </button>
          </form>
          
          <div *ngIf="error" class="error-message">{{ error }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container { padding: 20px; }
    .checkout-content { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .cart-item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
    .cart-total { margin-top: 20px; font-size: 1.2em; }
    .form-group { margin-bottom: 15px; }
    .form-group label { display: block; margin-bottom: 5px; }
    .form-group input, .form-group select { width: 100%; padding: 8px; }
    .btn-primary { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; }
    .btn-primary:disabled { background: #ccc; }
    .error-message { color: red; margin-top: 10px; }
  `]
})
export class CheckoutComponent implements OnInit {
  cart: any;
  loading = true;
  processing = false;
  paymentMethod = '';
  error = '';

  constructor(
    private orderService: OrderService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.orderService.getCart().subscribe({
      next: (data) => {
        this.cart = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load cart';
        this.loading = false;
      }
    });
  }

  processPayment() {
    if (!this.paymentMethod) {
      this.error = 'Please select a payment method';
      return;
    }

    this.processing = true;
    this.error = '';

    this.orderService.checkout({ payment_method_id: this.paymentMethod, currency: 'USD' }).subscribe({
      next: (response) => {
        // Handle successful payment
        this.processing = false;
        // Redirect to orders page
      },
      error: (err) => {
        this.error = 'Payment failed. Please try again.';
        this.processing = false;
      }
    });
  }
}

