import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-campaigns',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="campaigns-container">
      <div class="header">
        <h1>Campaigns</h1>
        <a routerLink="/ads/campaigns/create" class="btn-primary">Create Campaign</a>
      </div>
      <div *ngIf="loading" class="loading">Loading...</div>
      <table *ngIf="!loading && campaigns.length > 0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Budget</th>
            <th>Spent</th>
            <th>Impressions</th>
            <th>Clicks</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let campaign of campaigns">
            <td>{{ campaign.name }}</td>
            <td>{{ campaign.budget | currency }}</td>
            <td>{{ campaign.spent | currency }}</td>
            <td>{{ campaign.impressions }}</td>
            <td>{{ campaign.clicks }}</td>
            <td>
              <span class="status-badge" [class]="campaign.status">{{ campaign.status }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="!loading && campaigns.length === 0" class="no-data">No campaigns found.</div>
    </div>
  `,
  styles: [`.campaigns-container { padding: 20px; } .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; } table { width: 100%; border-collapse: collapse; } th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; } .status-badge { padding: 4px 8px; border-radius: 4px; font-size: 0.85em; } .status-badge.active { background: #28a745; color: white; } .status-badge.paused { background: #ffc107; color: #000; } .btn-primary { background: #007bff; color: white; padding: 10px 20px; text-decoration: none; } .no-data { text-align: center; padding: 40px; }`]
})
export class CampaignsComponent implements OnInit {
  campaigns: any[] = [];
  loading = true;
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadCampaigns();
  }

  loadCampaigns() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/ads/campaigns`).subscribe({
      next: (data: any) => {
        this.campaigns = data.campaigns || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

