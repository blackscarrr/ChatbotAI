# Ticket Marketplace - Project Summary

## Overview

This is a comprehensive, production-ready ticket marketplace web application designed for selling tickets to events, concerts, flights, holidays, and more. The platform supports multiple user roles, subscription tiers, payment processing, and an advertising system.

## Project Structure

```
ticket-marketplace/
├── Design.md               # Complete design system documentation
├── API.md                  # API documentation
├── README.md               # Main project documentation
├── docker-compose.yml      # Docker orchestration
├── .env.example            # Environment variables template
├── Makefile                # Convenience commands
│
├── backend/                # Go Backend
│   ├── cmd/api/main.go     # Application entry point
│   ├── internal/
│   │   ├── config/         # Configuration management
│   │   ├── database/       # MySQL & MongoDB connections
│   │   ├── handlers/       # HTTP request handlers
│   │   ├── middleware/     # Auth, logging, error handling
│   │   ├── models/         # Data models (user, ticket, order, etc.)
│   │   ├── repositories/   # Data access layer
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utility functions
│   ├── pkg/
│   │   ├── email/          # SendGrid email service
│   │   ├── payment/        # Stripe payment integration
│   │   └── storage/        # S3 file storage
│   ├── migrations/         # SQL schema migrations
│   ├── Dockerfile
│   ├── go.mod
│   └── .env.example
│
└── frontend/               # Angular Frontend
    ├── src/
    │   ├── app/
    │   │   ├── components/ # Shared components (sidebar, header, layout)
    │   │   ├── guards/     # Route guards (auth, role)
    │   │   ├── interceptors/ # HTTP interceptors
    │   │   ├── models/     # TypeScript interfaces
    │   │   ├── pages/      # Page components
    │   │   │   ├── auth/   # Login, register, verification
    │   │   │   ├── marketplace/ # Browse tickets, cart, checkout
    │   │   │   ├── seller/ # Ticket management, sales, payouts
    │   │   │   ├── admin/  # Dashboard, user management, reports
    │   │   │   ├── ads-agent/ # Ad campaigns, analytics
    │   │   │   └── shared/ # Profile, notifications, settings
    │   │   ├── services/   # API services
    │   │   └── app.*       # App root files
    │   ├── assets/         # Static assets
    │   ├── environments/   # Environment configs
    │   └── styles/         # Global SCSS styles
    ├── Dockerfile
    ├── nginx.conf
    ├── package.json
    └── angular.json
```

## Key Features Implemented

### 1. Authentication & Authorization
- JWT-based authentication with access and refresh tokens
- Email verification
- Password reset
- Role-based access control (RBAC)
- Middleware for auth and error handling

### 2. User Management
- Four user roles: Admin, Seller, Buyer, Ads Agent
- User profiles with avatar upload
- Account settings and security

### 3. Seller System
- Seller onboarding with business profile
- Subscription tiers (Free, Basic, Premium, Enterprise)
- Payout method configuration
- Sales dashboard with analytics
- Balance tracking and payout requests

### 4. Ticket Management
- Full CRUD operations for tickets
- Image upload with S3 storage
- Ticket lifecycle (Draft → Pending → Active → Sold Out/Expired)
- Category system (Events, Concerts, Flights, Holidays, Sports, Theater)
- Inventory tracking

### 5. Marketplace
- Full-text search with filters
- Category browsing
- Price range filtering
- Location-based search
- Sorting options (relevance, newest, price, popularity)
- Responsive ticket cards with poster-style design

### 6. Shopping & Payments
- Shopping cart functionality
- Stripe payment integration
- Order management
- Ticket delivery with QR codes
- Refund handling

### 7. Admin Panel
- Dashboard with key metrics
- User management (view, suspend, change roles)
- Seller approval/rejection
- Ticket moderation
- System settings
- Sales reports

