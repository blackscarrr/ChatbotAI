import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-ads-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1>Ads Dashboard</h1>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Active Campaigns</h3>
          <p class="stat-value">{{ stats.activeCampaigns }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Impressions</h3>
          <p class="stat-value">{{ stats.totalImpressions }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Clicks</h3>
          <p class="stat-value">{{ stats.totalClicks }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Spent</h3>
          <p class="stat-value">{{ stats.totalSpent | currency }}</p>
        </div>
      </div>
      <div class="recent-campaigns">
        <h2>Recent Campaigns</h2>
        <p>No campaigns yet. Create your first campaign!</p>
      </div>
    </div>
  `,
  styles: [`.dashboard-container { padding: 20px; } .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; } .stat-card { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; } .stat-card h3 { margin: 0 0 10px; color: #666; font-size: 0.9em; } .stat-value { font-size: 1.8em; font-weight: bold; color: #333; margin: 0; } .recent-campaigns { background: #f8f9fa; padding: 20px; border-radius: 8px; }`]
})
export class AdsDashboardComponent implements OnInit {
  stats = { activeCampaigns: 0, totalImpressions: 0, totalClicks: 0, totalSpent: 0 };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.http.get(`${environment.apiUrl}/ads/stats`).subscribe({
      next: (data: any) => {
        this.stats = data;
      }
    });
  }
}

