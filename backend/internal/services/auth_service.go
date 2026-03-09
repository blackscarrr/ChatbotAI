package services

import (
	"errors"
	"time"

	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/email"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

type AuthService interface {
	Register(req *models.RegisterRequest) (*models.User, string, string, error)
	Login(req *models.LoginRequest) (*models.User, string, string, error)
	RefreshToken(refreshToken string) (string, string, error)
	VerifyEmail(token string) error
	PasswordResetRequest(email string) error
	PasswordReset(req *models.ResetPasswordRequest) error
	ValidateToken(tokenString string) (*jwt.Token, error)
}

type authService struct {
	userRepo      repositories.UserRepository
	emailService  *email.SendGridService
	jwtSecret     string
	refreshSecret string
}

func NewAuthService(userRepo repositories.UserRepository, emailService *email.SendGridService, jwtSecret, refreshSecret string) AuthService {
	return &authService{
		userRepo:      userRepo,
		emailService:  emailService,
		jwtSecret:     jwtSecret,
		refreshSecret: refreshSecret,
	}
}

func (s *authService) Register(req *models.RegisterRequest) (*models.User, string, string, error) {
	// Check if user exists
	existingUser, _ := s.userRepo.GetByEmail(req.Email)
	if existingUser != nil {
		return nil, "", "", errors.New("email already registered")
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, "", "", err
	}

	// Determine role
	role := models.RoleBuyer
	if req.Role == "seller" {
		role = models.RoleSeller
	} else if req.Role == "ads_agent" {
		role = models.RoleAdsAgent
	}

	// Create user
	user := &models.User{
		Email:        req.Email,
		PasswordHash: string(hashedPassword),
		FirstName:    req.FirstName,
		LastName:     req.LastName,
		Role:         role,
	}

	if err := s.userRepo.Create(user); err != nil {
		return nil, "", "", err
	}

	// Generate tokens
	accessToken, refreshToken, err := s.generateTokens(user)
	if err != nil {
		return nil, "", "", err
	}

	// Send welcome email
	_ = s.emailService.SendWelcomeEmail(user.Email, user.FirstName)

	return user, accessToken, refreshToken, nil
}

func (s *authService) Login(req *models.LoginRequest) (*models.User, string, string, error) {
	user, err := s.userRepo.GetByEmail(req.Email)
	if err != nil {
		return nil, "", "", errors.New("invalid credentials")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password)); err != nil {
		return nil, "", "", errors.New("invalid credentials")
	}

	// Update last login
	_ = s.userRepo.UpdateLastLogin(user.ID)

	// Generate tokens
	accessToken, refreshToken, err := s.generateTokens(user)
	if err != nil {
		return nil, "", "", err
	}

	return user, accessToken, refreshToken, nil
}

func (s *authService) RefreshToken(refreshToken string) (string, string, error) {
	token, err := jwt.Parse(refreshToken, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("invalid signing method")
		}
		return []byte(s.refreshSecret), nil
	})

	if err != nil || !token.Valid {
		return "", "", errors.New("invalid refresh token")
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return "", "", errors.New("invalid token claims")
	}

	userID, ok := claims["sub"].(string)
	if !ok {
		return "", "", errors.New("invalid user id in token")
	}

	user, err := s.userRepo.GetByID(userID)
	if err != nil {
		return "", "", errors.New("user not found")
	}

	return s.generateTokens(user)
}

func (s *authService) VerifyEmail(token string) error {
	// In production, decode and verify the token
	return nil
}

func (s *authService) PasswordResetRequest(emailStr string) error {
	user, err := s.userRepo.GetByEmail(emailStr)
	if err != nil {
		return nil // Don't reveal if email exists
	}

	token := "reset_" + time.Now().Format("20060102150405")
	_ = s.emailService.SendPasswordResetEmail(user.Email, token)

	return nil
}

func (s *authService) PasswordReset(req *models.ResetPasswordRequest) error {
	// In production, verify token and reset password
	return nil
}

func (s *authService) ValidateToken(tokenString string) (*jwt.Token, error) {
	return jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("invalid signing method")
		}
		return []byte(s.jwtSecret), nil
	})
}

func (s *authService) generateTokens(user *models.User) (string, string, error) {
	// Access token
	accessClaims := jwt.MapClaims{
		"sub":  user.ID,
		"role": user.Role,
		"exp":  time.Now().Add(time.Hour * 24).Unix(),
	}
	accessToken := jwt.NewWithClaims(jwt.SigningMethodHS256, accessClaims)
	accessTokenString, err := accessToken.SignedString([]byte(s.jwtSecret))
	if err != nil {
		return "", "", err
	}

	// Refresh token
	refreshClaims := jwt.MapClaims{
		"sub": user.ID,
		"exp": time.Now().Add(time.Hour * 24 * 30).Unix(),
	}
	refreshToken := jwt.NewWithClaims(jwt.SigningMethodHS256, refreshClaims)
	refreshTokenString, err := refreshToken.SignedString([]byte(s.refreshSecret))
	if err != nil {
		return "", "", err
	}

	return accessTokenString, refreshTokenString, nil
}
