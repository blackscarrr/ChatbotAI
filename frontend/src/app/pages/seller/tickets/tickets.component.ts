import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { TicketService } from '../../../services/ticket.service';
import { Ticket, TICKET_STATUS_LABELS, TICKET_STATUS_COLORS } from '../../../models/ticket.model';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatTableModule, MatChipsModule, MatMenuModule],
  template: `
    <div class="tickets-page">
      <div class="page-header">
        <div>
          <h1>My Tickets</h1>
          <p class="text-muted">Manage your ticket listings</p>
        </div>
        <a mat-raised-button color="primary" routerLink="/seller/tickets/create">
          <mat-icon>add</mat-icon>
          Create Ticket
        </a>
      </div>
      
      <mat-card class="tickets-card">
        <table mat-table [dataSource]="tickets" class="tickets-table">
          <ng-container matColumnDef="image">
            <th mat-header-cell *matHeaderCellDef></th>
            <td mat-cell *matCellDef="let ticket">
              <img [src]="ticket.images?.[0]?.url || '/assets/images/placeholder-ticket.jpg'" [alt]="ticket.title" class="ticket-thumb">
            </td>
          </ng-container>
          
          <ng-container matColumnDef="title">
            <th mat-header-cell *matHeaderCellDef>Title</th>
            <td mat-cell *matCellDef="let ticket">
              <div class="ticket-info">
                <span class="ticket-name">{{ ticket.title }}</span>
                <span class="ticket-category">{{ getCategoryLabel(ticket.category) }}</span>
              </div>
            </td>
          </ng-container>
          
          <ng-container matColumnDef="price">
            <th mat-header-cell *matHeaderCellDef>Price</th>
            <td mat-cell *matCellDef="let ticket">
              <span class="price">{{ formatPrice(ticket.price, ticket.currency) }}</span>
            </td>
          </ng-container>
          
          <ng-container matColumnDef="quantity">
            <th mat-header-cell *matHeaderCellDef>Quantity</th>
            <td mat-cell *matCellDef="let ticket">
              {{ ticket.quantity_available }} / {{ ticket.quantity_total }}
            </td>
          </ng-container>
          
          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let ticket">
              <span class="status-pill" [class]="'status-' + getStatusColor(ticket.status)">
                {{ getStatusLabel(ticket.status) }}
              </span>
            </td>
          </ng-container>
          
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef></th>
            <td mat-cell *matCellDef="let ticket">
              <button mat-icon-button [matMenuTriggerFor]="menu">
                <mat-icon>more_vert</mat-icon>
              </button>
              <mat-menu #menu="matMenu">
                <a mat-menu-item [routerLink]="['/tickets', ticket.id]">
                  <mat-icon>visibility</mat-icon>
                  <span>View</span>
                </a>
                <a mat-menu-item [routerLink]="['/seller/tickets/edit', ticket.id]">
                  <mat-icon>edit</mat-icon>
                  <span>Edit</span>
                </a>
                <button mat-menu-item (click)="deleteTicket(ticket.id)" *ngIf="ticket.status === 'draft'">
                  <mat-icon>delete</mat-icon>
                  <span>Delete</span>
                </button>
              </mat-menu>
            </td>
          </ng-container>
          
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        
        <div class="empty-state" *ngIf="tickets.length === 0">
          <mat-icon>confirmation_number</mat-icon>
          <h3>No tickets yet</h3>
          <p>Create your first ticket listing to get started</p>
          <a mat-raised-button color="primary" routerLink="/seller/tickets/create">
            Create Ticket
          </a>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    .tickets-page {
      padding-bottom: var(--space-8);
    }
    
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-6);
    }
    
    .page-header h1 {
      font-family: var(--font-heading);
      font-size: var(--text-3xl);
      font-weight: 700;
      color: var(--color-ink-100);
      margin-bottom: var(--space-1);
    }
    
    .tickets-card {
      overflow: hidden;
    }
    
    .tickets-table {
      width: 100%;
    }
    
    .ticket-thumb {
      width: 48px;
      height: 48px;
      object-fit: cover;
      border-radius: var(--radius-sm);
    }
    
    .ticket-info {
      display: flex;
      flex-direction: column;
    }
    
    .ticket-name {
      font-weight: 500;
      color: var(--color-ink-100);
    }
    
    .ticket-category {
      font-size: var(--text-sm);
      color: var(--color-ink-60);
    }
    
    .price {
      font-family: var(--font-heading);
      font-weight: 600;
      color: var(--color-primary);
    }
    
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      font-size: var(--text-sm);
      font-weight: 500;
      border-radius: var(--radius-full);
    }
    
    .status-success {
      background: var(--color-success-bg);
      color: var(--color-success);
    }
    
    .status-warning {
      background: var(--color-warning-bg);
      color: var(--color-warning);
    }
    
    .status-danger {
      background: var(--color-danger-bg);
      color: var(--color-danger);
    }
    
    .status-info {
      background: var(--color-info-bg);
      color: var(--color-info);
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
      margin-bottom: var(--space-6);
    }
  `]
})
export class TicketsComponent implements OnInit {
  tickets: Ticket[] = [];
  displayedColumns = ['image', 'title', 'price', 'quantity', 'status', 'actions'];

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketService.getMyTickets().subscribe({
      next: (result) => {
        this.tickets = result.tickets;
      }
    });
  }

  deleteTicket(id: string): void {
    // TODO: Implement delete with confirmation dialog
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

  getStatusLabel(status: string): string {
    return TICKET_STATUS_LABELS[status as keyof typeof TICKET_STATUS_LABELS] || status;
  }

  getStatusColor(status: string): string {
    return TICKET_STATUS_COLORS[status as keyof typeof TICKET_STATUS_COLORS] || 'default';
  }

  formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(price);
  }
}