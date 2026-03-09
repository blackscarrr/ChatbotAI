package models

import (
	"encoding/json"
	"time"
)

type TicketStatus string

const (
	TicketStatusDraft     TicketStatus = "draft"
	TicketStatusPending   TicketStatus = "pending"
	TicketStatusActive    TicketStatus = "active"
	TicketStatusSoldOut   TicketStatus = "sold_out"
	TicketStatusExpired   TicketStatus = "expired"
	TicketStatusArchived  TicketStatus = "archived"
	TicketStatusRejected  TicketStatus = "rejected"
)

type TicketCategory string

const (
	CategoryEvents    TicketCategory = "events"
	CategoryConcerts  TicketCategory = "concerts"
	CategoryFlights   TicketCategory = "flights"
	CategoryHolidays  TicketCategory = "holidays"
	CategorySports    TicketCategory = "sports"
	CategoryTheater   TicketCategory = "theater"
	CategoryOther     TicketCategory = "other"
)

type Ticket struct {
	ID                string          `json:"id" db:"id"`
	SellerID          string          `json:"seller_id" db:"seller_id"`
	Title             string          `json:"title" db:"title"`
	Description       string          `json:"description" db:"description"`
	ShortDescription  *string         `json:"short_description,omitempty" db:"short_description"`
	Category          TicketCategory  `json:"category" db:"category"`
	Price             float64         `json:"price" db:"price"`
	Currency          string          `json:"currency" db:"currency"`
	QuantityTotal     int             `json:"quantity_total" db:"quantity_total"`
	QuantityAvailable int             `json:"quantity_available" db:"quantity_available"`
	QuantitySold      int             `json:"quantity_sold" db:"quantity_sold"`
	StartDateTime     *time.Time      `json:"start_datetime,omitempty" db:"start_datetime"`
	EndDateTime       *time.Time      `json:"end_datetime,omitempty" db:"end_datetime"`
	Location          *string         `json:"location,omitempty" db:"location"`
	Status            TicketStatus    `json:"status" db:"status"`
	Images            json.RawMessage `json:"-" db:"images"`
	ImagesList        []TicketImage   `json:"images,omitempty"`
	Tags              json.RawMessage `json:"-" db:"tags"`
	TagsList          []string        `json:"tags,omitempty"`
	RejectionReason   *string         `json:"rejection_reason,omitempty" db:"rejection_reason"`
	PlatformFeePercent float64        `json:"platform_fee_percent" db:"platform_fee_percent"`
	SellerPayoutPercent float64       `json:"seller_payout_percent" db:"seller_payout_percent"`
	ViewCount         int             `json:"view_count" db:"view_count"`
	CreatedAt         time.Time       `json:"created_at" db:"created_at"`
	UpdatedAt         time.Time       `json:"updated_at" db:"updated_at"`
	
	// Relations
	Seller            *Seller         `json:"seller,omitempty"`
}

type TicketImage struct {
	ID        string `json:"id"`
	URL       string `json:"url"`
	Thumbnail string `json:"thumbnail,omitempty"`
	IsPrimary bool   `json:"is_primary"`
}

type CreateTicketRequest struct {
	Title             string         `json:"title" binding:"required"`
	Description       string         `json:"description" binding:"required"`
	ShortDescription  string         `json:"short_description,omitempty"`
	Category          TicketCategory `json:"category" binding:"required,oneof=events concerts flights holidays sports theater other"`
	Price             float64        `json:"price" binding:"required,min=0"`
	Currency          string         `json:"currency" binding:"required,len=3"`
	QuantityTotal     int            `json:"quantity_total" binding:"required,min=1"`
	StartDateTime     *time.Time     `json:"start_datetime,omitempty"`
	EndDateTime       *time.Time     `json:"end_datetime,omitempty"`
	Location          string         `json:"location,omitempty"`
	Tags              []string       `json:"tags,omitempty"`
}

type UpdateTicketRequest struct {
	Title             *string         `json:"title,omitempty"`
	Description       *string         `json:"description,omitempty"`
	ShortDescription  *string         `json:"short_description,omitempty"`
	Category          *TicketCategory `json:"category,omitempty"`
	Price             *float64        `json:"price,omitempty"`
	Currency          *string         `json:"currency,omitempty"`
	QuantityTotal     *int            `json:"quantity_total,omitempty"`
	StartDateTime     *time.Time      `json:"start_datetime,omitempty"`
	EndDateTime       *time.Time      `json:"end_datetime,omitempty"`
	Location          *string         `json:"location,omitempty"`
	Tags              []string        `json:"tags,omitempty"`
}

type TicketSearchParams struct {
	Query        string
	Category     TicketCategory
	MinPrice     *float64
	MaxPrice     *float64
	Location     string
	StartDate    *time.Time
	EndDate      *time.Time
	SellerID     string
	Status       TicketStatus
	SortBy       string // relevance, newest, price_asc, price_desc, popularity
	Page         int
	PageSize     int
}

type TicketSearchResult struct {
	Tickets      []Ticket `json:"tickets"`
	TotalCount   int      `json:"total_count"`
	Page         int      `json:"page"`
	PageSize     int      `json:"page_size"`
	TotalPages   int      `json:"total_pages"`
}

type TicketDetail struct {
	Ticket       Ticket   `json:"ticket"`
	RelatedTickets []Ticket `json:"related_tickets,omitempty"`
}