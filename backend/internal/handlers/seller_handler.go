package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type SellerHandler struct {
	sellerService services.SellerService
}

func NewSellerHandler(sellerService services.SellerService) *SellerHandler {
	return &SellerHandler{sellerService: sellerService}
}

func (h *SellerHandler) CreateSellerProfile(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Create seller profile"})
}

func (h *SellerHandler) GetMySellerProfile(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get my seller profile"})
}

func (h *SellerHandler) UpdateSellerProfile(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Update seller profile"})
}

func (h *SellerHandler) GetDashboard(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get dashboard"})
}

func (h *SellerHandler) GetSales(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get sales"})
}

func (h *SellerHandler) RequestPayout(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Request payout"})
}

func (h *SellerHandler) GetPayouts(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get payouts"})
}

func (h *SellerHandler) Subscribe(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Subscribe"})
}
