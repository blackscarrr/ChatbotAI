package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
)

type TierService interface {
	GetTiers() ([]models.Tier, error)
	GetTierByID(id string) (*models.Tier, error)
	CreateTier(tier *models.Tier) error
	UpdateTier(tier *models.Tier) error
	DeleteTier(id string) error
}

type tierService struct {
	tierRepo repositories.TierRepository
}

func NewTierService(tierRepo repositories.TierRepository) TierService {
	return &tierService{tierRepo: tierRepo}
}

func (s *tierService) GetTiers() ([]models.Tier, error) {
	return []models.Tier{
		{ID: "free", Name: "Free", TicketLimit: 10, MonthlyFee: 0, PlatformFeePercent: 10, Features: []string{"10 listings", "Basic support"}},
		{ID: "basic", Name: "Basic", TicketLimit: 50, MonthlyFee: 29, PlatformFeePercent: 8, Features: []string{"50 listings", "Email support"}},
		{ID: "premium", Name: "Premium", TicketLimit: 200, MonthlyFee: 99, PlatformFeePercent: 5, Features: []string{"200 listings", "Priority support", "Analytics"}},
		{ID: "enterprise", Name: "Enterprise", TicketLimit: -1, MonthlyFee: 299, PlatformFeePercent: 3, Features: []string{"Unlimited listings", "24/7 support", "Advanced analytics", "API access"}},
	}, nil
}

func (s *tierService) GetTierByID(id string) (*models.Tier, error) {
	tiers, _ := s.GetTiers()
	for _, tier := range tiers {
		if tier.ID == id {
			return &tier, nil
		}
	}
	return nil, nil
}

func (s *tierService) CreateTier(tier *models.Tier) error {
	return nil
}

func (s *tierService) UpdateTier(tier *models.Tier) error {
	return nil
}

func (s *tierService) DeleteTier(id string) error {
	return nil
}
