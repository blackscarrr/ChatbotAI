package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/email"
)

type UserService interface {
	GetProfile(userID string) (*models.User, error)
	UpdateProfile(userID string, req *models.UpdateUserRequest) (*models.User, error)
	ChangePassword(userID string, req *models.ChangePasswordRequest) error
	UploadAvatar(userID string, avatarURL string) error
}

type userService struct {
	userRepo     repositories.UserRepository
	sellerRepo   repositories.SellerRepository
	emailService *email.SendGridService
}

func NewUserService(userRepo repositories.UserRepository, sellerRepo repositories.SellerRepository, emailService *email.SendGridService) UserService {
	return &userService{
		userRepo:     userRepo,
		sellerRepo:   sellerRepo,
		emailService: emailService,
	}
}

func (s *userService) GetProfile(userID string) (*models.User, error) {
	return s.userRepo.GetByID(userID)
}

func (s *userService) UpdateProfile(userID string, req *models.UpdateUserRequest) (*models.User, error) {
	user, err := s.userRepo.GetByID(userID)
	if err != nil {
		return nil, err
	}

	if req.FirstName != nil {
		user.FirstName = *req.FirstName
	}
	if req.LastName != nil {
		user.LastName = *req.LastName
	}
	if req.Phone != nil {
		user.Phone = req.Phone
	}

	err = s.userRepo.Update(user)
	return user, err
}

func (s *userService) ChangePassword(userID string, req *models.ChangePasswordRequest) error {
	// In production, verify current password and update
	return nil
}

func (s *userService) UploadAvatar(userID string, avatarURL string) error {
	user, err := s.userRepo.GetByID(userID)
	if err != nil {
		return err
	}
	user.AvatarURL = &avatarURL
	return s.userRepo.Update(user)
}
