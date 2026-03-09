package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type TierHandler struct {
	tierService services.TierService
}

func NewTierHandler(tierService services.TierService) *TierHandler {
	return &TierHandler{tierService: tierService}
}

func (h *TierHandler) GetTiers(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get tiers"})
}

func (h *TierHandler) GetTier(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get tier"})
}

func (h *TierHandler) CreateTier(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Create tier"})
}

func (h *TierHandler) UpdateTier(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Update tier"})
}

func (h *TierHandler) DeleteTier(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Delete tier"})
}
