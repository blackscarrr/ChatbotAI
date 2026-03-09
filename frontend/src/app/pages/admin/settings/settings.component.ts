import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-container">
      <h1>Admin Settings</h1>
      <div class="settings-section">
        <h2>Platform Settings</h2>
        <div class="form-group">
          <label>Platform Name</label>
          <input type="text" [(ngModel)]="settings.platformName" />
        </div>
        <div class="form-group">
          <label>Support Email</label>
          <input type="email" [(ngModel)]="settings.supportEmail" />
        </div>
        <div class="form-group">
          <label>Platform Fee (%)</label>
          <input type="number" [(ngModel)]="settings.platformFee" />
        </div>
        <button (click)="saveSettings()" class="btn-primary">Save Settings</button>
      </div>
    </div>
  `,
  styles: [`.settings-container { padding: 20px; } .settings-section { background: #f8f9fa; padding: 20px; border-radius: 8px; } .form-group { margin-bottom: 15px; } .form-group label { display: block; margin-bottom: 5px; font-weight: bold; } .form-group input { width: 100%; padding: 8px; border: 1px solid #ddd; } .btn-primary { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; }`]
})
export class SettingsComponent {
  settings = {
    platformName: 'Ticket Marketplace',
    supportEmail: 'support@example.com',
    platformFee: 10
  };

  saveSettings() {
    alert('Settings saved!');
  }
}

