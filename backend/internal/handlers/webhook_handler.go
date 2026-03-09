package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
	"ticket-marketplace/pkg/payment"
)

type WebhookHandler struct {
	paymentService *payment.StripeService
	orderService   services.OrderService
}

func NewWebhookHandler(paymentService *payment.StripeService, orderService services.OrderService) *WebhookHandler {
	return &WebhookHandler{
		paymentService: paymentService,
		orderService:   orderService,
	}
}

func (h *WebhookHandler) HandleStripeWebhook(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Webhook handled"})
}
