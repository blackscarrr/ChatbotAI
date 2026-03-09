import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-tickets',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tickets-container">
      <h1>Ticket Management</h1>
      <div *ngIf="loading" class="loading">Loading...</div>
      <table *ngIf="!loading && tickets.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Seller</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let ticket of tickets">
            <td>{{ ticket.id }}</td>
            <td>{{ ticket.title }}</td>
            <td>{{ ticket.seller_name }}</td>
            <td>{{ ticket.price | currency }}</td>
            <td>
              <span class="status-badge" [class]="ticket.status">{{ ticket.status }}</span>
            </td>
            <td>
              <button (click)="viewTicket(ticket)" class="btn-view">View</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="!loading && tickets.length === 0" class="no-data">No tickets found.</div>
    </div>
  `,
  styles: [`.tickets-container { padding: 20px; } table { width: 100%; border-collapse: collapse; } th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; } .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; } .btn-view { background: #007bff; color: white; padding: 5px 10px; border: none; cursor: pointer; } .no-data { text-align: center; padding: 40px; }`]
})
export class AdminTicketsComponent implements OnInit {
  tickets: any[] = [];
  loading = true;
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/admin/tickets`).subscribe({
      next: (data: any) => {
        this.tickets = data.tickets || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  viewTicket(ticket: any) {}
}

