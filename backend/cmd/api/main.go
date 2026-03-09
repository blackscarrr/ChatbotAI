package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/sirupsen/logrus"

	"ticket-marketplace/internal/config"
	"ticket-marketplace/internal/database"
	"ticket-marketplace/internal/handlers"
	"ticket-marketplace/internal/middleware"
	"ticket-marketplace/internal/repositories"
	"ticket-marketplace/internal/services"
	"ticket-marketplace/pkg/email"
	"ticket-marketplace/pkg/payment"
	"ticket-marketplace/pkg/storage"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	// Initialize configuration
	cfg := config.Load()

	// Initialize logger
	logger := logrus.New()
	logger.SetFormatter(&logrus.JSONFormatter{})
	logger.SetOutput(os.Stdout)
	if cfg.Environment == "development" {
		logger.SetFormatter(&logrus.TextFormatter{
			FullTimestamp: true,
		})
	}

	// Set Gin mode
	if cfg.Environment == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	// Initialize databases
	ctx := context.Background()

	// MySQL connection
	mysqlDB, err := database.NewMySQLConnection(cfg.MySQLConfig)
	if err != nil {
		logger.Fatalf("Failed to connect to MySQL: %v", err)
	}
	defer mysqlDB.Close()

	// MongoDB connection (for audit logs and analytics)
	mongoClient, err := database.NewMongoConnection(ctx, cfg.MongoConfig)
	if err != nil {
		logger.Fatalf("Failed to connect to MongoDB: %v", err)
	}
	defer mongoClient.Disconnect(ctx)

	// Initialize external services
	emailService := email.NewSendGridService(cfg.SendGridAPIKey, cfg.FromEmail)
	storageService := storage.NewS3Service(storage.ConvertConfig(
		cfg.S3Config.Region,
		cfg.S3Config.Bucket,
		cfg.S3Config.AccessKeyID,
		cfg.S3Config.SecretAccessKey,
		cfg.S3Config.Endpoint,
	))
	paymentService := payment.NewStripeService(cfg.StripeSecretKey, cfg.StripeWebhookSecret)

	// Initialize repositories
	userRepo := repositories.NewUserRepository(mysqlDB)
	sellerRepo := repositories.NewSellerRepository(mysqlDB)
	tierRepo := repositories.NewTierRepository(mysqlDB)
	ticketRepo := repositories.NewTicketRepository(mysqlDB)
	orderRepo := repositories.NewOrderRepository(mysqlDB)
	payoutRepo := repositories.NewPayoutRepository(mysqlDB)
	adRepo := repositories.NewAdRepository(mysqlDB)
	auditRepo := repositories.NewAuditRepository(mongoClient, cfg.MongoConfig.Database)
	notificationRepo := repositories.NewNotificationRepository(mysqlDB)

	// Initialize services
	authService := services.NewAuthService(userRepo, emailService, cfg.JWTSecret, cfg.JWTRefreshSecret)
	userService := services.NewUserService(userRepo, sellerRepo, emailService)
	sellerService := services.NewSellerService(sellerRepo, userRepo, tierRepo, payoutRepo)
	tierService := services.NewTierService(tierRepo)
	ticketService := services.NewTicketService(ticketRepo, sellerRepo, storageService, auditRepo)
	orderService := services.NewOrderService(orderRepo, ticketRepo, sellerRepo, paymentService, emailService)
	payoutService := services.NewPayoutService(payoutRepo, sellerRepo, paymentService)
	adService := services.NewAdService(adRepo, userRepo, paymentService)
	adminService := services.NewAdminService(userRepo, sellerRepo, ticketRepo, orderRepo, payoutRepo, adRepo)
	searchService := services.NewSearchService(ticketRepo)
	notificationService := services.NewNotificationService(notificationRepo, emailService)
	analyticsService := services.NewAnalyticsService(orderRepo, userRepo, ticketRepo)

	// Initialize handlers
	authHandler := handlers.NewAuthHandler(authService)
	userHandler := handlers.NewUserHandler(userService)
	sellerHandler := handlers.NewSellerHandler(sellerService)
	tierHandler := handlers.NewTierHandler(tierService)
	ticketHandler := handlers.NewTicketHandler(ticketService)
	orderHandler := handlers.NewOrderHandler(orderService)
	payoutHandler := handlers.NewPayoutHandler(payoutService)
	adHandler := handlers.NewAdHandler(adService)
	adminHandler := handlers.NewAdminHandler(adminService)
	searchHandler := handlers.NewSearchHandler(searchService)
	notificationHandler := handlers.NewNotificationHandler(notificationService)
	analyticsHandler := handlers.NewAnalyticsHandler(analyticsService)
	webhookHandler := handlers.NewWebhookHandler(paymentService, orderService)

	// Setup router
	router := gin.New()
	router.Use(gin.Recovery())
	router.Use(middleware.Logger(logger))
	router.Use(middleware.RequestID())
	router.Use(middleware.ErrorHandler())

	// CORS configuration - allow all origins for development
	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization", "X-Requested-With"},
		ExposeHeaders:    []string{"Content-Length", "Content-Type", "Authorization"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status": "healthy",
			"time":   time.Now().UTC(),
		})
	})

	// API routes - ALL PUBLIC FOR DEV TESTING (Auth commented out)
	api := router.Group("/api/v1")
	{
		// Auth routes (Public)
		auth := api.Group("/auth")
		{
			auth.POST("/register", authHandler.Register)
			auth.POST("/login", authHandler.Login)
			auth.POST("/refresh", authHandler.RefreshToken)
			auth.POST("/verify-email", authHandler.VerifyEmail)
			auth.POST("/password-reset-request", authHandler.PasswordResetRequest)
			auth.POST("/password-reset", authHandler.PasswordReset)
		}

		// Public search
		api.GET("/tickets", searchHandler.SearchTickets)
		api.GET("/tickets/:id", ticketHandler.GetTicket)
		api.GET("/tiers", tierHandler.GetTiers)

		// All routes below are PUBLIC for dev testing (Auth middleware commented out)
		// TODO: Uncomment auth middleware below for production
		// protected := api.Group("")
		// protected.Use(middleware.AuthMiddleware(cfg.JWTSecret))
		protected := api.Group("")

		{
			// User routes
			protected.GET("/users/me", userHandler.GetCurrentUser)
			protected.PUT("/users/me", userHandler.UpdateCurrentUser)
			protected.POST("/users/me/avatar", userHandler.UploadAvatar)
			protected.GET("/users/me/notifications", notificationHandler.GetNotifications)
			protected.PUT("/users/me/notifications/:id/read", notificationHandler.MarkAsRead)
			protected.PUT("/users/me/notifications/read-all", notificationHandler.MarkAllAsRead)

			// Seller routes
			sellers := protected.Group("/sellers")
			{
				sellers.POST("", sellerHandler.CreateSellerProfile)
				sellers.GET("/me", sellerHandler.GetMySellerProfile)
				sellers.PUT("/me", sellerHandler.UpdateSellerProfile)
				sellers.GET("/me/dashboard", sellerHandler.GetDashboard)
				sellers.GET("/me/sales", sellerHandler.GetSales)
				sellers.POST("/me/payout-request", sellerHandler.RequestPayout)
				sellers.GET("/me/payouts", sellerHandler.GetPayouts)
				sellers.POST("/me/subscribe", sellerHandler.Subscribe)
			}

			// Ticket routes (seller)
			tickets := protected.Group("/tickets")
			{
				tickets.POST("", ticketHandler.CreateTicket)
				tickets.PUT("/:id", ticketHandler.UpdateTicket)
				tickets.DELETE("/:id", ticketHandler.DeleteTicket)
				tickets.POST("/:id/images", ticketHandler.UploadImages)
				tickets.DELETE("/:id/images/:imageId", ticketHandler.DeleteImage)
				tickets.POST("/:id/submit", ticketHandler.SubmitForApproval)
			}

			// Cart routes
			protected.GET("/cart", orderHandler.GetCart)
			protected.POST("/cart", orderHandler.AddToCart)
			protected.PUT("/cart/:itemId", orderHandler.UpdateCartItem)
			protected.DELETE("/cart/:itemId", orderHandler.RemoveFromCart)
			protected.POST("/cart/clear", orderHandler.ClearCart)

			// Order routes
			protected.POST("/checkout", orderHandler.Checkout)
			protected.GET("/orders", orderHandler.GetOrders)
			protected.GET("/orders/:id", orderHandler.GetOrder)
			protected.GET("/orders/:id/tickets", orderHandler.GetOrderTickets)
			protected.POST("/orders/:id/refund", orderHandler.RequestRefund)

			// Ads routes (AdsAgent)
			ads := protected.Group("/ads")
			{
				ads.POST("", adHandler.CreateCampaign)
				ads.GET("", adHandler.GetMyCampaigns)
				ads.GET("/:id", adHandler.GetCampaign)
				ads.PUT("/:id", adHandler.UpdateCampaign)
				ads.DELETE("/:id", adHandler.CancelCampaign)
				ads.GET("/:id/analytics", adHandler.GetCampaignAnalytics)
			}
		}

		// Admin routes - PUBLIC for dev testing (Auth commented out)
		// TODO: Uncomment auth middleware below for production
		admin := api.Group("/admin")
		// admin.Use(middleware.AuthMiddleware(cfg.JWTSecret))
		// admin.Use(middleware.RoleMiddleware("admin"))
		{
			admin.GET("/dashboard", adminHandler.GetDashboard)
			admin.GET("/analytics", analyticsHandler.GetAdminAnalytics)

			// User management
			admin.GET("/users", adminHandler.GetUsers)
			admin.GET("/users/:id", adminHandler.GetUser)
			admin.PUT("/users/:id", adminHandler.UpdateUser)
			admin.PUT("/users/:id/role", adminHandler.ChangeUserRole)
			admin.PUT("/users/:id/suspend", adminHandler.SuspendUser)
			admin.PUT("/users/:id/activate", adminHandler.ActivateUser)

			// Seller management
			admin.GET("/sellers/pending", adminHandler.GetPendingSellers)
			admin.PUT("/sellers/:id/approve", adminHandler.ApproveSeller)
			admin.PUT("/sellers/:id/reject", adminHandler.RejectSeller)
			admin.PUT("/sellers/:id/tier", adminHandler.ChangeSellerTier)

			// Ticket moderation
			admin.GET("/tickets/pending", adminHandler.GetPendingTickets)
			admin.PUT("/tickets/:id/approve", adminHandler.ApproveTicket)
			admin.PUT("/tickets/:id/reject", adminHandler.RejectTicket)

			// Tier management
			admin.POST("/tiers", tierHandler.CreateTier)
			admin.PUT("/tiers/:id", tierHandler.UpdateTier)
			admin.DELETE("/tiers/:id", tierHandler.DeleteTier)

			// Settings
			admin.GET("/settings", adminHandler.GetSettings)
			admin.PUT("/settings", adminHandler.UpdateSettings)

			// Ads management
			admin.GET("/ads", adminHandler.GetAllAds)
			admin.PUT("/ads/:id/approve", adminHandler.ApproveAd)
			admin.PUT("/ads/:id/reject", adminHandler.RejectAd)

			// Reports
			admin.GET("/reports/sales", adminHandler.GetSalesReport)
			admin.GET("/reports/sellers", adminHandler.GetSellersReport)
			admin.GET("/reports/payouts", adminHandler.GetPayoutsReport)

			// Payouts
			admin.GET("/payouts/pending", payoutHandler.GetPendingPayouts)
			admin.POST("/payouts/:id/process", payoutHandler.ProcessPayout)
		}

		// Webhook routes (public but secured by signature)
		api.POST("/webhooks/stripe", webhookHandler.HandleStripeWebhook)
	}

	// Start server
	srv := &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      router,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	// Graceful shutdown
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			logger.Fatalf("Failed to start server: %v", err)
		}
	}()

	logger.Infof("Server started on port %s", cfg.Port)

	// Wait for interrupt signal
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	logger.Info("Shutting down server...")

	// Graceful shutdown with timeout
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := srv.Shutdown(shutdownCtx); err != nil {
		logger.Fatalf("Server forced to shutdown: %v", err)
	}

	logger.Info("Server exited gracefully")
}
