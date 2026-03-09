package models

import (
	"time"
)

type NotificationType string

const (
	NotificationTypeOrder       NotificationType = "order"
	NotificationTypePayout      NotificationType = "payout"
	NotificationTypeApproval    NotificationType = "approval"
	NotificationTypeSystem      NotificationType = "system"
	NotificationTypeAdCampaign  NotificationType = "ad_campaign"
	NotificationTypeMessage     NotificationType = "message"
)

type Notification struct {
	ID          string           `json:"id" db:"id"`
	UserID      string           `json:"user_id" db:"user_id"`
	Type        NotificationType `json:"type" db:"type"`
	Title       string           `json:"title" db:"title"`
	Message     string           `json:"message" db:"message"`
	Data        *string          `json:"data,omitempty" db:"data"`
	IsRead      bool             `json:"is_read" db:"is_read"`
	ReadAt      *time.Time       `json:"read_at,omitempty" db:"read_at"`
	CreatedAt   time.Time        `json:"created_at" db:"created_at"`
}

type NotificationListParams struct {
	UserID   string
	Type     string
	IsRead   *bool
	Page     int
	PageSize int
}

type NotificationListResult struct {
	Notifications []Notification `json:"notifications"`
	TotalCount    int            `json:"total_count"`
	UnreadCount   int            `json:"unread_count"`
	Page          int            `json:"page"`
	PageSize      int            `json:"page_size"`
	TotalPages    int            `json:"total_pages"`
}

type CreateNotificationRequest struct {
	UserID  string           `json:"user_id" binding:"required"`
	Type    NotificationType `json:"type" binding:"required"`
	Title   string           `json:"title" binding:"required"`
	Message string           `json:"message" binding:"required"`
	Data    map[string]interface{} `json:"data,omitempty"`
}

type EmailTemplate struct {
	ID        string    `json:"id" db:"id"`
	Name      string    `json:"name" db:"name"`
	Subject   string    `json:"subject" db:"subject"`
	BodyHTML  string    `json:"body_html" db:"body_html"`
	BodyText  string    `json:"body_text" db:"body_text"`
	Variables []string  `json:"variables" db:"-"`
	IsActive  bool      `json:"is_active" db:"is_active"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	UpdatedAt time.Time `json:"updated_at" db:"updated_at"`
}