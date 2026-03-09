package repositories

import (
	"database/sql"
	"fmt"
	"time"

	"ticket-marketplace/internal/models"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
)

type OrderRepository interface {
	Create(order *models.Order) error
	GetByID(id string) (*models.Order, error)
	Update(order *models.Order) error
	List(params OrderListParams) (*OrderListResult, error)
	GetByUserID(userID string) ([]models.Order, error)
	GetByTicketID(ticketID string) ([]models.Order, error)
}

type orderRepository struct {
	db *sqlx.DB
}

func NewOrderRepository(db *sqlx.DB) OrderRepository {
	return &orderRepository{db: db}
}

func (r *orderRepository) Create(order *models.Order) error {
	order.ID = uuid.New().String()
	order.CreatedAt = time.Now()
	order.UpdatedAt = time.Now()
	order.Status = models.OrderStatusPending

	query := `
		INSERT INTO orders (id, user_id, ticket_id, quantity, unit_price, total_price, currency, 
			status, payment_intent_id, stripe_customer_id, created_at, updated_at)
		VALUES (:id, :user_id, :ticket_id, :quantity, :unit_price, :total_price, :currency, 
			:status, :payment_intent_id, :stripe_customer_id, :created_at, :updated_at)
	`

	_, err := r.db.NamedExec(query, order)
	return err
}

func (r *orderRepository) GetByID(id string) (*models.Order, error) {
	var order models.Order
	query := `
		SELECT id, user_id, ticket_id, quantity, unit_price, total_price, currency, 
			status, payment_intent_id, stripe_customer_id, created_at, updated_at
		FROM orders WHERE id = ?
	`
	err := r.db.Get(&order, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("order not found")
	}
	return &order, err
}

func (r *orderRepository) Update(order *models.Order) error {
	order.UpdatedAt = time.Now()

	query := `
		UPDATE orders 
		SET quantity = :quantity, unit_price = :unit_price, total_price = :total_price, 
			status = :status, payment_intent_id = :payment_intent_id, updated_at = :updated_at
		WHERE id = :id
	`

	_, err := r.db.NamedExec(query, order)
	return err
}

type OrderListParams struct {
	UserID   string
	Status   string
	Page     int
	PageSize int
}

type OrderListResult struct {
	Orders     []models.Order `json:"orders"`
	TotalCount int            `json:"total_count"`
	Page       int            `json:"page"`
	PageSize   int            `json:"page_size"`
	TotalPages int            `json:"total_pages"`
}

func (r *orderRepository) List(params OrderListParams) (*OrderListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE 1=1"
	args := []interface{}{}

	if params.UserID != "" {
		whereClause += " AND user_id = ?"
		args = append(args, params.UserID)
	}
	if params.Status != "" {
		whereClause += " AND status = ?"
		args = append(args, params.Status)
	}

	// Count total
	var totalCount int
	countQuery := "SELECT COUNT(*) FROM orders " + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Get orders
	query := `
		SELECT id, user_id, ticket_id, quantity, unit_price, total_price, currency, 
			status, payment_intent_id, stripe_customer_id, created_at, updated_at
		FROM orders ` + whereClause + `
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`

	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var orders []models.Order
	err = r.db.Select(&orders, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &OrderListResult{
		Orders:     orders,
		TotalCount: totalCount,
		Page:       params.Page,
		PageSize:   params.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (r *orderRepository) GetByUserID(userID string) ([]models.Order, error) {
	var orders []models.Order
	query := `
		SELECT id, user_id, ticket_id, quantity, unit_price, total_price, currency, 
			status, payment_intent_id, stripe_customer_id, created_at, updated_at
		FROM orders WHERE user_id = ?
		ORDER BY created_at DESC
	`
	err := r.db.Select(&orders, query, userID)
	return orders, err
}

func (r *orderRepository) GetByTicketID(ticketID string) ([]models.Order, error) {
	var orders []models.Order
	query := `
		SELECT id, user_id, ticket_id, quantity, unit_price, total_price, currency, 
			status, payment_intent_id, stripe_customer_id, created_at, updated_at
		FROM orders WHERE ticket_id = ?
		ORDER BY created_at DESC
	`
	err := r.db.Select(&orders, query, ticketID)
	return orders, err
}
