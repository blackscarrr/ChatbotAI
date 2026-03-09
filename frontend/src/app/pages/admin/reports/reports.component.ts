import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="reports-container">
      <h1>Reports & Analytics</h1>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Users</h3>
          <p class="stat-value">{{ stats.totalUsers }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Sellers</h3>
          <p class="stat-value">{{ stats.totalSellers }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Revenue</h3>
          <p class="stat-value">{{ stats.totalRevenue | currency }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Tickets Sold</h3>
          <p class="stat-value">{{ stats.totalTicketsSold }}</p>
        </div>
      </div>
      <div class="report-section">
        <h2>Recent Activity</h2>
        <p>No recent activity to display.</p>
      </div>
    </div>
  `,
  styles: [`.reports-container { padding: 20px; } .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; } .stat-card { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; } .stat-card h3 { margin: 0 0 10px; color: #666; font-size: 0.9em; } .stat-value { font-size: 1.8em; font-weight: bold; color: #333; margin: 0; } .report-section { background: #f8f9fa; padding: 20px; border-radius: 8px; }`]
})
export class ReportsComponent implements OnInit {
  stats = { totalUsers: 0, totalSellers: 0, totalRevenue: 0, totalTicketsSold: 0 };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.http.get(`${environment.apiUrl}/admin/stats`).subscribe({
      next: (data: any) => {
        this.stats = data;
      }
    });
  }
}

