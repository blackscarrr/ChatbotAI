import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-sellers',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="sellers-container">
      <h1>Seller Management</h1>
      <div *ngIf="loading" class="loading">Loading...</div>
      <table *ngIf="!loading && sellers.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Business Name</th>
            <th>Owner Email</th>
            <th>Tier</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let seller of sellers">
            <td>{{ seller.id }}</td>
            <td>{{ seller.business_name }}</td>
            <td>{{ seller.email }}</td>
            <td>{{ seller.tier_name }}</td>
            <td>
              <span class="status-badge" [class]="seller.status">{{ seller.status }}</span>
            </td>
            <td>
              <button (click)="viewSeller(seller)" class="btn-view">View</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="!loading && sellers.length === 0" class="no-data">No sellers found.</div>
    </div>
  `,
  styles: [`.sellers-container { padding: 20px; } table { width: 100%; border-collapse: collapse; } th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; } .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; } .status-badge.active { background: #28a745; color: white; } .btn-view { background: #007bff; color: white; padding: 5px 10px; border: none; cursor: pointer; } .no-data { text-align: center; padding: 40px; }`]
})
export class SellersComponent implements OnInit {
  sellers: any[] = [];
  loading = true;
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadSellers();
  }

  loadSellers() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/admin/sellers`).subscribe({
      next: (data: any) => {
        this.sellers = data.sellers || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  viewSeller(seller: any) {}
}

