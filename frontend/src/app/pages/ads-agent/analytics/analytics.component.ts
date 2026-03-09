import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-ads-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="analytics-container">
      <h1>Ad Analytics</h1>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Impressions</h3>
          <p class="stat-value">{{ analytics.totalImpressions }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Clicks</h3>
          <p class="stat-value">{{ analytics.totalClicks }}</p>
        </div>
        <div class="stat-card">
          <h3>Click Rate</h3>
          <p class="stat-value">{{ analytics.clickRate | number:'1.2-2' }}%</p>
        </div>
        <div class="stat-card">
          <h3>Average CPC</h3>
          <p class="stat-value">{{ analytics.avgCpc | currency }}</p>
        </div>
      </div>
      <div class="chart-section">
        <h2>Performance Over Time</h2>
        <p>No data available yet.</p>
      </div>
    </div>
  `,
  styles: [`.analytics-container { padding: 20px; } .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; } .stat-card { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; } .stat-card h3 { margin: 0 0 10px; color: #666; font-size: 0.9em; } .stat-value { font-size: 1.8em; font-weight: bold; color: #333; margin: 0; } .chart-section { background: #f8f9fa; padding: 20px; border-radius: 8px; }`]
})
export class AdsAnalyticsComponent implements OnInit {
  analytics = { totalImpressions: 0, totalClicks: 0, clickRate: 0, avgCpc: 0 };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadAnalytics();
  }

  loadAnalytics() {
    this.http.get(`${environment.apiUrl}/ads/analytics`).subscribe({
      next: (data: any) => {
        this.analytics = data;
      }
    });
  }
}

