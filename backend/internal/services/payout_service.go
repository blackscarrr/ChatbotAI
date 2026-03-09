package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/payment"
)

type PayoutService interface {
	GetPayout(payoutID string) (*models.Payout, error)
	GetSellerPayouts(sellerID string) ([]models.Payout, error)
	GetPendingPayouts() ([]models.Payout, error)
	ProcessPayout(payoutID string) error
	RejectPayout(payoutID string, reason string) error
}

type payoutService struct {
	payoutRepo repositories.PayoutRepository
	sellerRepo repositories.SellerRepository
	payment    *payment.StripeService
}

func NewPayoutService(payoutRepo repositories.PayoutRepository, sellerRepo repositories.SellerRepository, payment *payment.StripeService) PayoutService {
	return &payoutService{
		payoutRepo: payoutRepo,
		sellerRepo: sellerRepo,
		payment:    payment,
	}
}

func (s *payoutService) GetPayout(payoutID string) (*models.Payout, error) {
	return s.payoutRepo.GetByID(payoutID)
}

func (s *payoutService) GetSellerPayouts(sellerID string) ([]models.Payout, error) {
	return s.payoutRepo.GetBySellerID(sellerID)
}

func (s *payoutService) GetPendingPayouts() ([]models.Payout, error) {
	result, _ := s.payoutRepo.List(repositories.PayoutListParams{Status: "pending"})
	return result.Payouts, nil
}

func (s *payoutService) ProcessPayout(payoutID string) error {
	return nil
}

func (s *payoutService) RejectPayout(payoutID string, reason string) error {
	return nil
}
