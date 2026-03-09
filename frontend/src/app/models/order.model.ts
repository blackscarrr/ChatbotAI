import { Ticket } from './ticket.model';

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'completed' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'succeeded' | 'failed' | 'refunded';

export interface Order {
  id: string;
  buyer_id: string;
  total_amount: number;
  currency: string;
  platform_fee: number;
  seller_amount: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_intent_id?: string;
  payment_method?: string;
  paid_at?: string;
  completed_at?: string;
  cancelled_at?: string;
  cancellation_reason?: string;
  refund_amount?: number;
  refund_reason?: string;
  refund_at?: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
  buyer?: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
  };
}

export interface OrderItem {
  id: string;
  order_id: string;
  ticket_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
  ticket?: {
    id: string;
    title: string;
    images: { url: string }[];
    category: string;
    start_datetime?: string;
    location?: string;
  };
}

export interface CartItem {
  id: string;
  ticket_id: string;
  ticket?: Ticket;
  quantity: number;
  added_at: string;
}

export interface Cart {
  items: CartItem[];
  total_items: number;
  subtotal: number;
  currency: string;
}

export interface AddToCartRequest {
  ticket_id: string;
  quantity: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}

export interface CheckoutRequest {
  payment_method_id: string;
  currency: string;
}

export interface CheckoutResponse {
  order_id: string;
  client_secret: string;
  amount: number;
  currency: string;
}

export interface RefundRequest {
  amount: number;
  reason: string;
}

export interface TicketDelivery {
  id: string;
  order_id: string;
  order_item_id: string;
  ticket_code: string;
  qr_code?: string;
  is_used: boolean;
  used_at?: string;
  created_at: string;
}

export interface OrderListResult {
  orders: Order[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  paid: 'Paid',
  processing: 'Processing',
  completed: 'Completed',
  cancelled: 'Cancelled',
  refunded: 'Refunded'
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'warning',
  paid: 'success',
  processing: 'info',
  completed: 'success',
  cancelled: 'danger',
  refunded: 'default'
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: 'Pending',
  succeeded: 'Succeeded',
  failed: 'Failed',
  refunded: 'Refunded'
};

export const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  pending: 'warning',
  succeeded: 'success',
  failed: 'danger',
  refunded: 'default'
};
