package models

import (
	"time"
)

type OrderStatus string

const (
	OrderStatusPending    OrderStatus = "pending"
	OrderStatusPaid       OrderStatus = "paid"
	OrderStatusProcessing OrderStatus = "processing"
	OrderStatusCompleted  OrderStatus = "completed"
	OrderStatusCancelled  OrderStatus = "cancelled"
	OrderStatusRefunded   OrderStatus = "refunded"
)

type PaymentStatus string

const (
	PaymentStatusPending    PaymentStatus = "pending"
	PaymentStatusSucceeded  PaymentStatus = "succeeded"
	PaymentStatusFailed     PaymentStatus = "failed"
	PaymentStatusRefunded   PaymentStatus = "refunded"
)

type Order struct {
	ID               string        `json:"id" db:"id"`
	BuyerID          string        `json:"buyer_id" db:"buyer_id"`
	TotalAmount      float64       `json:"total_amount" db:"total_amount"`
	Currency         string        `json:"currency" db:"currency"`
	PlatformFee      float64       `json:"platform_fee" db:"platform_fee"`
	SellerAmount     float64       `json:"seller_amount" db:"seller_amount"`
	Status           OrderStatus   `json:"status" db:"status"`
	PaymentStatus    PaymentStatus `json:"payment_status" db:"payment_status"`
	PaymentIntentID  *string       `json:"payment_intent_id,omitempty" db:"payment_intent_id"`
	PaymentMethod    *string       `json:"payment_method,omitempty" db:"payment_method"`
	PaidAt           *time.Time    `json:"paid_at,omitempty" db:"paid_at"`
	CompletedAt      *time.Time    `json:"completed_at,omitempty" db:"completed_at"`
	CancelledAt      *time.Time    `json:"cancelled_at,omitempty" db:"cancelled_at"`
	CancellationReason *string     `json:"cancellation_reason,omitempty" db:"cancellation_reason"`
	RefundAmount     *float64      `json:"refund_amount,omitempty" db:"refund_amount"`
	RefundReason     *string       `json:"refund_reason,omitempty" db:"refund_reason"`
	RefundAt         *time.Time    `json:"refund_at,omitempty" db:"refund_at"`
	CreatedAt        time.Time     `json:"created_at" db:"created_at"`
	UpdatedAt        time.Time     `json:"updated_at" db:"updated_at"`
	
	// Relations
	Items            []OrderItem   `json:"items,omitempty"`
	Buyer            *User         `json:"buyer,omitempty"`
}

type OrderItem struct {
	ID            string    `json:"id" db:"id"`
	OrderID       string    `json:"order_id" db:"order_id"`
	TicketID      string    `json:"ticket_id" db:"ticket_id"`
	Quantity      int       `json:"quantity" db:"quantity"`
	UnitPrice     float64   `json:"unit_price" db:"unit_price"`
	TotalPrice    float64   `json:"total_price" db:"total_price"`
	CreatedAt     time.Time `json:"created_at" db:"created_at"`
	
	// Relations
	Ticket        *Ticket   `json:"ticket,omitempty"`
}

type CartItem struct {
	ID         string    `json:"id"`
	TicketID   string    `json:"ticket_id"`
	Ticket     *Ticket   `json:"ticket,omitempty"`
	Quantity   int       `json:"quantity"`
	AddedAt    time.Time `json:"added_at"`
}

type Cart struct {
	Items      []CartItem `json:"items"`
	TotalItems int        `json:"total_items"`
	Subtotal   float64    `json:"subtotal"`
	Currency   string     `json:"currency"`
}

type AddToCartRequest struct {
	TicketID string `json:"ticket_id" binding:"required"`
	Quantity int    `json:"quantity" binding:"required,min=1"`
}

type UpdateCartItemRequest struct {
	Quantity int `json:"quantity" binding:"required,min=0"`
}

type CheckoutRequest struct {
	PaymentMethodID string `json:"payment_method_id" binding:"required"`
	Currency        string `json:"currency" binding:"required,len=3"`
}

type CheckoutResponse struct {
	OrderID         string `json:"order_id"`
	ClientSecret    string `json:"client_secret"`
	Amount          float64 `json:"amount"`
	Currency        string `json:"currency"`
}

type OrderListParams struct {
	Status   string
	BuyerID  string
	SellerID string
	Page     int
	PageSize int
}

type OrderListResult struct {
	Orders     []Order `json:"orders"`
	TotalCount int     `json:"total_count"`
	Page       int     `json:"page"`
	PageSize   int     `json:"page_size"`
	TotalPages int     `json:"total_pages"`
}

type RefundRequest struct {
	Amount float64 `json:"amount" binding:"required,min=0"`
	Reason string  `json:"reason" binding:"required"`
}

type TicketDelivery struct {
	ID            string    `json:"id" db:"id"`
	OrderID       string    `json:"order_id" db:"order_id"`
	OrderItemID   string    `json:"order_item_id" db:"order_item_id"`
	TicketCode    string    `json:"ticket_code" db:"ticket_code"`
	QRCode        string    `json:"qr_code" db:"qr_code"`
	IsUsed        bool      `json:"is_used" db:"is_used"`
	UsedAt        *time.Time `json:"used_at,omitempty" db:"used_at"`
	CreatedAt     time.Time `json:"created_at" db:"created_at"`
}