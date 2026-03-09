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

type TierRepository interface {
	Create(tier *models.Tier) error
	GetByID(id string) (*models.Tier, error)
	GetDefault() (*models.Tier, error)
	Update(tier *models.Tier) error
	Delete(id string) error
	List() ([]models.Tier, error)
	ListActive() ([]models.Tier, error)
}

type tierRepository struct {
	db *sqlx.DB
}

func NewTierRepository(db *sqlx.DB) TierRepository {
	return &tierRepository{db: db}
}

func (r *tierRepository) Create(tier *models.Tier) error {
	tier.ID = uuid.New().String()
	tier.CreatedAt = time.Now()
	tier.UpdatedAt = time.Now()
	tier.IsActive = true

	featuresJSON, _ := json.Marshal(tier.Features)

	query := `
		INSERT INTO tiers (id, name, description, ticket_limit, monthly_fee, yearly_fee, 
		                  platform_fee_percent, features, priority_support, featured_listings, 
		                  analytics_access, api_access, ad_priority_days, is_active, display_order, created_at, updated_at)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`

	_, err := r.db.Exec(query,
		tier.ID, tier.Name, tier.Description, tier.TicketLimit, tier.MonthlyFee, tier.YearlyFee,
		tier.PlatformFeePercent, featuresJSON, tier.PrioritySupport, tier.FeaturedListings,
		tier.AnalyticsAccess, tier.APIAccess, tier.AdPriorityDays, tier.IsActive, tier.DisplayOrder,
		tier.CreatedAt, tier.UpdatedAt,
	)
	return err
}

func (r *tierRepository) GetByID(id string) (*models.Tier, error) {
	var tier models.Tier
	query := `SELECT * FROM tiers WHERE id = ?`
	err := r.db.Get(&tier, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("tier not found")
	}
	if err != nil {
		return nil, err
	}
	
	// Parse features
	if len(tier.FeaturesJSON) > 0 {
		var features []string
		if err := json.Unmarshal([]byte(tier.FeaturesJSON), &features); err == nil {
			tier.Features = features
		}
	}
	
	return &tier, nil
}

func (r *tierRepository) GetDefault() (*models.Tier, error) {
	var tier models.Tier
	query := `SELECT * FROM tiers WHERE is_active = true ORDER BY display_order ASC LIMIT 1`
	err := r.db.Get(&tier, query)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("no default tier found")
	}
	if err != nil {
		return nil, err
	}
	
	// Parse features
	if len(tier.FeaturesJSON) > 0 {
		var features []string
		if err := json.Unmarshal([]byte(tier.FeaturesJSON), &features); err == nil {
			tier.Features = features
		}
	}
	
	return &tier, nil
}

func (r *tierRepository) Update(tier *models.Tier) error {
	tier.UpdatedAt = time.Now()
	
	featuresJSON, _ := json.Marshal(tier.Features)

	query := `
		UPDATE tiers 
		SET name = ?, description = ?, ticket_limit = ?, monthly_fee = ?, yearly_fee = ?,
		    platform_fee_percent = ?, features = ?, priority_support = ?, featured_listings = ?,
		    analytics_access = ?, api_access = ?, ad_priority_days = ?, is_active = ?, display_order = ?, updated_at = ?
		WHERE id = ?
	`
	
	_, err := r.db.Exec(query,
		tier.Name, tier.Description, tier.TicketLimit, tier.MonthlyFee, tier.YearlyFee,
		tier.PlatformFeePercent, featuresJSON, tier.PrioritySupport, tier.FeaturedListings,
		tier.AnalyticsAccess, tier.APIAccess, tier.AdPriorityDays, tier.IsActive, tier.DisplayOrder,
		tier.UpdatedAt, tier.ID,
	)
	return err
}

func (r *tierRepository) Delete(id string) error {
	query := `DELETE FROM tiers WHERE id = ?`
	_, err := r.db.Exec(query, id)
	return err
}

func (r *tierRepository) List() ([]models.Tier, error) {
	query := `SELECT * FROM tiers ORDER BY display_order ASC`
	
	var tiers []models.Tier
	rows, err := r.db.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var tier models.Tier
		var featuresJSON string
		err := rows.Scan(
			&tier.ID, &tier.Name, &tier.Description, &tier.TicketLimit, &tier.MonthlyFee, &tier.YearlyFee,
			&tier.PlatformFeePercent, &featuresJSON, &tier.PrioritySupport, &tier.FeaturedListings,
			&tier.AnalyticsAccess, &tier.APIAccess, &tier.AdPriorityDays, &tier.IsActive, &tier.DisplayOrder,
			&tier.CreatedAt, &tier.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		
		if len(featuresJSON) > 0 {
			var features []string
			if err := json.Unmarshal([]byte(featuresJSON), &features); err == nil {
				tier.Features = features
			}
		}
		
		tiers = append(tiers, tier)
	}
	
	return tiers, nil
}

func (r *tierRepository) ListActive() ([]models.Tier, error) {
	query := `SELECT * FROM tiers WHERE is_active = true ORDER BY display_order ASC`
	
	var tiers []models.Tier
	rows, err := r.db.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var tier models.Tier
		var featuresJSON string
		err := rows.Scan(
			&tier.ID, &tier.Name, &tier.Description, &tier.TicketLimit, &tier.MonthlyFee, &tier.YearlyFee,
			&tier.PlatformFeePercent, &featuresJSON, &tier.PrioritySupport, &tier.FeaturedListings,
			&tier.AnalyticsAccess, &tier.APIAccess, &tier.AdPriorityDays, &tier.IsActive, &tier.DisplayOrder,
			&tier.CreatedAt, &tier.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		
		if len(featuresJSON) > 0 {
			var features []string
			if err := json.Unmarshal([]byte(featuresJSON), &features); err == nil {
				tier.Features = features
			}
		}
		
		tiers = append(tiers, tier)
	}
	
	return tiers, nil
}