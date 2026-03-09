import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface SellerProfile {
  id?: string;
  user_id?: string;
  business_name?: string;
  description?: string;
  phone_number?: string;
  address?: string;
  tax_id?: string;
  tier_id?: string;
  tier_name?: string;
  status?: string;
  verified_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface SellerStats {
  total_tickets: number;
  active_tickets: number;
  total_sales: number;
  total_revenue: number;
  pending_payouts: number;
  completed_payouts: number;
}

export interface UpdateSellerProfileRequest {
  business_name?: string;
  description?: string;
  phone_number?: string;
  address?: string;
  tax_id?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SellerService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // Seller Profile
  getProfile(): Observable<SellerProfile | null> {
    return this.http.get<SellerProfile | null>(`${this.apiUrl}/sellers/me`);
  }

  updateProfile(data: UpdateSellerProfileRequest): Observable<SellerProfile> {
    return this.http.put<SellerProfile>(`${this.apiUrl}/sellers/me`, data);
  }

  // Seller Stats
  getStats(): Observable<SellerStats> {
    return this.http.get<SellerStats>(`${this.apiUrl}/sellers/me/stats`);
  }

  // Tiers
  getTiers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/seller-tiers`);
  }

  subscribeToTier(tierId: string): Observable<SellerProfile> {
    return this.http.post<SellerProfile>(`${this.apiUrl}/sellers/me/subscribe`, { tier_id: tierId });
  }

  // Payouts
  getPayouts(params?: { status?: string; page?: number; page_size?: number }): Observable<any> {
    let httpParams = new HttpParams();
    if (params?.status) httpParams = httpParams.set('status', params.status);
    if (params?.page) httpParams = httpParams.set('page', params.page.toString());
    if (params?.page_size) httpParams = httpParams.set('page_size', params.page_size.toString());
    
    return this.http.get(`${this.apiUrl}/sellers/me/payouts`, { params: httpParams });
  }

  requestPayout(amount: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/sellers/me/payouts`, { amount });
  }
}

