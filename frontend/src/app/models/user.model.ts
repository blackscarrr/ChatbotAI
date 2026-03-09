export type UserRole = 'admin' | 'seller' | 'buyer' | 'ads_agent';
export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  phone?: string;
  avatar_url?: string;
  status: UserStatus;
  email_verified_at?: string;
  accepted_terms_at?: string;
  last_login_at?: string;
  created_at: string;
  updated_at: string;
  seller_profile?: Seller;
}

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  phone?: string;
  avatar_url?: string;
  status: UserStatus;
  email_verified: boolean;
  terms_accepted: boolean;
  created_at: string;
  seller_profile?: Seller;
}

export interface Seller {
  id: string;
  user_id: string;
  business_name: string;
  description?: string;
  logo_url?: string;
  website?: string;
  payout_method?: PayoutMethod;
  tier_id: string;
  tier?: Tier;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  rejection_reason?: string;
  balance: number;
  total_sales: number;
  total_revenue: number;
  rating: number;
  review_count: number;
  subscription_id?: string;
  subscription_ends_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PayoutMethod {
  type: 'bank_transfer' | 'paypal' | 'stripe_connect';
  bank_name?: string;
  account_number?: string;
  account_name?: string;
  paypal_email?: string;
  stripe_account_id?: string;
}

export interface Tier {
  id: string;
  name: string;
  description?: string;
  ticket_limit: number;
  monthly_fee: number;
  yearly_fee: number;
  platform_fee_percent: number;
  features: string[];
  priority_support: boolean;
  featured_listings: boolean;
  analytics_access: boolean;
  api_access: boolean;
  ad_priority_days: number;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  accept_terms: boolean;
  role?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_at: string;
  user: UserProfile;
}

export interface UpdateUserRequest {
  first_name?: string;
  last_name?: string;
  phone?: string;
}

export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}