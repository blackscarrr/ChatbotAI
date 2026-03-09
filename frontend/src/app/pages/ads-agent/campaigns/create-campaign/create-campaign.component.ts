import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-create-campaign',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="create-campaign-container">
      <h1>Create Campaign</h1>
      <form (ngSubmit)="createCampaign()" class="campaign-form">
        <div class="form-group">
          <label>Campaign Name</label>
          <input type="text" [(ngModel)]="campaign.name" name="name" required />
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea [(ngModel)]="campaign.description" name="description" rows="3"></textarea>
        </div>
        <div class="form-group">
          <label>Budget</label>
          <input type="number" [(ngModel)]="campaign.budget" name="budget" required />
        </div>
        <div class="form-group">
          <label>Target Audience</label>
          <select [(ngModel)]="campaign.targetAudience" name="targetAudience">
            <option value="all">All Users</option>
            <option value="sellers">Sellers</option>
            <option value="buyers">Buyers</option>
          </select>
        </div>
        <div class="form-group">
          <label>Start Date</label>
          <input type="date" [(ngModel)]="campaign.startDate" name="startDate" />
        </div>
        <div class="form-group">
          <label>End Date</label>
          <input type="date" [(ngModel)]="campaign.endDate" name="endDate" />
        </div>
        <div class="form-actions">
          <button type="submit" [disabled]="submitting" class="btn-primary">
            {{ submitting ? 'Creating...' : 'Create Campaign' }}
          </button>
          <a routerLink="/ads/campaigns" class="btn-secondary">Cancel</a>
        </div>
      </form>
    </div>
  `,
  styles: [`.create-campaign-container { padding: 20px; max-width: 600px; } .form-group { margin-bottom: 15px; } .form-group label { display: block; margin-bottom: 5px; font-weight: bold; } .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 8px; border: 1px solid #ddd; } .form-actions { display: flex; gap: 10px; } .btn-primary { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; } .btn-primary:disabled { background: #ccc; } .btn-secondary { background: #6c757d; color: white; padding: 10px 20px; text-decoration: none; }`]
})
export class CreateCampaignComponent implements OnInit {
  campaign = { name: '', description: '', budget: 0, targetAudience: 'all', startDate: '', endDate: '' };
  submitting = false;
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {}

  createCampaign() {
    this.submitting = true;
    this.http.post(`${this.apiUrl}/ads/campaigns`, this.campaign).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/ads/campaigns']);
      },
      error: () => {
        this.submitting = false;
        alert('Failed to create campaign');
      }
    });
  }
}

