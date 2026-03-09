import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SellerService, SellerProfile } from '../../../services/seller.service';

@Component({
  selector: 'app-subscription',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="subscription-container">
      <h1>Subscription</h1>
      
      <div *ngIf="loading" class="loading">Loading...</div>
      
      <div *ngIf="!loading && currentTier" class="current-tier">
        <h2>Current Plan</h2>
        <div class="tier-card current">
          <h3>{{ currentTier.name }}</h3>
          <p class="tier-price">{{ currentTier.price | currency }}/month</p>
          <ul class="tier-features">
            <li *ngFor="let feature of currentTier.features">{{ feature }}</li>
          </ul>
          <p class="tier-status">Status: {{ sellerProfile?.status }}</p>
        </div>
      </div>
      
      <div class="available-tiers">
        <h2>Available Plans</h2>
        <div class="tiers-grid">
          <div *ngFor="let tier of tiers" class="tier-card" [class.current]="currentTier?.id === tier.id">
            <h3>{{ tier.name }}</h3>
            <p class="tier-price">{{ tier.price | currency }}/month</p>
            <ul class="tier-features">
              <li *ngFor="let feature of tier.features">{{ feature }}</li>
            </ul>
            <button *ngIf="currentTier?.id !== tier.id" 
                    (click)="subscribeToTier(tier.id)" 
                    [disabled]="subscribing"
                    class="btn-primary">
              {{ subscribing ? 'Subscribing...' : 'Subscribe' }}
            </button>
            <span *ngIf="currentTier?.id === tier.id" class="current-badge">Current Plan</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .subscription-container { padding: 20px; }
    .current-tier { margin-bottom: 40px; }
    .tier-card { background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
    .tier-card.current { border: 2px solid #007bff; }
    .tier-price { font-size: 1.5em; font-weight: bold; color: #007bff; }
    .tier-features { list-style: none; padding: 0; margin: 15px 0; }
    .tier-features li { padding: 5px 0; }
    .tier-features li::before { content: "✓ "; color: #28a745; }
    .tiers-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .btn-primary { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; width: 100%; }
    .btn-primary:disabled { background: #ccc; }
    .current-badge { display: block; text-align: center; color: #28a745; font-weight: bold; }
  `]
})
export class SubscriptionComponent implements OnInit {
  sellerProfile: SellerProfile | null = null;
  currentTier: any = null;
  tiers: any[] = [];
  loading = true;
  subscribing = false;

  constructor(private sellerService: SellerService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    
    this.sellerService.getProfile().subscribe({
      next: (profile) => {
        this.sellerProfile = profile;
        if (profile?.tier_id) {
          this.loadCurrentTier(profile.tier_id);
        }
        this.loadTiers();
      },
      error: () => {
        this.loadTiers();
        this.loading = false;
      }
    });
  }

  loadCurrentTier(tierId: string) {
    this.sellerService.getTiers().subscribe({
      next: (tiers) => {
        this.currentTier = tiers.find((t: any) => t.id === tierId);
      }
    });
  }

  loadTiers() {
    this.sellerService.getTiers().subscribe({
      next: (data) => {
        this.tiers = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  subscribeToTier(tierId: string) {
    this.subscribing = true;
    this.sellerService.subscribeToTier(tierId).subscribe({
      next: () => {
        this.subscribing = false;
        this.loadData();
      },
      error: () => {
        this.subscribing = false;
        alert('Failed to subscribe to tier');
      }
    });
  }
}

