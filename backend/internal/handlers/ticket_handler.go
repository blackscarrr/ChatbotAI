package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ticket-marketplace/internal/services"
)

type TicketHandler struct {
	ticketService services.TicketService
}

func NewTicketHandler(ticketService services.TicketService) *TicketHandler {
	return &TicketHandler{ticketService: ticketService}
}

func (h *TicketHandler) GetTicket(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Get ticket"})
}

func (h *TicketHandler) CreateTicket(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Create ticket"})
}

func (h *TicketHandler) UpdateTicket(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Update ticket"})
}

func (h *TicketHandler) DeleteTicket(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Delete ticket"})
}

func (h *TicketHandler) UploadImages(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Upload images"})
}

func (h *TicketHandler) DeleteImage(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Delete image"})
}

func (h *TicketHandler) SubmitForApproval(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"message": "Submit for approval"})
}
