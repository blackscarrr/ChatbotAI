package email

import (
	"fmt"
)

// SendGridService implements email sending via SendGrid
type SendGridService struct {
	apiKey    string
	fromEmail string
	fromName  string
}

// NewSendGridService creates a new email service
func NewSendGridService(apiKey, fromEmail string) *SendGridService {
	return &SendGridService{
		apiKey:    apiKey,
		fromEmail: fromEmail,
		fromName:  "Ticket Marketplace",
	}
}

// EmailData holds email template data
type EmailData struct {
	To          string
	Subject     string
	TemplateID  string
	DynamicData map[string]interface{}
}

// SendEmail sends an email
func (s *SendGridService) SendEmail(to, subject, body string) error {
	// In production, this would use SendGrid's API
	// For now, we'll simulate the email sending

	msg := fmt.Sprintf("From: %s <%s>\r\n", s.fromName, s.fromEmail)
	msg += fmt.Sprintf("To: %s\r\n", to)
	msg += fmt.Sprintf("Subject: %s\r\n", subject)
	msg += "\r\n"
	msg += body

	// In production, use SendGrid API
	// err := smtp.SendMail("smtp.sendgrid.net:587",
	// 	smtp.PlainAuth("", "apikey", s.apiKey, "smtp.sendgrid.net"),
	// 	s.fromEmail, []string{to}, []byte(msg))

	fmt.Printf("[Email] Sending to %s: %s\n", to, subject)
	return nil
}

// SendWelcomeEmail sends a welcome email to new users
func (s *SendGridService) SendWelcomeEmail(to, name string) error {
	subject := "Welcome to Ticket Marketplace"
	body := fmt.Sprintf("Hello %s,\n\nWelcome to Ticket Marketplace! We're excited to have you on board.\n\nBest regards,\nThe Ticket Marketplace Team", name)
	return s.SendEmail(to, subject, body)
}

// SendVerificationEmail sends email verification
func (s *SendGridService) SendVerificationEmail(to, token string) error {
	subject := "Verify your email address"
	body := fmt.Sprintf("Please verify your email by clicking the link below:\n\nhttps://ticketmarketplace.com/verify?token=%s\n\nBest regards,\nThe Ticket Marketplace Team", token)
	return s.SendEmail(to, subject, body)
}

// SendPasswordResetEmail sends password reset email
func (s *SendGridService) SendPasswordResetEmail(to, token string) error {
	subject := "Reset your password"
	body := fmt.Sprintf("You requested a password reset. Click the link below to reset your password:\n\nhttps://ticketmarketplace.com/reset-password?token=%s\n\nIf you didn't request this, please ignore this email.\n\nBest regards,\nThe Ticket Marketplace Team", token)
	return s.SendEmail(to, subject, body)
}

// SendOrderConfirmation sends order confirmation email
func (s *SendGridService) SendOrderConfirmation(to string, orderID string, tickets []map[string]interface{}) error {
	subject := "Order Confirmation - " + orderID
	body := fmt.Sprintf("Thank you for your purchase!\n\nOrder ID: %s\n\nYour tickets:\n", orderID)
	for _, ticket := range tickets {
		body += fmt.Sprintf("- %v\n", ticket)
	}
	body += "\nBest regards,\nThe Ticket Marketplace Team"
	return s.SendEmail(to, subject, body)
}

// SendSellerNotification sends notification to sellers
func (s *SendGridService) SendSellerNotification(to, message string) error {
	subject := "Seller Notification - Ticket Marketplace"
	body := message + "\n\nBest regards,\nThe Ticket Marketplace Team"
	return s.SendEmail(to, subject, body)
}

// SendPayoutNotification sends payout notification
func (s *SendGridService) SendPayoutNotification(to string, amount float64, status string) error {
	subject := "Payout Update - Ticket Marketplace"
	body := fmt.Sprintf("Your payout of $%.2f has been %s.\n\nBest regards,\nThe Ticket Marketplace Team", amount, status)
	return s.SendEmail(to, subject, body)
}
