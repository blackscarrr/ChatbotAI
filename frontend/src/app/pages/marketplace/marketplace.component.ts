import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { TicketService } from '../../services/ticket.service';
import { Ticket, TicketSearchResult, TicketCategory, TICKET_CATEGORIES } from '../../models/ticket.model';

@Component({
  selector: 'app-marketplace',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatPaginatorModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="marketplace">
      <!-- Hero Section -->
      <div class="hero">
        <div class="hero-content">
          <h1>Discover Amazing Experiences</h1>
          <p>Find tickets for events, concerts, flights, holidays, and more</p>
          
          <!-- Search Bar -->
          <div class="search-bar">
            <mat-icon>search</mat-icon>
            <input 
              type="text" 
              placeholder="Search events, concerts, flights, holidays..."
              [formControl]="searchControl"
            >
          </div>
        </div>
      </div>
      
      <!-- Filters -->
      <div class="filters">
        <div class="filter-chips">
          <button 
            class="filter-chip" 
            [class.active]="!selectedCategory"
            (click)="selectCategory('')"
          >
            All
          </button>
          <button 
            *ngFor="let cat of categories"
            class="filter-chip"
            [class.active]="selectedCategory === cat.value"
            (click)="selectCategory(cat.value)"
          >
            <mat-icon>{{ cat.icon }}</mat-icon>
            {{ cat.label }}
          </button>
        </div>
        
        <div class="filter-controls">
          <mat-form-field appearance="outline" class="sort-select">
            <mat-label>Sort By</mat-label>
            <mat-select [formControl]="sortControl">
              <mat-option value="relevance">Relevance</mat-option>
              <mat-option value="newest">Newest</mat-option>
              <mat-option value="price_asc">Price: Low to High</mat-option>
              <mat-option value="price_desc">Price: High to Low</mat-option>
              <mat-option value="popularity">Popularity</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </div>
      
      <!-- Loading State -->
      <div class="loading-state" *ngIf="isLoading">
        <mat-spinner diameter="48"></mat-spinner>
        <p>Loading tickets...</p>
      </div>
      
      <!-- Tickets Grid -->
      <div class="tickets-grid" *ngIf="!isLoading">
        <mat-card 
          *ngFor="let ticket of tickets" 
          class="ticket-card"
          [routerLink]="['/tickets', ticket.id]"
        >
          <div class="ticket-image">
            <img 
              [src]="ticket.images?.[0]?.url || '/assets/images/placeholder-ticket.jpg'" 
              [alt]="ticket.title"
            >
            <span class="category-badge">{{ getCategoryLabel(ticket.category) }}</span>
            <span class="status-badge" *ngIf="ticket.status !== 'active'">
              {{ getStatusLabel(ticket.status) }}
            </span>
          </div>
          
          <div class="ticket-content">
            <div class="ticket-meta">
              <span class="ticket-date" *ngIf="ticket.start_datetime">
                <mat-icon>event</mat-icon>
                {{ formatDate(ticket.start_datetime) }}
              </span>
              <span class="ticket-location" *ngIf="ticket.location">
                <mat-icon>location_on</mat-icon>
                {{ ticket.location }}
              </span>
            </div>
            
            <h3 class="ticket-title">{{ ticket.title }}</h3>
            
            <div class="ticket-footer">
              <div class="ticket-seller" *ngIf="ticket.seller">
                <span class="seller-name">{{ ticket.seller.business_name }}</span>
                <span class="seller-rating" *ngIf="ticket.seller.rating > 0">
                  <mat-icon>star</mat-icon>
                  {{ ticket.seller.rating }}
                </span>
              </div>
              
              <div class="ticket-price">
                <span class="price">{{ formatPrice(ticket.price, ticket.currency) }}</span>
              </div>
            </div>
          </div>
        </mat-card>
      </div>
      
      <!-- Empty State -->
      <div class="empty-state" *ngIf="!isLoading && tickets.length === 0">
        <mat-icon>search_off</mat-icon>
        <h3>No tickets found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
      
      <!-- Pagination -->
      <mat-paginator
        *ngIf="!isLoading && totalCount > 0"
        [length]="totalCount"
        [pageSize]="pageSize"
        [pageSizeOptions]="[12, 24, 48]"
        [pageIndex]="pageIndex"
        (page)="onPageChange($event)"
        aria-label="Select page"
      ></mat-paginator>
    </div>
  `,
  styles: [`
    .marketplace {
      padding-bottom: var(--space-8);
    }
    
    .hero {
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
      padding: var(--space-12) var(--space-6);
      margin: calc(-1 * var(--space-6));
      margin-bottom: var(--space-8);
      text-align: center;
    }
    
    .hero-content {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .hero h1 {
      font-family: var(--font-heading);
      font-size: var(--text-4xl);
      font-weight: 700;
      color: white;
      margin-bottom: var(--space-4);
    }
    
    .hero p {
      font-size: var(--text-lg);
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: var(--space-8);
    }
    
    .search-bar {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      max-width: 600px;
      margin: 0 auto;
      padding: var(--space-4) var(--space-6);
      background: white;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-elevated);
    }
    
    .search-bar mat-icon {
      color: var(--color-ink-50);
    }
    
    .search-bar input {
      flex: 1;
      border: none;
      outline: none;
      font-size: var(--text-base);
      font-family: var(--font-body);
      color: var(--color-ink-100);
    }
    
    .search-bar input::placeholder {
      color: var(--color-ink-50);
    }
    
    .filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
      margin-bottom: var(--space-6);
      flex-wrap: wrap;
    }
    
    .filter-chips {
      display: flex;
      gap: var(--space-2);
      flex-wrap: wrap;
    }
    
    .filter-chip {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-4);
      background: white;
      border: 1px solid var(--color-ink-20);
      border-radius: var(--radius-full);
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--color-ink-70);
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    
    .filter-chip:hover {
      border-color: var(--color-primary);
      color: var(--color-primary);
    }
    
    .filter-chip.active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: white;
    }
    
    .filter-chip mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }
    
    .sort-select {
      width: 180px;
    }
    
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-12);
      color: var(--color-ink-60);
    }
    
    .loading-state p {
      margin-top: var(--space-4);
    }
    
    .tickets-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: var(--space-5);
      margin-bottom: var(--space-8);
    }
    
    .ticket-card {
      cursor: pointer;
      overflow: hidden;
      transition: transform var(--transition-normal), box-shadow var(--transition-normal);
    }
    
    .ticket-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-hover);
    }
    
    .ticket-image {
      position: relative;
      aspect-ratio: 3/4;
      overflow: hidden;
    }
    
    .ticket-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform var(--transition-normal);
    }
    
    .ticket-card:hover .ticket-image img {
      transform: scale(1.02);
    }
    
    .category-badge {
      position: absolute;
      top: var(--space-3);
      left: var(--space-3);
      padding: var(--space-1) var(--space-3);
      background: var(--color-primary);
      color: white;
      font-size: var(--text-xs);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-radius: var(--radius-sm);
    }
    
    .status-badge {
      position: absolute;
      top: var(--space-3);
      right: var(--space-3);
      padding: var(--space-1) var(--space-3);
      background: var(--color-warning);
      color: white;
      font-size: var(--text-xs);
      font-weight: 600;
      border-radius: var(--radius-sm);
    }
    
    .ticket-content {
      padding: var(--space-4);
    }
    
    .ticket-meta {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
      margin-bottom: var(--space-3);
    }
    
    .ticket-date,
    .ticket-location {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      font-size: var(--text-sm);
      color: var(--color-ink-60);
    }
    
    .ticket-date mat-icon,
    .ticket-location mat-icon {
      font-size: 14px;
      width: 14px;
      height: 14px;
    }
    
    .ticket-title {
      font-family: var(--font-heading);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--color-ink-100);
      margin-bottom: var(--space-4);
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    
    .ticket-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: var(--space-3);
      border-top: 1px solid var(--color-ink-20);
    }
    
    .ticket-seller {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    
    .seller-name {
      font-size: var(--text-sm);
      color: var(--color-ink-70);
    }
    
    .seller-rating {
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: var(--text-sm);
      color: var(--color-accent);
    }
    
    .seller-rating mat-icon {
      font-size: 14px;
      width: 14px;
      height: 14px;
    }
    
    .ticket-price .price {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      font-weight: 700;
      color: var(--color-primary);
    }
    
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-12);
      text-align: center;
    }
    
    .empty-state mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: var(--color-ink-40);
      margin-bottom: var(--space-4);
    }
    
    .empty-state h3 {
      font-family: var(--font-heading);
      font-size: var(--text-xl);
      color: var(--color-ink-80);
      margin-bottom: var(--space-2);
    }
    
    .empty-state p {
      color: var(--color-ink-60);
    }
  `]
})
export class MarketplaceComponent implements OnInit {
  tickets: Ticket[] = [];
  categories = TICKET_CATEGORIES;
  selectedCategory = '';
  isLoading = true;
  totalCount = 0;
  pageIndex = 0;
  pageSize = 12;
  
  searchControl = this.fb.control('');
  sortControl = this.fb.control('relevance');
  filterForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService
  ) {
    this.filterForm = this.fb.group({
      search: [''],
      category: [''],
      sort: ['relevance']
    });
  }

  ngOnInit(): void {
    this.loadTickets();
    
    // Subscribe to search input changes
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadTickets();
    });
    
    // Subscribe to sort changes
    this.sortControl.valueChanges.subscribe(() => {
      this.pageIndex = 0;
      this.loadTickets();
    });
  }

  loadTickets(): void {
    this.isLoading = true;
    
    const params = {
      query: this.searchControl.value || undefined,
      category: this.selectedCategory as TicketCategory || undefined,
      sort_by: this.sortControl.value as any,
      page: this.pageIndex + 1,
      page_size: this.pageSize
    };
    
    this.ticketService.searchTickets(params).subscribe({
      next: (result: TicketSearchResult) => {
        this.tickets = result.tickets;
        this.totalCount = result.total_count;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.tickets = [];
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.pageIndex = 0;
    this.loadTickets();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadTickets();
  }

  getCategoryLabel(category: string): string {
    const cat = this.categories.find(c => c.value === category);
    return cat?.label || category;
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      draft: 'Draft',
      pending: 'Pending',
      active: 'Active',
      sold_out: 'Sold Out',
      expired: 'Expired',
      archived: 'Archived',
      rejected: 'Rejected'
    };
    return labels[status] || status;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price);
  }
}