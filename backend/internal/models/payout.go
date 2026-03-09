package models

import (
	"time"
)

type PayoutStatus string

const (
	PayoutStatusPending   PayoutStatus = "pending"
	PayoutStatusProcessing PayoutStatus = "processing"
	PayoutStatusCompleted PayoutStatus = "completed"
	PayoutStatusFailed    PayoutStatus = "failed"
)

type PayoutSchedule string

const (
	PayoutScheduleImmediate PayoutSchedule = "immediate"
	PayoutScheduleWeekly    PayoutSchedule = "weekly"
	PayoutScheduleMonthly   PayoutSchedule = "monthly"
)

type Payout struct {
	ID              string       `json:"id" db:"id"`
	SellerID        string       `json:"seller_id" db:"seller_id"`
	Amount          float64      `json:"amount" db:"amount"`
	Fee             float64      `json:"fee" db:"fee"`
	NetAmount       float64      `json:"net_amount" db:"net_amount"`
	Currency        string       `json:"currency" db:"currency"`
	Status          PayoutStatus `json:"status" db:"status"`
	PayoutMethod    string       `json:"payout_method" db:"payout_method"`
	PayoutReference *string      `json:"payout_reference,omitempty" db:"payout_reference"`
	ScheduledDate   *time.Time   `json:"scheduled_date,omitempty" db:"scheduled_date"`
	ProcessedAt     *time.Time   `json:"processed_at,omitempty" db:"processed_at"`
	FailureReason   *string      `json:"failure_reason,omitempty" db:"failure_reason"`
	Notes           *string      `json:"notes,omitempty" db:"notes"`
	CreatedAt       time.Time    `json:"created_at" db:"created_at"`
	UpdatedAt       time.Time    `json:"updated_at" db:"updated_at"`
	
	// Relations
	Seller          *Seller      `json:"seller,omitempty"`
}

type PayoutRequest struct {
	Amount   float64 `json:"amount" binding:"required,min=1"`
	Currency string  `json:"currency" binding:"required,len=3"`
}

type PayoutListParams struct {
	SellerID string
	Status   string
	Page     int
	PageSize int
}

type PayoutListResult struct {
	Payouts    []Payout `json:"payouts"`
	TotalCount int      `json:"total_count"`
	Page       int      `json:"page"`
	PageSize   int      `json:"page_size"`
	TotalPages int      `json:"total_pages"`
}

type ProcessPayoutRequest struct {
	Notes string `json:"notes,omitempty"`
}