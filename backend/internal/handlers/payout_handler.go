package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type PayoutHandler struct {
	payoutService services.PayoutService
}

func NewPayoutHandler(payoutService services.PayoutService) *PayoutHandler {
	return &PayoutHandler{payoutService: payoutService}
}

func (h *PayoutHandler) GetPayouts(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get payouts"})
}

func (h *PayoutHandler) GetPendingPayouts(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get pending payouts"})
}

func (h *PayoutHandler) ProcessPayout(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Process payout"})
}
