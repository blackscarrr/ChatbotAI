package services

import (
	"ticket-marketplace/internal/models"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/pkg/email"
	"ticket-marketplace/pkg/payment"
)

type OrderService interface {
	GetOrder(orderID string) (*models.Order, error)
	GetUserOrders(userID string) ([]models.Order, error)
	CancelOrder(orderID string) error
	RequestRefund(orderID string, reason string) error
	GetCart(userID string) ([]models.CartItem, error)
	AddToCart(userID string, req *models.AddToCartRequest) error
	UpdateCartItem(itemID string, quantity int) error
	RemoveFromCart(itemID string) error
	ClearCart(userID string) error
	Checkout(userID string, req *models.CheckoutRequest) (*models.CheckoutResponse, error)
}

type orderService struct {
	orderRepo    repositories.OrderRepository
	ticketRepo   repositories.TicketRepository
	sellerRepo   repositories.SellerRepository
	payment      *payment.StripeService
	emailService *email.SendGridService
}

func NewOrderService(orderRepo repositories.OrderRepository, ticketRepo repositories.TicketRepository, sellerRepo repositories.SellerRepository, payment *payment.StripeService, emailService *email.SendGridService) OrderService {
	return &orderService{
		orderRepo:    orderRepo,
		ticketRepo:   ticketRepo,
		sellerRepo:   sellerRepo,
		payment:      payment,
		emailService: emailService,
	}
}

func (s *orderService) GetOrder(orderID string) (*models.Order, error) {
	return s.orderRepo.GetByID(orderID)
}

func (s *orderService) GetUserOrders(userID string) ([]models.Order, error) {
	return s.orderRepo.GetByUserID(userID)
}

func (s *orderService) CancelOrder(orderID string) error {
	return nil
}

func (s *orderService) RequestRefund(orderID string, reason string) error {
	return nil
}

func (s *orderService) GetCart(userID string) ([]models.CartItem, error) {
	return []models.CartItem{}, nil
}

func (s *orderService) AddToCart(userID string, req *models.AddToCartRequest) error {
	return nil
}

func (s *orderService) UpdateCartItem(itemID string, quantity int) error {
	return nil
}

func (s *orderService) RemoveFromCart(itemID string) error {
	return nil
}

func (s *orderService) ClearCart(userID string) error {
	return nil
}

func (s *orderService) Checkout(userID string, req *models.CheckoutRequest) (*models.CheckoutResponse, error) {
	resp := &models.CheckoutResponse{
		OrderID:      "order_" + "dummy",
		ClientSecret: "secret_dummy",
		Amount:       100,
		Currency:     req.Currency,
	}
	return resp, nil
}
