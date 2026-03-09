package repositories

import (
	"database/sql"
	"fmt"
	"time"

	"ticket-marketplace/internal/models"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
)

type TicketRepository interface {
	Create(ticket *models.Ticket) error
	GetByID(id string) (*models.Ticket, error)
	Update(ticket *models.Ticket) error
	Delete(id string) error
	List(params TicketListParams) (*TicketListResult, error)
	GetBySellerID(sellerID string) ([]models.Ticket, error)
	UpdateStatus(id string, status models.TicketStatus) error
	IncrementSoldCount(id string) error
	DecrementAvailableCount(id string) error
}

type ticketRepository struct {
	db *sqlx.DB
}

func NewTicketRepository(db *sqlx.DB) TicketRepository {
	return &ticketRepository{db: db}
}

func (r *ticketRepository) Create(ticket *models.Ticket) error {
	ticket.ID = uuid.New().String()
	ticket.CreatedAt = time.Now()
	ticket.UpdatedAt = time.Now()
	ticket.Status = models.TicketStatusDraft

	query := `
		INSERT INTO tickets (id, seller_id, title, description, category, venue, event_date, 
			quantity_total, quantity_sold, price_original, price_resale, currency, status, 
			images, created_at, updated_at)
		VALUES (:id, :seller_id, :title, :description, :category, :venue, :event_date, 
			:quantity_total, :quantity_sold, :price_original, :price_resale, :currency, :status, 
			:images, :created_at, :updated_at)
	`

	_, err := r.db.NamedExec(query, ticket)
	return err
}

func (r *ticketRepository) GetByID(id string) (*models.Ticket, error) {
	var ticket models.Ticket
	query := `
		SELECT id, seller_id, title, description, category, venue, event_date, 
			quantity_total, quantity_sold, price_original, price_resale, currency, status, 
			images, created_at, updated_at
		FROM tickets WHERE id = ?
	`
	err := r.db.Get(&ticket, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("ticket not found")
	}
	return &ticket, err
}

func (r *ticketRepository) Update(ticket *models.Ticket) error {
	ticket.UpdatedAt = time.Now()

	query := `
		UPDATE tickets 
		SET title = :title, description = :description, category = :category, venue = :venue, 
			event_date = :event_date, quantity_total = :quantity_total, price_original = :price_original, 
			price_resale = :price_resale, currency = :currency, images = :images, updated_at = :updated_at
		WHERE id = :id
	`

	_, err := r.db.NamedExec(query, ticket)
	return err
}

func (r *ticketRepository) Delete(id string) error {
	query := `DELETE FROM tickets WHERE id = ?`
	_, err := r.db.Exec(query, id)
	return err
}

type TicketListParams struct {
	SellerID  string
	Category  string
	Status    string
	MinPrice  float64
	MaxPrice  float64
	Search    string
	Page      int
	PageSize  int
	SortBy    string
	SortOrder string
}

type TicketListResult struct {
	Tickets    []models.Ticket `json:"tickets"`
	TotalCount int             `json:"total_count"`
	Page       int             `json:"page"`
	PageSize   int             `json:"page_size"`
	TotalPages int             `json:"total_pages"`
}

func (r *ticketRepository) List(params TicketListParams) (*TicketListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE status = 'active'"
	args := []interface{}{}

	if params.SellerID != "" {
		whereClause += " AND seller_id = ?"
		args = append(args, params.SellerID)
	}
	if params.Category != "" {
		whereClause += " AND category = ?"
		args = append(args, params.Category)
	}
	if params.Status != "" {
		whereClause += " AND status = ?"
		args = append(args, params.Status)
	}
	if params.MinPrice > 0 {
		whereClause += " AND price_resale >= ?"
		args = append(args, params.MinPrice)
	}
	if params.MaxPrice > 0 {
		whereClause += " AND price_resale <= ?"
		args = append(args, params.MaxPrice)
	}
	if params.Search != "" {
		whereClause += " AND (title LIKE ? OR description LIKE ? OR venue LIKE ?)"
		searchPattern := "%" + params.Search + "%"
		args = append(args, searchPattern, searchPattern, searchPattern)
	}

	// Count total
	var totalCount int
	countQuery := "SELECT COUNT(*) FROM tickets " + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Get tickets
	sortBy := "created_at"
	if params.SortBy != "" {
		sortBy = params.SortBy
	}
	sortOrder := "DESC"
	if params.SortOrder != "" {
		sortOrder = params.SortOrder
	}

	query := `
		SELECT id, seller_id, title, description, category, venue, event_date, 
			quantity_total, quantity_sold, price_original, price_resale, currency, status, 
			images, created_at, updated_at
		FROM tickets ` + whereClause + `
		ORDER BY ` + sortBy + ` ` + sortOrder + `
		LIMIT ? OFFSET ?
	`

	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var tickets []models.Ticket
	err = r.db.Select(&tickets, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &TicketListResult{
		Tickets:    tickets,
		TotalCount: totalCount,
		Page:       params.Page,
		PageSize:   params.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (r *ticketRepository) GetBySellerID(sellerID string) ([]models.Ticket, error) {
	var tickets []models.Ticket
	query := `
		SELECT id, seller_id, title, description, category, venue, event_date, 
			quantity_total, quantity_sold, price_original, price_resale, currency, status, 
			images, created_at, updated_at
		FROM tickets WHERE seller_id = ?
		ORDER BY created_at DESC
	`
	err := r.db.Select(&tickets, query, sellerID)
	return tickets, err
}

func (r *ticketRepository) UpdateStatus(id string, status models.TicketStatus) error {
	query := `UPDATE tickets SET status = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, status, time.Now(), id)
	return err
}

func (r *ticketRepository) IncrementSoldCount(id string) error {
	query := `UPDATE tickets SET quantity_sold = quantity_sold + 1, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, time.Now(), id)
	return err
}

func (r *ticketRepository) DecrementAvailableCount(id string) error {
	query := `UPDATE tickets SET quantity_total = quantity_total - 1, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, time.Now(), id)
	return err
}
