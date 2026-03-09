package repositories

import (
	"database/sql"
	"fmt"
	"time"

	"ticket-marketplace/internal/models"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
)

type PayoutRepository interface {
	Create(payout *models.Payout) error
	GetByID(id string) (*models.Payout, error)
	Update(payout *models.Payout) error
	List(params PayoutListParams) (*PayoutListResult, error)
	GetBySellerID(sellerID string) ([]models.Payout, error)
}

type payoutRepository struct {
	db *sqlx.DB
}

func NewPayoutRepository(db *sqlx.DB) PayoutRepository {
	return &payoutRepository{db: db}
}

func (r *payoutRepository) Create(payout *models.Payout) error {
	payout.ID = uuid.New().String()
	payout.CreatedAt = time.Now()
	payout.UpdatedAt = time.Now()
	payout.Status = models.PayoutStatusPending

	query := `
		INSERT INTO payouts (id, seller_id, amount, currency, status, payment_method, 
			stripe_transfer_id, created_at, updated_at)
		VALUES (:id, :seller_id, :amount, :currency, :status, :payment_method, 
			:stripe_transfer_id, :created_at, :updated_at)
	`

	_, err := r.db.NamedExec(query, payout)
	return err
}

func (r *payoutRepository) GetByID(id string) (*models.Payout, error) {
	var payout models.Payout
	query := `
		SELECT id, seller_id, amount, currency, status, payment_method, 
			stripe_transfer_id, created_at, updated_at
		FROM payouts WHERE id = ?
	`
	err := r.db.Get(&payout, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("payout not found")
	}
	return &payout, err
}

func (r *payoutRepository) Update(payout *models.Payout) error {
	payout.UpdatedAt = time.Now()

	query := `
		UPDATE payouts 
		SET amount = :amount, currency = :currency, status = :status, 
			payment_method = :payment_method, stripe_transfer_id = :stripe_transfer_id,
			updated_at = :updated_at
		WHERE id = :id
	`

	_, err := r.db.NamedExec(query, payout)
	return err
}

type PayoutListParams struct {
	SellerID string
	Status   string
	Page     int
	PageSize int
}

type PayoutListResult struct {
	Payouts    []models.Payout `json:"payouts"`
	TotalCount int             `json:"total_count"`
	Page       int             `json:"page"`
	PageSize   int             `json:"page_size"`
	TotalPages int             `json:"total_pages"`
}

func (r *payoutRepository) List(params PayoutListParams) (*PayoutListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE 1=1"
	args := []interface{}{}

	if params.SellerID != "" {
		whereClause += " AND seller_id = ?"
		args = append(args, params.SellerID)
	}
	if params.Status != "" {
		whereClause += " AND status = ?"
		args = append(args, params.Status)
	}

	// Count total
	var totalCount int
	countQuery := "SELECT COUNT(*) FROM payouts " + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Get payouts
	query := `
		SELECT id, seller_id, amount, currency, status, payment_method, 
			stripe_transfer_id, created_at, updated_at
		FROM payouts ` + whereClause + `
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`

	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var payouts []models.Payout
	err = r.db.Select(&payouts, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &PayoutListResult{
		Payouts:    payouts,
		TotalCount: totalCount,
		Page:       params.Page,
		PageSize:   params.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (r *payoutRepository) GetBySellerID(sellerID string) ([]models.Payout, error) {
	var payouts []models.Payout
	query := `
		SELECT id, seller_id, amount, currency, status, payment_method, 
			stripe_transfer_id, created_at, updated_at
		FROM payouts WHERE seller_id = ?
		ORDER BY created_at DESC
	`
	err := r.db.Select(&payouts, query, sellerID)
	return payouts, err
}
