package main

import (
	"encoding/json"
	"fmt"
	"log"
	"time"

	"github.com/joho/godotenv"
	"github.com/sirupsen/logrus"
	"golang.org/x/crypto/bcrypt"

	"ticket-marketplace/internal/config"
	"ticket-marketplace/internal/database"
	"ticket-marketplace/internal/models"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	// Initialize logger
	logger := logrus.New()

	// Load config
	cfg := config.Load()

	// Connect to MySQL
	mysqlDB, err := database.NewMySQLConnection(cfg.MySQLConfig)
	if err != nil {
		logger.Fatalf("Failed to connect to MySQL: %v", err)
	}
	defer mysqlDB.Close()

	// ============================================
	// Create admin user
	// ============================================
	adminEmail := "admin@example.com"
	adminPassword := "admin123"

	// Check if admin exists
	var adminCount int
	err = mysqlDB.Get(&adminCount, "SELECT COUNT(*) FROM users WHERE email = ?", adminEmail)
	if err != nil {
		logger.Fatalf("Failed to check existing user: %v", err)
	}

	if adminCount > 0 {
		logger.Infof("Admin user already exists: %s", adminEmail)
	} else {
		now := time.Now()
		hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(adminPassword), bcrypt.DefaultCost)

		_, err = mysqlDB.Exec(`
			INSERT INTO users (id, email, password_hash, role, first_name, last_name, status, email_verified_at, created_at, updated_at)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		`, "admin-"+now.Format("20060102150405"), adminEmail, hashedPassword, "admin", "Admin", "User", "active", now, now, now)

		if err != nil {
			logger.Fatalf("Failed to create admin user: %v", err)
		}
		logger.Infof("Admin user created: %s", adminEmail)
	}

	// ============================================
	// Create sample seller
	// ============================================
	sellerID := "seed-seller-001"
	sellerEmail := "seller@example.com"
	sellerPassword := "seller123"

	var sellerCount int
	err = mysqlDB.Get(&sellerCount, "SELECT COUNT(*) FROM users WHERE id = ?", sellerID)
	if err != nil {
		logger.Fatalf("Failed to check seller: %v", err)
	}

	if sellerCount == 0 {
		now := time.Now()
		hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(sellerPassword), bcrypt.DefaultCost)

		_, err = mysqlDB.Exec(`
			INSERT INTO users (id, email, password_hash, role, first_name, last_name, status, email_verified_at, created_at, updated_at)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		`, sellerID, sellerEmail, hashedPassword, "seller", "John", "Seller", "active", now, now, now)

		if err != nil {
			logger.Fatalf("Failed to create seller user: %v", err)
		}

		_, err = mysqlDB.Exec(`
			INSERT INTO sellers (id, user_id, name, description, status, approved_at, created_at, updated_at)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?)
		`, sellerID+"_profile", sellerID, "John's Tickets", "Premium ticket seller", "approved", now, now, now)

		if err != nil {
			logger.Fatalf("Failed to create seller profile: %v", err)
		}

		logger.Infof("Seller created: %s", sellerEmail)
	}

	// ============================================
	// Seed tickets for each category
	// ============================================
	var ticketCount int
	err = mysqlDB.Get(&ticketCount, "SELECT COUNT(*) FROM tickets")
	if err != nil {
		logger.Fatalf("Failed to count tickets: %v", err)
	}

	if ticketCount > 0 {
		logger.Infof("Tickets already exist (%d found). Skipping ticket seed.", ticketCount)
	} else {
		now := time.Now()
		tickets := []struct {
			title       string
			description string
			category    models.TicketCategory
			price       float64
			quantity    int
			location    string
			daysFromNow int
		}{
			// Events
			{"Tech Conference 2024", "Annual technology conference featuring industry leaders, workshops, and networking opportunities.", models.CategoryEvents, 299.99, 500, "San Francisco Convention Center", 30},
			{"Startup Summit", "Connect with founders, investors, and innovators at this premier startup event.", models.CategoryEvents, 149.99, 300, "New York Innovation Hub", 45},
			// Concerts
			{"Rock Legends Live", "Experience the greatest rock bands of all time in one epic night.", models.CategoryConcerts, 199.99, 1000, "Madison Square Garden, NYC", 60},
			{"Jazz Night Under the Stars", "An evening of smooth jazz performances in an outdoor amphitheater.", models.CategoryConcerts, 89.99, 400, "Hollywood Bowl", 21},
			// Flights
			{"NYC to London Direct", "Round trip non-stop flight to London Heathrow. Premium economy class.", models.CategoryFlights, 899.99, 50, "JFK Airport", 14},
			{"LA to Tokyo Premium", "Direct flight to Tokyo Narita. Business class with lounge access.", models.CategoryFlights, 1299.99, 30, "LAX Airport", 30},
			// Holidays
			{"Caribbean Paradise Package", "7-day all-inclusive resort vacation in the Bahamas. Includes flights and accommodation.", models.CategoryHolidays, 1499.99, 25, "Bahamas Resort", 90},
			{"European Christmas Tour", "10-day guided tour through Paris, Rome, and Vienna during the holiday season.", models.CategoryHolidays, 2499.99, 20, "Multiple European Cities", 120},
			// Sports
			{"Super Bowl LVIII", "Watch the biggest game in American football live! Premium seating included.", models.CategorySports, 2499.99, 100, "Las Vegas Stadium", 75},
			{"NBA Finals Game 7", "Experience the ultimate basketball showdown. Courtside experience package.", models.CategorySports, 899.99, 200, "Crypto.com Arena, LA", 45},
			// Theater
			{"Hamilton - Broadway Premium", "The award-winning musical that changed Broadway forever. Premium orchestra seating.", models.CategoryTheater, 499.99, 150, "Richard Rodgers Theatre, NYC", 14},
			{"The Lion King - Family Pack", "Bring the family to see the beloved Disney classic. Includes 4 tickets and dinner.", models.CategoryTheater, 399.99, 50, "Lyceum Theatre, London", 30},
			// Other
			{"Cooking Masterclass", "Learn from Michelin-starred chefs in this exclusive cooking experience.", models.CategoryOther, 199.99, 20, "Culinary Institute, Chicago", 7},
			{"Wine Tasting Experience", "Private wine tasting tour through Napa Valley's finest vineyards.", models.CategoryOther, 149.99, 30, "Napa Valley, California", 21},
		}

		for i, t := range tickets {
			ticketID := fmt.Sprintf("ticket-%03d", i+1)
			startDate := now.AddDate(0, 0, t.daysFromNow)
			endDate := startDate.AddDate(0, 0, 3)

			images, _ := json.Marshal([]models.TicketImage{
				{ID: "img-1", URL: "https://picsum.photos/seed/" + ticketID + "/800/600", IsPrimary: true},
			})

			tags, _ := json.Marshal([]string{t.category.String(), "featured", "popular"})

			shortDesc := t.description
			if len(shortDesc) > 100 {
				shortDesc = shortDesc[:100] + "..."
			}

			_, err = mysqlDB.Exec(`
				INSERT INTO tickets (
					id, seller_id, title, description, short_description, category, price, currency,
					quantity_total, quantity_available, quantity_sold, start_datetime, end_datetime,
					location, status, images, tags, view_count, created_at, updated_at
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			`,
				ticketID, sellerID, t.title, t.description, shortDesc, t.category, t.price, "USD",
				t.quantity, t.quantity, 0, startDate, endDate, t.location, models.TicketStatusActive,
				images, tags, 0, now, now,
			)

			if err != nil {
				logger.Fatalf("Failed to insert ticket %s: %v", t.title, err)
			}

			logger.Infof("Created ticket: %s (%s) - $%.2f", t.title, t.category, t.price)
		}

		logger.Infof("Seeded %d tickets", len(tickets))
	}

	// ============================================
	// Print summary
	// ============================================
	fmt.Println("\n========================================")
	fmt.Println("Database Seeding Complete!")
	fmt.Println("========================================")
	fmt.Println("\nAdmin Credentials:")
	fmt.Printf("  Email:    %s\n", adminEmail)
	fmt.Printf("  Password: admin123\n")
	fmt.Println("\nSeller Credentials:")
	fmt.Printf("  Email:    %s\n", sellerEmail)
	fmt.Printf("  Password: seller123\n")
	fmt.Println("\n========================================\n")
}
