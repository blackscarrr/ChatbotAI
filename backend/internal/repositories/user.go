package repositories

import (
	"database/sql"
	"fmt"
	"time"

	"github.com/jmoiron/sqlx"
	"github.com/google/uuid"
	"ticket-marketplace/internal/models"
)

type UserRepository interface {
	Create(user *models.User) error
	GetByID(id string) (*models.User, error)
	GetByEmail(email string) (*models.User, error)
	Update(user *models.User) error
	UpdatePassword(id string, passwordHash string) error
	VerifyEmail(id string) error
	UpdateLastLogin(id string) error
	List(params UserListParams) (*UserListResult, error)
	ChangeRole(id string, role models.UserRole) error
	ChangeStatus(id string, status models.UserStatus) error
}

type userRepository struct {
	db *sqlx.DB
}

func NewUserRepository(db *sqlx.DB) UserRepository {
	return &userRepository{db: db}
}

func (r *userRepository) Create(user *models.User) error {
	user.ID = uuid.New().String()
	user.CreatedAt = time.Now()
	user.UpdatedAt = time.Now()
	user.Status = models.UserStatusActive

	query := `
		INSERT INTO users (id, email, password_hash, role, first_name, last_name, phone, status, created_at, updated_at)
		VALUES (:id, :email, :password_hash, :role, :first_name, :last_name, :phone, :status, :created_at, :updated_at)
	`

	_, err := r.db.NamedExec(query, user)
	return err
}

func (r *userRepository) GetByID(id string) (*models.User, error) {
	var user models.User
	query := `
		SELECT id, email, password_hash, role, first_name, last_name, phone, avatar_url, status, 
		       email_verified_at, accepted_terms_at, last_login_at, created_at, updated_at
		FROM users WHERE id = ?
	`
	err := r.db.Get(&user, query, id)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("user not found")
	}
	return &user, err
}

func (r *userRepository) GetByEmail(email string) (*models.User, error) {
	var user models.User
	query := `
		SELECT id, email, password_hash, role, first_name, last_name, phone, avatar_url, status, 
		       email_verified_at, accepted_terms_at, last_login_at, created_at, updated_at
		FROM users WHERE email = ?
	`
	err := r.db.Get(&user, query, email)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("user not found")
	}
	return &user, err
}

func (r *userRepository) Update(user *models.User) error {
	user.UpdatedAt = time.Now()
	
	query := `
		UPDATE users 
		SET first_name = :first_name, last_name = :last_name, phone = :phone, 
		    avatar_url = :avatar_url, updated_at = :updated_at
		WHERE id = :id
	`
	
	_, err := r.db.NamedExec(query, user)
	return err
}

func (r *userRepository) UpdatePassword(id string, passwordHash string) error {
	query := `UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, passwordHash, time.Now(), id)
	return err
}

func (r *userRepository) VerifyEmail(id string) error {
	now := time.Now()
	query := `UPDATE users SET email_verified_at = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, now, now, id)
	return err
}

func (r *userRepository) UpdateLastLogin(id string) error {
	now := time.Now()
	query := `UPDATE users SET last_login_at = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, now, now, id)
	return err
}

type UserListParams struct {
	Role     string
	Status   string
	Search   string
	Page     int
	PageSize int
}

type UserListResult struct {
	Users      []models.User `json:"users"`
	TotalCount int           `json:"total_count"`
	Page       int           `json:"page"`
	PageSize   int           `json:"page_size"`
	TotalPages int           `json:"total_pages"`
}

func (r *userRepository) List(params UserListParams) (*UserListResult, error) {
	if params.Page < 1 {
		params.Page = 1
	}
	if params.PageSize < 1 {
		params.PageSize = 20
	}

	whereClause := "WHERE 1=1"
	args := []interface{}{}

	if params.Role != "" {
		whereClause += " AND role = ?"
		args = append(args, params.Role)
	}
	if params.Status != "" {
		whereClause += " AND status = ?"
		args = append(args, params.Status)
	}
	if params.Search != "" {
		whereClause += " AND (email LIKE ? OR first_name LIKE ? OR last_name LIKE ?)"
		searchPattern := "%" + params.Search + "%"
		args = append(args, searchPattern, searchPattern, searchPattern)
	}

	// Count total
	var totalCount int
	countQuery := "SELECT COUNT(*) FROM users " + whereClause
	err := r.db.Get(&totalCount, countQuery, args...)
	if err != nil {
		return nil, err
	}

	// Get users
	query := `
		SELECT id, email, role, first_name, last_name, phone, avatar_url, status, 
		       email_verified_at, accepted_terms_at, last_login_at, created_at, updated_at
		FROM users ` + whereClause + `
		ORDER BY created_at DESC
		LIMIT ? OFFSET ?
	`
	
	offset := (params.Page - 1) * params.PageSize
	args = append(args, params.PageSize, offset)

	var users []models.User
	err = r.db.Select(&users, query, args...)
	if err != nil {
		return nil, err
	}

	totalPages := (totalCount + params.PageSize - 1) / params.PageSize

	return &UserListResult{
		Users:      users,
		TotalCount: totalCount,
		Page:       params.Page,
		PageSize:   params.PageSize,
		TotalPages: totalPages,
	}, nil
}

func (r *userRepository) ChangeRole(id string, role models.UserRole) error {
	query := `UPDATE users SET role = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, role, time.Now(), id)
	return err
}

func (r *userRepository) ChangeStatus(id string, status models.UserStatus) error {
	query := `UPDATE users SET status = ?, updated_at = ? WHERE id = ?`
	_, err := r.db.Exec(query, status, time.Now(), id)
	return err
}