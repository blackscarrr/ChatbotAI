package repositories

import (
	"context"
	"database/sql"
	"fmt"
	"time"

	"ticket-marketplace/internal/models"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/mongo"
)

type AdRepository interface {
	Create(ad *models.AdCampaign) error
	GetByID(id string) (*models.AdCampaign, error)
	Update(ad *models.AdCampaign) error
	Delete(id string) error
	List(params AdListParams) (*AdListResult, error)
	GetByAgentID(agentID string) ([]models.AdCampaign, error)
}

type adRepository struct {
	db *sqlx.DB
}

func NewAdRepository(db *sqlx.DB) AdRepository {
	return &adRepository{db: db}
}

func (r *adRepository) Create(ad *models.AdCampaign) error {
	ad.ID = uuid.New().String()
	ad.CreatedAt = time.Now()
	ad.UpdatedAt = time.Now()
	ad.Status = models.AdStatusPending

	query := `
		INSERT INTO ads (id, agent_id, name, description, creative_url, target_url, placement, tier, 
			start_date, end_date, budget, currency, status, impressions_limit, impressions_count, 
			clicks_count, stripe_payment_id, created_at, updated_at)
		VALUES (:id, :agent_id, :name, :description, :creative_url, :target_url, :placement, :tier, 
			:start_date, :end_date, :budget, :currency, :status, :impressions_limit, :impressions_count, 
			:clicks_count, :stripe_payment_id, :created_at, :updated_at)
	`

	_, err := r.db.NamedExec(query, ad)
	return err
}

func (r *adRepository) GetByID(id string) (*models.AdCampaign, error) {
	var ad models.AdCampaign
	query := `
		SELECT id, agent_id, name, description, creative_url, target_url, placement, tier, 
			start_date, end_date, budget, currency, status, rejection_reason, impressions_limit, 
			impressions_count, clicks_count, stripe_payment_id, created_at, updated_at
		FROM ads WHERE id = ?
	`
	err := r.db.Get(&ad, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("ad not found")
	}
	return &ad, err
}

func (r *adRepository) Update(ad *models.AdCampaign) error {
	ad.UpdatedAt = time.Now()

	query := `
		UPDATE ads 
		SET name = :name, description = :description, creative_url = :creative_url, 
			target_url = :target_url, placement = :placement, tier = :tier,
			start_date = :start_date, end_date = :end_date, budget = :budget, 
			status = :status, impressions_limit = :impressions_limit,
			impressions_count = :impressions_count, clicks_count = :clicks_count,
			updated_at = :updated_at
		WHERE id = :id
	`

	_, err := r.db.NamedExec(query, ad)
	return err
}

func (r *adRepository) Delete(id string) error {
	query := `DELETE FROM ads WHERE id = ?`
	_, err := r.db.Exec(query, id)
	return err
}

type AdListParams struct {
	AgentID   string
	Status    string
	Placement string
	Page      int
	PageSize  int
}

type AdListResult struct {
	Ads        []models.AdCampaign `json:"ads"`
	TotalCount int                 `json:"total_count"`
	Page       int                 `json:"page"`
	PageSize   int                 `json:"page_size"`
	TotalPages int                 `json:"total_pages"`
}

func (r *adRepository) List(params AdListParams) (*AdListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE 1=1"
	args := []interface{}{}

	if params.AgentID != "" {
		whereClause += " AND agent_id = ?"
		args = append(args, params.AgentID)
	}
	if params.Status != "" {
		whereClause += " AND status = ?"
		args = append(args, params.Status)
	}
	if params.Placement != "" {
		whereClause += " AND placement = ?"
		args = append(args, params.Placement)
	}

	// Count total
	var totalCount int
	countQuery := "SELECT COUNT(*) FROM ads " + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Get ads
	query := `
		SELECT id, agent_id, name, description, creative_url, target_url, placement, tier, 
			start_date, end_date, budget, currency, status, rejection_reason, impressions_limit, 
			impressions_count, clicks_count, stripe_payment_id, created_at, updated_at
		FROM ads ` + whereClause + `
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`

	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var ads []models.AdCampaign
	err = r.db.Select(&ads, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &AdListResult{
		Ads:        ads,
		TotalCount: totalCount,
		Page:       params.Page,
		PageSize:   params.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (r *adRepository) GetByAgentID(agentID string) ([]models.AdCampaign, error) {
	var ads []models.AdCampaign
	query := `
		SELECT id, agent_id, name, description, creative_url, target_url, placement, tier, 
			start_date, end_date, budget, currency, status, rejection_reason, impressions_limit, 
			impressions_count, clicks_count, stripe_payment_id, created_at, updated_at
		FROM ads WHERE agent_id = ?
		ORDER BY created_at DESC
	`
	err := r.db.Select(&ads, query, agentID)
	return ads, err
}

// AuditRepository for MongoDB
type AuditRepository interface {
	Create(log *models.AuditLog) error
	List(filter models.AuditLogFilter) (*models.AuditLogResult, error)
}

type auditRepository struct {
	mongo *mongo.Collection
}

func NewAuditRepository(mongoClient *mongo.Client, databaseName string) AuditRepository {
	collection := mongoClient.Database(databaseName).Collection("audit_logs")
	return &auditRepository{mongo: collection}
}

func (r *auditRepository) Create(log *models.AuditLog) error {
	log.Timestamp = time.Now()
	_, err := r.mongo.InsertOne(context.Background(), log)
	return err
}

func (r *auditRepository) List(filter models.AuditLogFilter) (*models.AuditLogResult, error) {
	ctx := context.Background()

	query := bson.M{}
	if filter.ResourceType != "" {
		query["resource_type"] = filter.ResourceType
	}
	if filter.ResourceID != "" {
		query["resource_id"] = filter.ResourceID
	}
	if filter.ActorID != "" {
		query["actor_id"] = filter.ActorID
	}

	if filter.Page < 1 {
		filter.Page = 1
	}
	if filter.PageSize < 1 {
		filter.PageSize = 20
	}

	// Count total
	totalCount, err := r.mongo.CountDocuments(ctx, query)
	if err != nil {
		return nil, err
	}

	// Get logs
	cursor, err := r.mongo.Find(ctx, query)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var logs []models.AuditLog
	if err := cursor.All(ctx, &logs); err != nil {
		return nil, err
	}

	totalPages := int(totalCount) / filter.PageSize

	return &models.AuditLogResult{
		Logs:       logs,
		TotalCount: totalCount,
		Page:       filter.Page,
		PageSize:   filter.PageSize,
		TotalPages: totalPages,
	}, nil
}
