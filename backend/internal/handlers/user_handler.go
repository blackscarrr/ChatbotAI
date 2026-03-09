package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type UserHandler struct {
	userService services.UserService
}

func NewUserHandler(userService services.UserService) *UserHandler {
	return &UserHandler{userService: userService}
}

func (h *UserHandler) GetCurrentUser(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get current user"})
}

func (h *UserHandler) UpdateCurrentUser(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Update current user"})
}

func (h *UserHandler) UploadAvatar(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Upload avatar"})
}

func (h *UserHandler) GetNotifications(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get notifications"})
}

func (h *UserHandler) MarkAsRead(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Mark as read"})
}

func (h *UserHandler) MarkAllAsRead(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Mark all as read"})
}
