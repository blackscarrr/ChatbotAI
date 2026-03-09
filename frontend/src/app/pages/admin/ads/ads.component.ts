import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-ads',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ads-container">
      <h1>Ad Management</h1>
      <div *ngIf="loading" class="loading">Loading...</div>
      <table *ngIf="!loading && ads.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Advertiser</th>
            <th>Budget</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let ad of ads">
            <td>{{ ad.id }}</td>
            <td>{{ ad.title }}</td>
            <td>{{ ad.advertiser_name }}</td>
            <td>{{ ad.budget | currency }}</td>
            <td>
              <span class="status-badge" [class]="ad.status">{{ ad.status }}</span>
            </td>
            <td>
              <button (click)="viewAd(ad)" class="btn-view">View</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="!loading && ads.length === 0" class="no-data">No ads found.</div>
    </div>
  `,
  styles: [`.ads-container { padding: 20px; } table { width: 100%; border-collapse: collapse; } th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; } .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; } .btn-view { background: #007bff; color: white; padding: 5px 10px; border: none; cursor: pointer; } .no-data { text-align: center; padding: 40px; }`]
})
export class AdminAdsComponent implements OnInit {
  ads: any[] = [];
  loading = true;
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadAds();
  }

  loadAds() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/admin/ads`).subscribe({
      next: (data: any) => {
        this.ads = data.ads || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  viewAd(ad: any) {}
}

