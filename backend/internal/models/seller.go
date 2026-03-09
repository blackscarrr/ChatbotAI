package models

import (
	"encoding/json"
	"time"
)

type SellerStatus string

const (
	SellerStatusPending   SellerStatus = "pending"
	SellerStatusApproved  SellerStatus = "approved"
	SellerStatusRejected  SellerStatus = "rejected"
	SellerStatusSuspended SellerStatus = "suspended"
)

type PayoutMethod struct {
	Type       string `json:"type"` // bank_transfer, paypal, stripe_connect
	BankName   string `json:"bank_name,omitempty"`
	AccountNumber string `json:"account_number,omitempty"`
	AccountName   string `json:"account_name,omitempty"`
	PaypalEmail   string `json:"paypal_email,omitempty"`
	StripeAccountID string `json:"stripe_account_id,omitempty"`
}

type Seller struct {
	ID              string          `json:"id" db:"id"`
	UserID          string          `json:"user_id" db:"user_id"`
	BusinessName    string          `json:"business_name" db:"business_name"`
	Description     *string         `json:"description,omitempty" db:"description"`
	LogoURL         *string         `json:"logo_url,omitempty" db:"logo_url"`
	Website         *string         `json:"website,omitempty" db:"website"`
	PayoutMethod    json.RawMessage `json:"-" db:"payout_method"`
	PayoutMethodData *PayoutMethod  `json:"payout_method,omitempty"`
	TierID          string          `json:"tier_id" db:"tier_id"`
	Status          SellerStatus    `json:"status" db:"status"`
	RejectionReason *string         `json:"rejection_reason,omitempty" db:"rejection_reason"`
	Balance         float64         `json:"balance" db:"balance"`
	TotalSales      int             `json:"total_sales" db:"total_sales"`
	TotalRevenue    float64         `json:"total_revenue" db:"total_revenue"`
	Rating          float64         `json:"rating" db:"rating"`
	ReviewCount     int             `json:"review_count" db:"review_count"`
	SubscriptionID  *string         `json:"subscription_id,omitempty" db:"subscription_id"`
	SubscriptionEndsAt *time.Time   `json:"subscription_ends_at,omitempty" db:"subscription_ends_at"`
	CreatedAt       time.Time       `json:"created_at" db:"created_at"`
	UpdatedAt       time.Time       `json:"updated_at" db:"updated_at"`
	
	// Relations
	Tier            *Tier           `json:"tier,omitempty"`
	User            *User           `json:"user,omitempty"`
}

type CreateSellerRequest struct {
	BusinessName string       `json:"business_name" binding:"required"`
	Description  string       `json:"description,omitempty"`
	Website      string       `json:"website,omitempty"`
	PayoutMethod PayoutMethod `json:"payout_method" binding:"required"`
}

type UpdateSellerRequest struct {
	BusinessName *string       `json:"business_name,omitempty"`
	Description  *string       `json:"description,omitempty"`
	Website      *string       `json:"website,omitempty"`
	LogoURL      *string       `json:"logo_url,omitempty"`
	PayoutMethod *PayoutMethod `json:"payout_method,omitempty"`
}

type SellerDashboard struct {
	Seller          Seller          `json:"seller"`
	ActiveTickets   int             `json:"active_tickets"`
	TotalTickets    int             `json:"total_tickets"`
	PendingOrders   int             `json:"pending_orders"`
	MonthlySales    []MonthlySale   `json:"monthly_sales"`
	RecentOrders    []OrderSummary  `json:"recent_orders"`
	PendingPayout   float64         `json:"pending_payout"`
}

type MonthlySale struct {
	Month   string  `json:"month"`
	Sales   int     `json:"sales"`
	Revenue float64 `json:"revenue"`
}

type OrderSummary struct {
	ID         string    `json:"id"`
	TicketTitle string   `json:"ticket_title"`
	BuyerName   string   `json:"buyer_name"`
	Quantity    int      `json:"quantity"`
	Total       float64  `json:"total"`
	Status      string   `json:"status"`
	CreatedAt   time.Time `json:"created_at"`
}

type ApproveSellerRequest struct {
	TierID string `json:"tier_id" binding:"required"`
}

type RejectSellerRequest struct {
	Reason string `json:"reason" binding:"required"`
}

type SubscribeRequest struct {
	TierID string `json:"tier_id" binding:"required"`
}