package repositories

import (
	"database/sql"
	"fmt"
	"time"

	"ticket-marketplace/internal/models"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
)

type NotificationRepository interface {
	Create(notification *models.Notification) error
	GetByID(id string) (*models.Notification, error)
	List(params models.NotificationListParams) (*models.NotificationListResult, error)
	GetByUserID(userID string) ([]models.Notification, error)
	MarkAsRead(id string) error
	MarkAllAsRead(userID string) error
	Delete(id string) error
}

type notificationRepository struct {
	db *sqlx.DB
}

func NewNotificationRepository(db *sqlx.DB) NotificationRepository {
	return &notificationRepository{db: db}
}

func (r *notificationRepository) Create(notification *models.Notification) error {
	notification.ID = uuid.New().String()
	notification.CreatedAt = time.Now()
	notification.IsRead = false

	query := `
		INSERT INTO notifications (id, user_id, type, title, message, data, is_read, read_at, created_at)
		VALUES (:id, :user_id, :type, :title, :message, :data, :is_read, :read_at, :created_at)
	`

	_, err := r.db.NamedExec(query, notification)
	return err
}

func (r *notificationRepository) GetByID(id string) (*models.Notification, error) {
	var notification models.Notification
	query := `
		SELECT id, user_id, type, title, message, data, is_read, read_at, created_at
		FROM notifications WHERE id = ?
	`
	err := r.db.Get(&notification, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("notification not found")
	}
	return &notification, err
}

func (r *notificationRepository) List(params models.NotificationListParams) (*models.NotificationListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE user_id = ?"
	args := []interface{}{params.UserID}

	if params.Type != "" {
		whereClause += " AND type = ?"
		args = append(args, params.Type)
	}
	if params.IsRead != nil {
		if *params.IsRead {
			whereClause += " AND is_read = true"
		} else {
			whereClause += " AND is_read = false"
		}
	}

	// Count total
	var totalCount int
	countQuery := "SELECT COUNT(*) FROM notifications " + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Count unread
	var unreadCount int
	unreadQuery := "SELECT COUNT(*) FROM notifications WHERE user_id = ? AND is_read = false"
	err = r.db.Get(&unreadCount, unreadQuery, params.UserID)
	if err != nil {
		return nil, err
	}

	// Get notifications
	query := `
		SELECT id, user_id, type, title, message, data, is_read, read_at, created_at
		FROM notifications ` + whereClause + `
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`

	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var notifications []models.Notification
	err = r.db.Select(&notifications, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &models.NotificationListResult{
		Notifications: notifications,
		TotalCount:    totalCount,
		UnreadCount:   unreadCount,
		Page:          params.Page,
		PageSize:      params.PageSize,
		TotalPages:    totalPages,
	}, nil
}

func (r *notificationRepository) GetByUserID(userID string) ([]models.Notification, error) {
	var notifications []models.Notification
	query := `
		SELECT id, user_id, type, title, message, data, is_read, read_at, created_at
		FROM notifications WHERE user_id = ?
		ORDER BY created_at DESC
	`
	err := r.db.Select(&notifications, query, userID)
	return notifications, err
}

func (r *notificationRepository) MarkAsRead(id string) error {
	now := time.Now()
	query := `UPDATE notifications SET is_read = true, read_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, now, id)
	return err
}

func (r *notificationRepository) MarkAllAsRead(userID string) error {
	now := time.Now()
	query := `UPDATE notifications SET is_read = true, read_at = ? WHERE user_id = ?`
	_, err := r.db.Exec(query, now, userID)
	return err
}

func (r *notificationRepository) Delete(id string) error {
	query := `DELETE FROM notifications WHERE id = ?`
	_, err := r.db.Exec(query, id)
	return err
}
