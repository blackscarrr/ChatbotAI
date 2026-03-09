package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
)

type SearchService interface {
	SearchTickets(params models.TicketSearchParams) (*models.TicketSearchResult, error)
}

type searchService struct {
	ticketRepo repositories.TicketRepository
}

func NewSearchService(ticketRepo repositories.TicketRepository) SearchService {
	return &searchService{ticketRepo: ticketRepo}
}

func (s *searchService) SearchTickets(params models.TicketSearchParams) (*models.TicketSearchResult, error) {
	tickets := []models.Ticket{}
	return &models.TicketSearchResult{
		Tickets:    tickets,
		TotalCount: 0,
		Page:       params.Page,
		PageSize:   params.PageSize,
	}, nil
}
