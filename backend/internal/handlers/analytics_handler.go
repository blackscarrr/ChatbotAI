package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type AnalyticsHandler struct {
	analyticsService services.AnalyticsService
}

func NewAnalyticsHandler(analyticsService services.AnalyticsService) *AnalyticsHandler {
	return &AnalyticsHandler{analyticsService: analyticsService}
}

func (h *AnalyticsHandler) GetAdminAnalytics(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get admin analytics"})
}

func (h *AnalyticsHandler) GetSellerAnalytics(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get seller analytics"})
}

func (h *AnalyticsHandler) GetUserAnalytics(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get user analytics"})
}
