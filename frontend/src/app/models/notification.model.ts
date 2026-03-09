export type NotificationType = 'order' | 'payout' | 'approval' | 'system' | 'ad_campaign' | 'message';

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  is_read: boolean;
  read_at?: string;
  created_at: string;
}

export interface NotificationListResult {
  notifications: Notification[];
  total_count: number;
  unread_count: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  order: 'Order',
  payout: 'Payout',
  approval: 'Approval',
  system: 'System',
  ad_campaign: 'Ad Campaign',
  message: 'Message'
};

export const NOTIFICATION_TYPE_ICONS: Record<NotificationType, string> = {
  order: 'shopping_cart',
  payout: 'payments',
  approval: 'check_circle',
  system: 'info',
  ad_campaign: 'campaign',
  message: 'message'
};

export const NOTIFICATION_TYPE_COLORS: Record<NotificationType, string> = {
  order: 'primary',
  payout: 'success',
  approval: 'accent',
  system: 'info',
  ad_campaign: 'warning',
  message: 'default'
};