import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TicketService } from '../../../services/ticket.service';
import { OrderService } from '../../../services/order.service';
import { Ticket, TicketDetail } from '../../../models/ticket.model';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatCardModule, MatButtonModule, MatIconModule, MatInputModule],
  template: `
    <div class="ticket-detail" *ngIf="ticket">
      <div class="breadcrumb">
        <a routerLink="/marketplace">Marketplace</a>
        <mat-icon>chevron_right</mat-icon>
        <span>{{ ticket.title }}</span>
      </div>
      
      <div class="detail-grid">
        <div class="image-section">
          <div class="main-image">
            <img [src]="ticket.images?.[0]?.url || '/assets/images/placeholder-ticket.jpg'" [alt]="ticket.title">
          </div>
          <div class="image-thumbnails" *ngIf="ticket.images && ticket.images.length > 1">
            <img 
              *ngFor="let image of ticket.images" 
              [src]="image.url" 
              [alt]="ticket.title"
              class="thumbnail"
            >
          </div>
        </div>
        
        <div class="info-section">
          <div class="ticket-header">
            <span class="category-badge">{{ getCategoryLabel(ticket.category) }}</span>
            <h1>{{ ticket.title }}</h1>
            <div class="seller-info" *ngIf="ticket.seller">
              <span>Sold by <strong>{{ ticket.seller.business_name }}</strong></span>
              <span class="rating" *ngIf="ticket.seller.rating > 0">
                <mat-icon>star</mat-icon>
                {{ ticket.seller.rating }}
              </span>
            </div>
          </div>
          
          <div class="ticket-meta">
            <div class="meta-item" *ngIf="ticket.start_datetime">
              <mat-icon>event</mat-icon>
              <div>
                <span class="label">Date & Time</span>
                <span class="value">{{ formatDate(ticket.start_datetime) }}</span>
              </div>
            </div>
            <div class="meta-item" *ngIf="ticket.location">
              <mat-icon>location_on</mat-icon>
              <div>
                <span class="label">Location</span>
                <span class="value">{{ ticket.location }}</span>
              </div>
            </div>
            <div class="meta-item">
              <mat-icon>inventory</mat-icon>
              <div>
                <span class="label">Availability</span>
                <span class="value">{{ ticket.quantity_available }} tickets left</span>
              </div>
            </div>
          </div>
          
          <div class="description">
            <h3>Description</h3>
            <p>{{ ticket.description }}</p>
          </div>
          
          <div class="purchase-section">
            <div class="price">
              <span class="amount">{{ formatPrice(ticket.price, ticket.currency) }}</span>
              <span class="per-ticket">per ticket</span>
            </div>
            
            <form [formGroup]="quantityForm" class="quantity-form">
              <mat-form-field appearance="outline">
                <mat-label>Quantity</mat-label>
                <input matInput type="number" formControlName="quantity" min="1" [max]="ticket.quantity_available">
              </mat-form-field>
            </form>
            
            <button 
              mat-raised-button 
              color="primary" 
              class="add-to-cart-btn"
              (click)="addToCart()"
              [disabled]="ticket.quantity_available === 0"
            >
              <mat-icon>shopping_cart</mat-icon>
              {{ ticket.quantity_available === 0 ? 'Sold Out' : 'Add to Cart' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ticket-detail {
      padding-bottom: var(--space-8);
    }
    
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      margin-bottom: var(--space-6);
      color: var(--color-ink-60);
    }
    
    .breadcrumb a {
      color: var(--color-primary);
      text-decoration: none;
    }
    
    .breadcrumb a:hover {
      text-decoration: underline;
    }
    
    .breadcrumb mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }
    
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-8);
    }
    
    @media (max-width: 1024px) {
      .detail-grid {
        grid-template-columns: 1fr;
      }
    }
    
    .image-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    
    .main-image {
      aspect-ratio: 3/4;
      border-radius: var(--radius-lg);
      overflow: hidden;
    }
    
    .main-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .image-thumbnails {
      display: flex;
      gap: var(--space-2);
    }
    
    .thumbnail {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: var(--radius-md);
      cursor: pointer;
      opacity: 0.7;
      transition: opacity var(--transition-fast);
    }
    
    .thumbnail:hover {
      opacity: 1;
    }
    
    .info-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }
    
    .ticket-header {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
    
    .category-badge {
      display: inline-flex;
      padding: var(--space-1) var(--space-3);
      background: var(--color-primary);
      color: white;
      font-size: var(--text-xs);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-radius: var(--radius-sm);
      width: fit-content;
    }
    
    .ticket-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin: 0;
    }
    
    .seller-info {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      color: var(--color-ink-70);
    }
    
    .rating {
      display: flex;
      align-items: center;
      gap: 2px;
      color: var(--color-accent);
    }
    
    .rating mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }
    
    .ticket-meta {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
      padding: var(--space-5);
      background: var(--color-ink-10);
      border-radius: var(--radius-lg);
    }
    
    .meta-item {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
    }
    
    .meta-item mat-icon {
      color: var(--color-primary);
    }
    
    .meta-item div {
      display: flex;
      flex-direction: column;
    }
    
    .meta-item .label {
      font-size: var(--text-sm);
      color: var(--color-ink-60);
    }
    
    .meta-item .value {
      font-weight: 500;
      color: var(--color-ink-100);
    }
    
    .description h3 {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-3);
    }
    
    .description p {
      color: var(--color-ink-70);
      line-height: 1.6;
    }
    
    .purchase-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
      padding: var(--space-6);
      background: var(--color-surface);
      border: 1px solid var(--color-ink-20);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-resting);
    }
    
    .price {
      display: flex;
      align-items: baseline;
      gap: var(--space-2);
    }
    
    .price .amount {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--color-primary);
    }
    
    .price .per-ticket {
      color: var(--color-ink-60);
    }
    
    .quantity-form {
      width: 120px;
    }
    
    .add-to-cart-btn {
      height: 48px;
      font-size: var(--text-base);
      font-weight: 600;
    }
  `]
})
export class TicketDetailComponent implements OnInit {
  ticket: Ticket | null = null;
  quantityForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private ticketService: TicketService,
    private orderService: OrderService,
    private snackBar: MatSnackBar
  ) {
    this.quantityForm = this.fb.group({
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    const ticketId = this.route.snapshot.paramMap.get('id');
    if (ticketId) {
      this.loadTicket(ticketId);
    }
  }

  loadTicket(id: string): void {
    this.ticketService.getTicket(id).subscribe({
      next: (detail: TicketDetail) => {
        this.ticket = detail.ticket;
      }
    });
  }

  addToCart(): void {
    if (!this.ticket || this.quantityForm.invalid) {
      return;
    }

    const quantity = this.quantityForm.value.quantity;
    
    this.orderService.addToCart({
      ticket_id: this.ticket.id,
      quantity: quantity
    }).subscribe({
      next: () => {
        this.snackBar.open('Added to cart', 'View Cart', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        }).onAction().subscribe(() => {
          this.router.navigate(['/cart']);
        });
      },
      error: (error) => {
        this.snackBar.open(error || 'Failed to add to cart', 'Close', {
          duration: 5000,
          horizontalPosition: 'end',
          verticalPosition: 'top'
        });
      }
    });
  }

  getCategoryLabel(category: string): string {
    const labels: Record<string, string> = {
      events: 'Events',
      concerts: 'Concerts',
      flights: 'Flights',
      holidays: 'Holidays',
      sports: 'Sports',
      theater: 'Theater',
      other: 'Other'
    };
    return labels[category] || category;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price);
  }
}