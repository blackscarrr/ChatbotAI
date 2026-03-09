package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/payment"
)

type AdService interface {
	CreateCampaign(userID string, req *models.CreateAdRequest) (*models.AdCampaign, error)
	GetCampaign(campaignID string) (*models.AdCampaign, error)
	GetUserCampaigns(userID string) ([]models.AdCampaign, error)
	UpdateCampaign(campaignID string, req *models.UpdateAdRequest) (*models.AdCampaign, error)
	DeleteCampaign(campaignID string) error
	GetCampaignAnalytics(campaignID string) (*models.AdAnalytics, error)
}

type adService struct {
	adRepo   repositories.AdRepository
	userRepo repositories.UserRepository
	payment  *payment.StripeService
}

func NewAdService(adRepo repositories.AdRepository, userRepo repositories.UserRepository, payment *payment.StripeService) AdService {
	return &adService{
		adRepo:   adRepo,
		userRepo: userRepo,
		payment:  payment,
	}
}

func (s *adService) CreateCampaign(userID string, req *models.CreateAdRequest) (*models.AdCampaign, error) {
	campaign := &models.AdCampaign{
		AgentID:   userID,
		Name:      req.Name,
		Placement: req.Placement,
		Tier:      req.Tier,
		Status:    models.AdStatusPending,
	}
	return campaign, nil
}

func (s *adService) GetCampaign(campaignID string) (*models.AdCampaign, error) {
	return s.adRepo.GetByID(campaignID)
}

func (s *adService) GetUserCampaigns(userID string) ([]models.AdCampaign, error) {
	return s.adRepo.GetByAgentID(userID)
}

func (s *adService) UpdateCampaign(campaignID string, req *models.UpdateAdRequest) (*models.AdCampaign, error) {
	campaign, _ := s.adRepo.GetByID(campaignID)
	return campaign, nil
}

func (s *adService) DeleteCampaign(campaignID string) error {
	return s.adRepo.Delete(campaignID)
}

func (s *adService) GetCampaignAnalytics(campaignID string) (*models.AdAnalytics, error) {
	return &models.AdAnalytics{
		CampaignID:  campaignID,
		Impressions: 0,
		Clicks:      0,
		CTR:         0,
		Spend:       0,
	}, nil
}
