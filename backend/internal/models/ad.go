package models

import (
	"time"
)

type AdStatus string

const (
	AdStatusDraft     AdStatus = "draft"
	AdStatusPending   AdStatus = "pending"
	AdStatusActive    AdStatus = "active"
	AdStatusPaused    AdStatus = "paused"
	AdStatusCompleted AdStatus = "completed"
	AdStatusCancelled AdStatus = "cancelled"
	AdStatusRejected  AdStatus = "rejected"
)

type AdPlacement string

const (
	AdPlacementHomepage    AdPlacement = "homepage"
	AdPlacementSearch      AdPlacement = "search"
	AdPlacementListing     AdPlacement = "listing"
	AdPlacementSidebar     AdPlacement = "sidebar"
)

type AdTier string

const (
	AdTierBasic      AdTier = "basic"
	AdTierPremium    AdTier = "premium"
	AdTierEnterprise AdTier = "enterprise"
)

type AdCampaign struct {
	ID              string       `json:"id" db:"id"`
	AgentID         string       `json:"agent_id" db:"agent_id"`
	Name            string       `json:"name" db:"name"`
	Description     *string      `json:"description,omitempty" db:"description"`
	CreativeURL     string       `json:"creative_url" db:"creative_url"`
	TargetURL       string       `json:"target_url" db:"target_url"`
	Placement       AdPlacement  `json:"placement" db:"placement"`
	Tier            AdTier       `json:"tier" db:"tier"`
	StartDate       time.Time    `json:"start_date" db:"start_date"`
	EndDate         time.Time    `json:"end_date" db:"end_date"`
	Budget          float64      `json:"budget" db:"budget"`
	Currency        string       `json:"currency" db:"currency"`
	Status          AdStatus     `json:"status" db:"status"`
	RejectionReason *string      `json:"rejection_reason,omitempty" db:"rejection_reason"`
	ImpressionsLimit *int64      `json:"impressions_limit,omitempty" db:"impressions_limit"`
	ImpressionsCount int64       `json:"impressions_count" db:"impressions_count"`
	ClicksCount     int64        `json:"clicks_count" db:"clicks_count"`
	StripePaymentID *string      `json:"stripe_payment_id,omitempty" db:"stripe_payment_id"`
	CreatedAt       time.Time    `json:"created_at" db:"created_at"`
	UpdatedAt       time.Time    `json:"updated_at" db:"updated_at"`
	
	// Relations
	Agent           *User        `json:"agent,omitempty"`
}

type CreateAdRequest struct {
	Name        string      `json:"name" binding:"required"`
	Description string      `json:"description,omitempty"`
	CreativeURL string      `json:"creative_url" binding:"required,url"`
	TargetURL   string      `json:"target_url" binding:"required,url"`
	Placement   AdPlacement `json:"placement" binding:"required,oneof=homepage search listing sidebar"`
	Tier        AdTier      `json:"tier" binding:"required,oneof=basic premium enterprise"`
	StartDate   time.Time   `json:"start_date" binding:"required"`
	EndDate     time.Time   `json:"end_date" binding:"required,gtfield=StartDate"`
}

type UpdateAdRequest struct {
	Name        *string      `json:"name,omitempty"`
	Description *string      `json:"description,omitempty"`
	CreativeURL *string      `json:"creative_url,omitempty"`
	TargetURL   *string      `json:"target_url,omitempty"`
	Placement   *AdPlacement `json:"placement,omitempty"`
	StartDate   *time.Time   `json:"start_date,omitempty"`
	EndDate     *time.Time   `json:"end_date,omitempty"`
}

type AdAnalytics struct {
	CampaignID       string  `json:"campaign_id"`
	Impressions      int64   `json:"impressions"`
	Clicks           int64   `json:"clicks"`
	CTR              float64 `json:"ctr"`
	Spend            float64 `json:"spend"`
	AverageCPC       float64 `json:"average_cpc"`
	DailyStats       []DailyAdStat `json:"daily_stats"`
}

type DailyAdStat struct {
	Date        string  `json:"date"`
	Impressions int64   `json:"impressions"`
	Clicks      int64   `json:"clicks"`
	Spend       float64 `json:"spend"`
}

type AdListParams struct {
	AgentID   string
	Status    string
	Placement string
	Page      int
	PageSize  int
}

type AdPricing struct {
	Tier        AdTier  `json:"tier"`
	Duration    int     `json:"duration"` // days
	BasePrice   float64 `json:"base_price"`
	CPMRate     float64 `json:"cpm_rate"`
	Description string  `json:"description"`
}

func GetAdPricing() []AdPricing {
	return []AdPricing{
		{
			Tier:        AdTierBasic,
			Duration:    2,
			BasePrice:   50.00,
			CPMRate:     5.00,
			Description: "2-day campaign",
		},
		{
			Tier:        AdTierPremium,
			Duration:    7,
			BasePrice:   150.00,
			CPMRate:     4.00,
			Description: "7-day campaign with priority placement",
		},
		{
			Tier:        AdTierEnterprise,
			Duration:    30,
			BasePrice:   500.00,
			CPMRate:     3.00,
			Description: "30-day campaign with premium placement",
		},
	}
}