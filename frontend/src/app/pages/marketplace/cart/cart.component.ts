import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrderService } from '../../../services/order.service';
import { Cart, CartItem } from '../../../models/order.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatInputModule],
  template: `
    <div class="cart-page">
      <div class="page-header">
        <div>
          <h1>Shopping Cart</h1>
          <p class="text-muted">Review your items before checkout</p>
        </div>
      </div>
      
      <div class="cart-content" *ngIf="cart && cart.items.length > 0">
        <div class="cart-items">
          <mat-card *ngFor="let item of cart.items" class="cart-item">
            <img 
              [src]="item.ticket?.images?.[0]?.url || '/assets/images/placeholder-ticket.jpg'" 
              [alt]="item.ticket?.title"
              class="item-image"
            >
            <div class="item-details">
              <h3>{{ item.ticket?.title }}</h3>
              <p class="item-meta">{{ item.ticket?.start_datetime | date:'mediumDate' }}</p>
              <p class="item-price">{{ formatPrice(item.ticket?.price || 0, 'USD') }}</p>
            </div>
            <div class="item-quantity">
              <button mat-icon-button (click)="updateQuantity(item, item.quantity - 1)" [disabled]="item.quantity <= 1">
                <mat-icon>remove</mat-icon>
              </button>
              <span>{{ item.quantity }}</span>
              <button mat-icon-button (click)="updateQuantity(item, item.quantity + 1)">
                <mat-icon>add</mat-icon>
              </button>
            </div>
            <div class="item-total">
              {{ formatPrice((item.ticket?.price || 0) * item.quantity, 'USD') }}
            </div>
            <button mat-icon-button color="warn" (click)="removeItem(item.id)">
              <mat-icon>delete</mat-icon>
            </button>
          </mat-card>
        </div>
        
        <mat-card class="cart-summary">
          <h3>Order Summary</h3>
          <div class="summary-row">
            <span>Subtotal ({{ cart.total_items }} items)</span>
            <span>{{ formatPrice(cart.subtotal, cart.currency) }}</span>
          </div>
          <div class="summary-row">
            <span>Platform Fee</span>
            <span>{{ formatPrice(cart.subtotal * 0.1, cart.currency) }}</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>{{ formatPrice(cart.subtotal * 1.1, cart.currency) }}</span>
          </div>
          <a mat-raised-button color="primary" class="checkout-btn" routerLink="/checkout">
            Proceed to Checkout
          </a>
          <a mat-button routerLink="/marketplace" class="continue-shopping">
            Continue Shopping
          </a>
        </mat-card>
      </div>
      
      <div class="empty-cart" *ngIf="!cart || cart.items.length === 0">
        <mat-icon>shopping_cart</mat-icon>
        <h2>Your cart is empty</h2>
        <p>Browse our marketplace to find amazing tickets</p>
        <a mat-raised-button color="primary" routerLink="/marketplace">
          Browse Tickets
        </a>
      </div>
    </div>
  `,
  styles: [`
    .cart-page {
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
    
    .cart-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: var(--space-6);
    }
    
    @media (max-width: 1024px) {
      .cart-content {
        grid-template-columns: 1fr;
      }
    }
    
    .cart-items {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    
    .cart-item {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-4);
    }
    
    .item-image {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: var(--radius-md);
    }
    
    .item-details {
      flex: 1;
    }
    
    .item-details h3 {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-1);
    }
    
    .item-meta {
      font-size: var(--text-sm);
      color: var(--color-ink-60);
      margin-bottom: var(--space-2);
    }
    
    .item-price {
      font-family: var(--font-heading);
      font-weight: 600;
      color: var(--color-primary);
    }
    
    .item-quantity {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    
    .item-quantity span {
      min-width: 24px;
      text-align: center;
      font-weight: 500;
    }
    
    .item-total {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 700;
      color: var(--color-ink-100);
      min-width: 100px;
      text-align: right;
    }
    
    .cart-summary {
      padding: var(--space-6);
      height: fit-content;
    }
    
    .cart-summary h3 {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-4);
    }
    
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: var(--space-3);
      color: var(--color-ink-70);
    }
    
    .summary-row.total {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-weight: 700;
      color: var(--color-ink-100);
      padding-top: var(--space-3);
      border-top: 1px solid var(--color-ink-20);
      margin-top: var(--space-3);
    }
    
    .checkout-btn {
      width: 100%;
      height: 48px;
      font-size: var(--text-base);
      font-weight: 600;
      margin-top: var(--space-4);
    }
    
    .continue-shopping {
      width: 100%;
      margin-top: var(--space-2);
    }
    
    .empty-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-12);
      text-align: center;
    }
    
    .empty-cart mat-icon {
      font-size: 80px;
      width: 80px;
      height: 80px;
      color: var(--color-ink-30);
      margin-bottom: var(--space-4);
    }
    
    .empty-cart h2 {
      font-family: var(--font-heading);
      font-size: var(--text-2xl);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-2);
    }
    
    .empty-cart p {
      color: var(--color-ink-60);
      margin-bottom: var(--space-6);
    }
  `]
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;

  constructor(
    private orderService: OrderService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.orderService.getCart().subscribe({
      next: (cart) => {
        this.cart = cart;
      }
    });
  }

  updateQuantity(item: CartItem, quantity: number): void {
    if (quantity < 1) return;
    
    this.orderService.updateCartItem(item.id, { quantity }).subscribe({
      next: () => {
        this.loadCart();
      }
    });
  }

  removeItem(itemId: string): void {
    this.orderService.removeFromCart(itemId).subscribe({
      next: () => {
        this.loadCart();
        this.snackBar.open('Item removed from cart', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      }
    });
  }

  formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price);
  }
}