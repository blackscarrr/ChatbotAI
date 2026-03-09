package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type NotificationHandler struct {
	notificationService services.NotificationService
}

func NewNotificationHandler(notificationService services.NotificationService) *NotificationHandler {
	return &NotificationHandler{notificationService: notificationService}
}

func (h *NotificationHandler) GetNotifications(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get notifications"})
}

func (h *NotificationHandler) MarkAsRead(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Mark as read"})
}

func (h *NotificationHandler) MarkAllAsRead(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Mark all as read"})
}
