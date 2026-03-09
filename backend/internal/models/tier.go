package models

import (
	"time"
)

type Tier struct {
	ID                string    `json:"id" db:"id"`
	Name              string    `json:"name" db:"name"`
	Description       *string   `json:"description,omitempty" db:"description"`
	TicketLimit       int       `json:"ticket_limit" db:"ticket_limit"` // -1 for unlimited
	MonthlyFee        float64   `json:"monthly_fee" db:"monthly_fee"`
	YearlyFee         float64   `json:"yearly_fee" db:"yearly_fee"`
	PlatformFeePercent float64  `json:"platform_fee_percent" db:"platform_fee_percent"`
	Features          []string  `json:"features" db:"-"`
	FeaturesJSON      string    `json:"-" db:"features"`
	PrioritySupport   bool      `json:"priority_support" db:"priority_support"`
	FeaturedListings  bool      `json:"featured_listings" db:"featured_listings"`
	AnalyticsAccess   bool      `json:"analytics_access" db:"analytics_access"`
	APIAccess         bool      `json:"api_access" db:"api_access"`
	AdPriorityDays    int       `json:"ad_priority_days" db:"ad_priority_days"`
	IsActive          bool      `json:"is_active" db:"is_active"`
	DisplayOrder      int       `json:"display_order" db:"display_order"`
	CreatedAt         time.Time `json:"created_at" db:"created_at"`
	UpdatedAt         time.Time `json:"updated_at" db:"updated_at"`
}

type CreateTierRequest struct {
	Name               string   `json:"name" binding:"required"`
	Description        string   `json:"description,omitempty"`
	TicketLimit        int      `json:"ticket_limit" binding:"required,min=-1"`
	MonthlyFee         float64  `json:"monthly_fee" binding:"min=0"`
	YearlyFee          float64  `json:"yearly_fee" binding:"min=0"`
	PlatformFeePercent float64  `json:"platform_fee_percent" binding:"required,min=0,max=100"`
	Features           []string `json:"features"`
	PrioritySupport    bool     `json:"priority_support"`
	FeaturedListings   bool     `json:"featured_listings"`
	AnalyticsAccess    bool     `json:"analytics_access"`
	APIAccess          bool     `json:"api_access"`
	AdPriorityDays     int      `json:"ad_priority_days" binding:"min=0"`
	DisplayOrder       int      `json:"display_order"`
}

type UpdateTierRequest struct {
	Name               *string   `json:"name,omitempty"`
	Description        *string   `json:"description,omitempty"`
	TicketLimit        *int      `json:"ticket_limit,omitempty"`
	MonthlyFee         *float64  `json:"monthly_fee,omitempty"`
	YearlyFee          *float64  `json:"yearly_fee,omitempty"`
	PlatformFeePercent *float64  `json:"platform_fee_percent,omitempty"`
	Features           []string  `json:"features,omitempty"`
	PrioritySupport    *bool     `json:"priority_support,omitempty"`
	FeaturedListings   *bool     `json:"featured_listings,omitempty"`
	AnalyticsAccess    *bool     `json:"analytics_access,omitempty"`
	APIAccess          *bool     `json:"api_access,omitempty"`
	AdPriorityDays     *int      `json:"ad_priority_days,omitempty"`
	IsActive           *bool     `json:"is_active,omitempty"`
	DisplayOrder       *int      `json:"display_order,omitempty"`
}

type Subscription struct {
	ID        string    `json:"id" db:"id"`
	SellerID  string    `json:"seller_id" db:"seller_id"`
	TierID    string    `json:"tier_id" db:"tier_id"`
	StripeSubscriptionID string `json:"stripe_subscription_id" db:"stripe_subscription_id"`
	Status    string    `json:"status" db:"status"` // active, canceled, past_due
	CurrentPeriodStart time.Time `json:"current_period_start" db:"current_period_start"`
	CurrentPeriodEnd   time.Time `json:"current_period_end" db:"current_period_end"`
	CanceledAt         *time.Time `json:"canceled_at,omitempty" db:"canceled_at"`
	CreatedAt          time.Time `json:"created_at" db:"created_at"`
	UpdatedAt          time.Time `json:"updated_at" db:"updated_at"`
	
	// Relations
	Tier      *Tier     `json:"tier,omitempty"`
}