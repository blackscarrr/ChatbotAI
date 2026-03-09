package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
)

type AdminService interface {
	GetUsers(params repositories.UserListParams) (*repositories.UserListResult, error)
	GetUser(userID string) (*models.User, error)
	UpdateUser(userID string, req *models.UpdateUserRequest) (*models.User, error)
	ChangeUserRole(userID string, role models.UserRole) error
	SuspendUser(userID string) error
	ActivateUser(userID string) error
	GetPendingSellers() ([]models.Seller, error)
	ApproveSeller(sellerID string, tierID string) error
	RejectSeller(sellerID string, reason string) error
	ChangeSellerTier(sellerID string, tierID string) error
	GetPendingTickets() ([]models.Ticket, error)
	ApproveTicket(ticketID string) error
	RejectTicket(ticketID string, reason string) error
	GetSettings() (map[string]interface{}, error)
	UpdateSettings(settings map[string]interface{}) error
	GetAllAds() ([]models.AdCampaign, error)
	ApproveAd(adID string) error
	RejectAd(adID string, reason string) error
	GetSalesReport() (interface{}, error)
	GetSellersReport() (interface{}, error)
	GetPayoutsReport() (interface{}, error)
}

type adminService struct {
	userRepo   repositories.UserRepository
	sellerRepo repositories.SellerRepository
	ticketRepo repositories.TicketRepository
	orderRepo  repositories.OrderRepository
	payoutRepo repositories.PayoutRepository
	adRepo     repositories.AdRepository
}

func NewAdminService(userRepo repositories.UserRepository, sellerRepo repositories.SellerRepository, ticketRepo repositories.TicketRepository, orderRepo repositories.OrderRepository, payoutRepo repositories.PayoutRepository, adRepo repositories.AdRepository) AdminService {
	return &adminService{
		userRepo:   userRepo,
		sellerRepo: sellerRepo,
		ticketRepo: ticketRepo,
		orderRepo:  orderRepo,
		payoutRepo: payoutRepo,
		adRepo:     adRepo,
	}
}

func (s *adminService) GetUsers(params repositories.UserListParams) (*repositories.UserListResult, error) {
	return s.userRepo.List(params)
}

func (s *adminService) GetUser(userID string) (*models.User, error) {
	return s.userRepo.GetByID(userID)
}

func (s *adminService) UpdateUser(userID string, req *models.UpdateUserRequest) (*models.User, error) {
	user, _ := s.userRepo.GetByID(userID)
	return user, nil
}

func (s *adminService) ChangeUserRole(userID string, role models.UserRole) error {
	return s.userRepo.ChangeRole(userID, role)
}

func (s *adminService) SuspendUser(userID string) error {
	return s.userRepo.ChangeStatus(userID, models.UserStatusSuspended)
}

func (s *adminService) ActivateUser(userID string) error {
	return s.userRepo.ChangeStatus(userID, models.UserStatusActive)
}

func (s *adminService) GetPendingSellers() ([]models.Seller, error) {
	return []models.Seller{}, nil
}

func (s *adminService) ApproveSeller(sellerID string, tierID string) error {
	return nil
}

func (s *adminService) RejectSeller(sellerID string, reason string) error {
	return nil
}

func (s *adminService) ChangeSellerTier(sellerID string, tierID string) error {
	return nil
}

func (s *adminService) GetPendingTickets() ([]models.Ticket, error) {
	return []models.Ticket{}, nil
}

func (s *adminService) ApproveTicket(ticketID string) error {
	return nil
}

func (s *adminService) RejectTicket(ticketID string, reason string) error {
	return nil
}

func (s *adminService) GetSettings() (map[string]interface{}, error) {
	return map[string]interface{}{}, nil
}

func (s *adminService) UpdateSettings(settings map[string]interface{}) error {
	return nil
}

func (s *adminService) GetAllAds() ([]models.AdCampaign, error) {
	return []models.AdCampaign{}, nil
}

func (s *adminService) ApproveAd(adID string) error {
	return nil
}

func (s *adminService) RejectAd(adID string, reason string) error {
	return nil
}

func (s *adminService) GetSalesReport() (interface{}, error) {
	return map[string]interface{}{}, nil
}

func (s *adminService) GetSellersReport() (interface{}, error) {
	return map[string]interface{}{}, nil
}

func (s *adminService) GetPayoutsReport() (interface{}, error) {
	return map[string]interface{}{}, nil
}
