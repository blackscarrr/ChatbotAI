package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
)

type SellerService interface {
	CreateProfile(userID string, req *models.CreateSellerRequest) (*models.Seller, error)
	GetProfile(sellerID string) (*models.Seller, error)
	GetMyProfile(userID string) (*models.Seller, error)
	UpdateProfile(sellerID string, req *models.UpdateSellerRequest) (*models.Seller, error)
	GetDashboard(sellerID string) (*models.SellerDashboard, error)
	GetSales(sellerID string) ([]models.Order, error)
	RequestPayout(sellerID string, req *models.PayoutRequest) (*models.Payout, error)
	GetPayouts(sellerID string) ([]models.Payout, error)
	Subscribe(sellerID string, tierID string) error
}

type sellerService struct {
	sellerRepo repositories.SellerRepository
	userRepo   repositories.UserRepository
	tierRepo   repositories.TierRepository
	payoutRepo repositories.PayoutRepository
}

func NewSellerService(sellerRepo repositories.SellerRepository, userRepo repositories.UserRepository, tierRepo repositories.TierRepository, payoutRepo repositories.PayoutRepository) SellerService {
	return &sellerService{
		sellerRepo: sellerRepo,
		userRepo:   userRepo,
		tierRepo:   tierRepo,
		payoutRepo: payoutRepo,
	}
}

func (s *sellerService) CreateProfile(userID string, req *models.CreateSellerRequest) (*models.Seller, error) {
	desc := req.Description
	seller := &models.Seller{
		UserID:           userID,
		BusinessName:     req.BusinessName,
		Description:      &desc,
		Status:           models.SellerStatusPending,
		PayoutMethodData: &req.PayoutMethod,
	}
	return seller, nil
}

func (s *sellerService) GetProfile(sellerID string) (*models.Seller, error) {
	return nil, nil
}

func (s *sellerService) GetMyProfile(userID string) (*models.Seller, error) {
	return nil, nil
}

func (s *sellerService) UpdateProfile(sellerID string, req *models.UpdateSellerRequest) (*models.Seller, error) {
	return nil, nil
}

func (s *sellerService) GetDashboard(sellerID string) (*models.SellerDashboard, error) {
	dashboard := &models.SellerDashboard{
		ActiveTickets: 0,
		TotalTickets:  0,
		PendingOrders: 0,
		PendingPayout: 0,
		MonthlySales:  []models.MonthlySale{},
		RecentOrders:  []models.OrderSummary{},
	}
	return dashboard, nil
}

func (s *sellerService) GetSales(sellerID string) ([]models.Order, error) {
	return []models.Order{}, nil
}

func (s *sellerService) RequestPayout(sellerID string, req *models.PayoutRequest) (*models.Payout, error) {
	payout := &models.Payout{
		SellerID: sellerID,
		Amount:   req.Amount,
		Currency: req.Currency,
		Status:   models.PayoutStatusPending,
	}
	return payout, nil
}

func (s *sellerService) GetPayouts(sellerID string) ([]models.Payout, error) {
	return []models.Payout{}, nil
}

func (s *sellerService) Subscribe(sellerID string, tierID string) error {
	return nil
}
