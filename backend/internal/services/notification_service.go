package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/email"
)

type NotificationService interface {
	GetNotifications(userID string) ([]models.Notification, error)
	GetNotification(notificationID string) (*models.Notification, error)
	MarkAsRead(notificationID string) error
	MarkAllAsRead(userID string) error
	DeleteNotification(notificationID string) error
	CreateNotification(notification *models.Notification) error
}

type notificationService struct {
	notificationRepo repositories.NotificationRepository
	emailService     *email.SendGridService
}

func NewNotificationService(notificationRepo repositories.NotificationRepository, emailService *email.SendGridService) NotificationService {
	return &notificationService{
		notificationRepo: notificationRepo,
		emailService:     emailService,
	}
}

func (s *notificationService) GetNotifications(userID string) ([]models.Notification, error) {
	return s.notificationRepo.GetByUserID(userID)
}

func (s *notificationService) GetNotification(notificationID string) (*models.Notification, error) {
	return s.notificationRepo.GetByID(notificationID)
}

func (s *notificationService) MarkAsRead(notificationID string) error {
	return s.notificationRepo.MarkAsRead(notificationID)
}

func (s *notificationService) MarkAllAsRead(userID string) error {
	return s.notificationRepo.MarkAllAsRead(userID)
}

func (s *notificationService) DeleteNotification(notificationID string) error {
	return s.notificationRepo.Delete(notificationID)
}

func (s *notificationService) CreateNotification(notification *models.Notification) error {
	return s.notificationRepo.Create(notification)
}
