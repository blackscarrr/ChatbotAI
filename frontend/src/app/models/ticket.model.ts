export type TicketStatus = 'draft' | 'pending' | 'active' | 'sold_out' | 'expired' | 'archived' | 'rejected';
export type TicketCategory = 'events' | 'concerts' | 'flights' | 'holidays' | 'sports' | 'theater' | 'other';

export interface Ticket {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  short_description?: string;
  category: TicketCategory;
  price: number;
  currency: string;
  quantity_total: number;
  quantity_available: number;
  quantity_sold: number;
  start_datetime?: string;
  end_datetime?: string;
  location?: string;
  status: TicketStatus;
  images: TicketImage[];
  tags: string[];
  rejection_reason?: string;
  platform_fee_percent: number;
  seller_payout_percent: number;
  view_count: number;
  created_at: string;
  updated_at: string;
  seller?: {
    id: string;
    business_name: string;
    logo_url?: string;
    rating: number;
    tier?: {
      name: string;
    };
  };
}

export interface TicketImage {
  id: string;
  url: string;
  thumbnail?: string;
  is_primary: boolean;
}

export interface CreateTicketRequest {
  title: string;
  description: string;
  short_description?: string;
  category: TicketCategory;
  price: number;
  currency: string;
  quantity_total: number;
  start_datetime?: string;
  end_datetime?: string;
  location?: string;
  tags?: string[];
}

export interface UpdateTicketRequest {
  title?: string;
  description?: string;
  short_description?: string;
  category?: TicketCategory;
  price?: number;
  currency?: string;
  quantity_total?: number;
  start_datetime?: string;
  end_datetime?: string;
  location?: string;
  tags?: string[];
}

export interface TicketSearchParams {
  query?: string;
  category?: TicketCategory;
  min_price?: number;
  max_price?: number;
  location?: string;
  start_date?: string;
  end_date?: string;
  seller_id?: string;
  status?: TicketStatus;
  sort_by?: 'relevance' | 'newest' | 'price_asc' | 'price_desc' | 'popularity';
  page?: number;
  page_size?: number;
}

export interface TicketSearchResult {
  tickets: Ticket[];
  total_count: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface TicketDetail {
  ticket: Ticket;
  related_tickets?: Ticket[];
}

export const TICKET_CATEGORIES: { value: TicketCategory; label: string; icon: string }[] = [
  { value: 'events', label: 'Events', icon: 'event' },
  { value: 'concerts', label: 'Concerts', icon: 'music_note' },
  { value: 'flights', label: 'Flights', icon: 'flight' },
  { value: 'holidays', label: 'Holiday Trips', icon: 'beach_access' },
  { value: 'sports', label: 'Sports', icon: 'sports' },
  { value: 'theater', label: 'Theater', icon: 'theater_comedy' },
  { value: 'other', label: 'Other', icon: 'local_activity' }
];

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  draft: 'Draft',
  pending: 'Pending Approval',
  active: 'Active',
  sold_out: 'Sold Out',
  expired: 'Expired',
  archived: 'Archived',
  rejected: 'Rejected'
};

export const TICKET_STATUS_COLORS: Record<TicketStatus, string> = {
  draft: 'info',
  pending: 'warning',
  active: 'success',
  sold_out: 'danger',
  expired: 'danger',
  archived: 'default',
  rejected: 'danger'
};