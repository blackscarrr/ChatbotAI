package models

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

type AuditAction string

const (
	AuditActionCreate AuditAction = "create"
	AuditActionUpdate AuditAction = "update"
	AuditActionDelete AuditAction = "delete"
	AuditActionView   AuditAction = "view"
	AuditActionLogin  AuditAction = "login"
	AuditActionLogout AuditAction = "logout"
	AuditActionApprove AuditAction = "approve"
	AuditActionReject  AuditAction = "reject"
)

type AuditLog struct {
	ID           primitive.ObjectID     `json:"id" bson:"_id,omitempty"`
	ResourceType string                 `json:"resource_type" bson:"resource_type"`
	ResourceID   string                 `json:"resource_id" bson:"resource_id"`
	Action       AuditAction            `json:"action" bson:"action"`
	ActorID      string                 `json:"actor_id" bson:"actor_id"`
	ActorRole    string                 `json:"actor_role" bson:"actor_role"`
	ActorIP      string                 `json:"actor_ip" bson:"actor_ip"`
	ActorUserAgent string               `json:"actor_user_agent" bson:"actor_user_agent"`
	ChangeSet    map[string]ChangeDetail `json:"change_set,omitempty" bson:"change_set,omitempty"`
	Metadata     map[string]interface{} `json:"metadata,omitempty" bson:"metadata,omitempty"`
	Timestamp    time.Time              `json:"timestamp" bson:"timestamp"`
}

type ChangeDetail struct {
	Old interface{} `json:"old" bson:"old"`
	New interface{} `json:"new" bson:"new"`
}

type AuditLogFilter struct {
	ResourceType string
	ResourceID   string
	Action       string
	ActorID      string
	StartDate    *time.Time
	EndDate      *time.Time
	Page         int
	PageSize     int
}

type AuditLogResult struct {
	Logs       []AuditLog `json:"logs"`
	TotalCount int64      `json:"total_count"`
	Page       int        `json:"page"`
	PageSize   int        `json:"page_size"`
	TotalPages int        `json:"total_pages"`
}