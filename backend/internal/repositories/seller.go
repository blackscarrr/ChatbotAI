package repositories

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"time"

	"github.com/jmoiron/sqlx"
	"github.com/google/uuid"
	"ticket-marketplace/internal/models"
)

type SellerRepository interface {
	Create(seller *models.Seller) error
	GetByID(id string) (*models.Seller, error)
	GetByUserID(userID string) (*models.Seller, error)
	Update(seller *models.Seller) error
	UpdateBalance(id string, amount float64) error
	List(params SellerListParams) (*SellerListResult, error)
	ListPending() ([]models.Seller, error)
	Approve(id string, tierID string) error
	Reject(id string, reason string) error
	UpdateTier(id string, tierID string) error
	UpdateSubscription(id string, subscriptionID string, endsAt *time.Time) error
}

type sellerRepository struct {
	db *sqlx.DB
}

func NewSellerRepository(db *sqlx.DB) SellerRepository {
	return &sellerRepository{db: db}
}

func (r *sellerRepository) Create(seller *models.Seller) error {
	seller.ID = uuid.New().String()
	seller.CreatedAt = time.Now()
	seller.UpdatedAt = time.Now()
	seller.Status = models.SellerStatusPending
	seller.Balance = 0
	seller.TotalSales = 0
	seller.TotalRevenue = 0
	seller.Rating = 0
	seller.ReviewCount = 0

	payoutMethodJSON, err := json.Marshal(seller.PayoutMethodData)
	if err != nil {
		return err
	}

	query := `
		INSERT INTO sellers (id, user_id, business_name, description, logo_url, website, payout_method, 
		                    tier_id, status, balance, total_sales, total_revenue, rating, review_count, created_at, updated_at)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`

	_, err = r.db.Exec(query,
		seller.ID, seller.UserID, seller.BusinessName, seller.Description, seller.LogoURL, seller.Website,
		payoutMethodJSON, seller.TierID, seller.Status, seller.Balance, seller.TotalSales,
		seller.TotalRevenue, seller.Rating, seller.ReviewCount, seller.CreatedAt, seller.UpdatedAt,
	)
	return err
}

func (r *sellerRepository) GetByID(id string) (*models.Seller, error) {
	var seller models.Seller
	query := `
		SELECT s.*, t.* as tier_name
		FROM sellers s
		LEFT JOIN tiers t ON s.tier_id = t.id
		WHERE s.id = ?
	`
	err := r.db.Get(&seller, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("seller not found")
	}
	if err != nil {
		return nil, err
	}
	
	// Parse payout method
	if len(seller.PayoutMethod) > 0 {
		var payoutMethod models.PayoutMethod
		if err := json.Unmarshal(seller.PayoutMethod, &payoutMethod); err == nil {
			seller.PayoutMethodData = &payoutMethod
		}
	}
	
	return &seller, nil
}

func (r *sellerRepository) GetByUserID(userID string) (*models.Seller, error) {
	var seller models.Seller
	query := `
		SELECT s.*
		FROM sellers s
		WHERE s.user_id = ?
	`
	err := r.db.Get(&seller, query, userID)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("seller not found")
	}
	if err != nil {
		return nil, err
	}
	
	// Parse payout method
	if len(seller.PayoutMethod) > 0 {
		var payoutMethod models.PayoutMethod
		if err := json.Unmarshal(seller.PayoutMethod, &payoutMethod); err == nil {
			seller.PayoutMethodData = &payoutMethod
		}
	}
	
	return &seller, nil
}

func (r *sellerRepository) Update(seller *models.Seller) error {
	seller.UpdatedAt = time.Now()
	
	payoutMethodJSON, err := json.Marshal(seller.PayoutMethodData)
	if err != nil {
		return err
	}

	query := `
		UPDATE sellers 
		SET business_name = ?, description = ?, logo_url = ?, website = ?, 
		    payout_method = ?, updated_at = ?
		WHERE id = ?
	`
	
	_, err = r.db.Exec(query,
		seller.BusinessName, seller.Description, seller.LogoURL, seller.Website,
		payoutMethodJSON, seller.UpdatedAt, seller.ID,
	)
	return err
}

func (r *sellerRepository) UpdateBalance(id string, amount float64) error {
	query := `UPDATE sellers SET balance = balance + ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, amount, time.Now(), id)
	return err
}

type SellerListParams struct {
	Status   string
	TierID   string
	Search   string
	Page     int
	PageSize int
}

type SellerListResult struct {
	Sellers    []models.Seller `json:"sellers"`
	TotalCount int             `json:"total_count"`
	Page       int             `json:"page"`
	PageSize   int             `json:"page_size"`
	TotalPages int             `json:"total_pages"`
}

func (r *sellerRepository) List(params SellerListParams) (*SellerListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE 1=1"
	args := []interface{}{}

	if params.Status != "" {
		whereClause += " AND s.status = ?"
		args = append(args, params.Status)
	}
	if params.TierID != "" {
		whereClause += " AND s.tier_id = ?"
		args = append(args, params.TierID)
	}
	if params.Search != "" {
		whereClause += " AND (s.business_name LIKE ? OR u.email LIKE ?)"
		searchPattern := "%" + params.Search + "%"
		args = append(args, searchPattern, searchPattern)
	}

	// Count total
	var totalCount int
	countQuery := `
		SELECT COUNT(*) 
		FROM sellers s
		JOIN users u ON s.user_id = u.id
	` + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Get sellers
	query := `
		SELECT s.*, u.email, u.first_name, u.last_name
		FROM sellers s
		JOIN users u ON s.user_id = u.id
	` + whereClause + `
		ORDER BY s.created_at DESC
		LIMIT ? OFFSET ?
	`
	
	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var sellers []models.Seller
	err = r.db.Select(&sellers, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &SellerListResult{
		Sellers:    sellers,
		TotalCount: totalCount,
		Page:       params.Page,
		PageSize:   params.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (r *sellerRepository) ListPending() ([]models.Seller, error) {
	query := `
		SELECT s.*, u.email, u.first_name, u.last_name
		FROM sellers s
		JOIN users u ON s.user_id = u.id
		WHERE s.status = 'pending'
		ORDER BY s.created_at ASC
	`
	
	var sellers []models.Seller
	err := r.db.Select(&sellers, query)
	return sellers, err
}

func (r *sellerRepository) Approve(id string, tierID string) error {
	query := `UPDATE sellers SET status = 'approved', tier_id = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, tierID, time.Now(), id)
	return err
}

func (r *sellerRepository) Reject(id string, reason string) error {
	query := `UPDATE sellers SET status = 'rejected', rejection_reason = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, reason, time.Now(), id)
	return err
}

func (r *sellerRepository) UpdateTier(id string, tierID string) error {
	query := `UPDATE sellers SET tier_id = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, tierID, time.Now(), id)
	return err
}

func (r *sellerRepository) UpdateSubscription(id string, subscriptionID string, endsAt *time.Time) error {
	query := `UPDATE sellers SET subscription_id = ?, subscription_ends_at = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, subscriptionID, endsAt, time.Now(), id)
	return err
}