### 8. Advertising System
- Ad campaign creation
- Tiered pricing (Basic: 2 days, Premium: 7 days, Enterprise: 30 days)
- Multiple placement options (homepage, search, listing, sidebar)
- Campaign analytics (impressions, clicks, CTR)
- Admin approval workflow

### 9. Notifications
- In-app notifications
- Email notifications via SendGrid
- Notification types: order, payout, approval, system, ad_campaign

### 10. Audit Logging
- MongoDB-based audit trail
- Track all critical actions
- Change set tracking

## Design System

The application follows a "Refined Corporate Light" design philosophy:

### Colors
- **Primary**: Deep Forest Green (#1a4e3a)
- **Accent**: Warm Gold (#c8a84b)
- **Background**: Warm Linen (#f5f4f0)
- **Text**: Warm ink tones

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Outfit (sans-serif)

### Components
- Cards with subtle shadows and hover effects
- Status pills with colored dots
- Fixed sidebar navigation with gold accent
- Responsive grid layouts

## Database Schema

### MySQL (Production Data)
- `users` - User accounts
- `sellers` - Seller profiles
- `tiers` - Subscription tiers
- `subscriptions` - User subscriptions
- `tickets` - Ticket listings
- `orders` - Purchase orders
- `order_items` - Order line items
- `ticket_deliveries` - Individual ticket codes
- `payouts` - Seller payouts
- `ad_campaigns` - Advertising campaigns
- `notifications` - User notifications
- `email_templates` - Email templates
- `system_settings` - Platform settings

### MongoDB (Audit & Analytics)
- `audit_logs` - Audit trail
- `analytics` - Analytics data

## API Endpoints

### Public
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/verify-email`
- `POST /api/v1/auth/password-reset-request`
- `POST /api/v1/auth/password-reset`
- `GET /api/v1/tickets` - Search tickets
- `GET /api/v1/tickets/:id` - Get ticket details
- `GET /api/v1/tiers` - List subscription tiers

### Protected (Authentication Required)
- User management
- Cart operations
- Order management
- Seller operations
- Ad campaign management

### Admin Only
- Dashboard
- User management
- Seller approval
- Ticket moderation
- System settings
- Reports

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Go 1.21+ (optional, for local development)
- Node.js 20+ (optional, for local development)

### Quick Start

1. Clone the repository
2. Copy `.env.example` to `.env` and configure
3. Run `docker-compose up -d`
4. Access:
   - Frontend: http://localhost
   - Backend: http://localhost:8080
   - Health: http://localhost:8080/health

### Default Admin
- Email: admin@ticketmarketplace.com
- Password: admin123

## Development Commands

```bash
# Start all services
make up

# View logs
make logs

# Run backend locally
cd backend && go run cmd/api/main.go

# Run frontend locally
cd frontend && npm start

# Run tests
make test
```

## Environment Variables

### Required
- `JWT_SECRET` - JWT signing secret
- `JWT_REFRESH_SECRET` - Refresh token secret
- `MYSQL_*` - MySQL connection settings
- `MONGO_*` - MongoDB connection settings
- `STRIPE_SECRET_KEY` - Stripe API key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `SENDGRID_API_KEY` - SendGrid API key

### Optional
- `AWS_*` - S3 storage credentials
- `S3_*` - S3 bucket configuration
- `REDIS_URL` - Redis connection

## Security Considerations

- All passwords hashed with bcrypt
- JWT tokens with expiration
- HTTPS required in production
- CORS configuration
- Input validation and sanitization
- SQL injection prevention via parameterized queries
- XSS protection
- Rate limiting

## Future Enhancements

- Mobile app (React Native/Flutter)
- Advanced analytics with machine learning
- Multi-currency support
- Internationalization (i18n)
- Social sharing
- QR code scanning for event entry
- Bulk ticket import
- API webhooks
- Third-party integrations

## License

MIT License - See LICENSE file for details.

## Support

For support, contact: support@ticketmarketplace.com