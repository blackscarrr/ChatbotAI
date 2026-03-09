package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type AdHandler struct {
	adService services.AdService
}

func NewAdHandler(adService services.AdService) *AdHandler {
	return &AdHandler{adService: adService}
}

func (h *AdHandler) CreateCampaign(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Create campaign"})
}

func (h *AdHandler) GetMyCampaigns(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get my campaigns"})
}

func (h *AdHandler) GetCampaign(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get campaign"})
}

func (h *AdHandler) UpdateCampaign(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Update campaign"})
}

func (h *AdHandler) CancelCampaign(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Cancel campaign"})
}

func (h *AdHandler) GetCampaignAnalytics(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get campaign analytics"})
}
