package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/storage"
)

type TicketService interface {
	Create(sellerID string, ticket *models.Ticket) (*models.Ticket, error)
	GetByID(id string) (*models.Ticket, error)
	Update(sellerID string, ticket *models.Ticket) (*models.Ticket, error)
	Delete(sellerID, ticketID string) error
	UploadImages(ticketID string, images [][]byte) ([]string, error)
	DeleteImage(ticketID, imageID string) error
	SubmitForApproval(ticketID string) error
}

type ticketService struct {
	ticketRepo repositories.TicketRepository
	sellerRepo repositories.SellerRepository
	storage    *storage.S3Service
	audit      repositories.AuditRepository
}

func NewTicketService(ticketRepo repositories.TicketRepository, sellerRepo repositories.SellerRepository, storage *storage.S3Service, audit repositories.AuditRepository) TicketService {
	return &ticketService{
		ticketRepo: ticketRepo,
		sellerRepo: sellerRepo,
		storage:    storage,
		audit:      audit,
	}
}

func (s *ticketService) Create(sellerID string, ticket *models.Ticket) (*models.Ticket, error) {
	ticket.SellerID = sellerID
	ticket.Status = models.TicketStatusDraft
	return ticket, s.ticketRepo.Create(ticket)
}

func (s *ticketService) GetByID(id string) (*models.Ticket, error) {
	return s.ticketRepo.GetByID(id)
}

func (s *ticketService) Update(sellerID string, ticket *models.Ticket) (*models.Ticket, error) {
	return ticket, s.ticketRepo.Update(ticket)
}

func (s *ticketService) Delete(sellerID, ticketID string) error {
	return s.ticketRepo.Delete(ticketID)
}

func (s *ticketService) UploadImages(ticketID string, images [][]byte) ([]string, error) {
	urls := []string{}
	for i, img := range images {
		info, err := s.storage.UploadTicketImage(ticketID, i, img)
		if err != nil {
			return nil, err
		}
		urls = append(urls, info.URL)
	}
	return urls, nil
}

func (s *ticketService) DeleteImage(ticketID, imageID string) error {
	return nil
}

func (s *ticketService) SubmitForApproval(ticketID string) error {
	return s.ticketRepo.UpdateStatus(ticketID, models.TicketStatusPending)
}
