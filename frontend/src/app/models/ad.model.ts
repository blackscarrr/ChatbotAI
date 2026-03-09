export type AdStatus = 'draft' | 'pending' | 'active' | 'paused' | 'completed' | 'cancelled' | 'rejected';
export type AdPlacement = 'homepage' | 'search' | 'listing' | 'sidebar';
export type AdTier = 'basic' | 'premium' | 'enterprise';

export interface AdCampaign {
  id: string;
  agent_id: string;
  name: string;
  description?: string;
  creative_url: string;
  target_url: string;
  placement: AdPlacement;
  tier: AdTier;
  start_date: string;
  end_date: string;
  budget: number;
  currency: string;
  status: AdStatus;
  rejection_reason?: string;
  impressions_limit?: number;
  impressions_count: number;
  clicks_count: number;
  stripe_payment_id?: string;
  created_at: string;
  updated_at: string;
  agent?: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
  };
}

export interface CreateAdRequest {
  name: string;
  description?: string;
  creative_url: string;
  target_url: string;
  placement: AdPlacement;
  tier: AdTier;
  start_date: string;
  end_date: string;
}

export interface UpdateAdRequest {
  name?: string;
  description?: string;
  creative_url?: string;
  target_url?: string;
  placement?: AdPlacement;
  start_date?: string;
  end_date?: string;
}

export interface AdAnalytics {
  campaign_id: string;
  impressions: number;
  clicks: number;
  ctr: number;
  spend: number;
  average_cpc: number;
  daily_stats: DailyAdStat[];
}

export interface DailyAdStat {
  date: string;
  impressions: number;
  clicks: number;
  spend: number;
}

export interface AdPricing {
  tier: AdTier;
  duration: number;
  base_price: number;
  cpm_rate: number;
  description: string;
}

export const AD_PLACEMENTS: { value: AdPlacement; label: string; description: string }[] = [
  { 
    value: 'homepage', 
    label: 'Homepage Banner', 
    description: 'Featured placement on the homepage carousel' 
  },
  { 
    value: 'search', 
    label: 'Search Results', 
    description: 'Appear in search results pages' 
  },
  { 
    value: 'listing', 
    label: 'Listing Pages', 
    description: 'Show on ticket listing pages' 
  },
  { 
    value: 'sidebar', 
    label: 'Sidebar', 
    description: 'Sidebar placement across the site' 
  }
];

export const AD_TIERS: { value: AdTier; label: string; days: number; price: number }[] = [
  { value: 'basic', label: 'Basic', days: 2, price: 50 },
  { value: 'premium', label: 'Premium', days: 7, price: 150 },
  { value: 'enterprise', label: 'Enterprise', days: 30, price: 500 }
];

export const AD_STATUS_LABELS: Record<AdStatus, string> = {
  draft: 'Draft',
  pending: 'Pending Approval',
  active: 'Active',
  paused: 'Paused',
  completed: 'Completed',
  cancelled: 'Cancelled',
  rejected: 'Rejected'
};

export const AD_STATUS_COLORS: Record<AdStatus, string> = {
  draft: 'default',
  pending: 'warning',
  active: 'success',
  paused: 'info',
  completed: 'success',
  cancelled: 'danger',
  rejected: 'danger'
};