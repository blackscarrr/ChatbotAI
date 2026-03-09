# Ticket Marketplace

A modern, full-stack ticket marketplace web application built with Go and Angular. This platform enables sellers to list tickets for events, concerts, flights, and holidays, while buyers can search, purchase, and manage their tickets. The platform also includes an advertising system for brands to run campaigns.

## Features

### User Roles
- **Admin**: Full platform management, user moderation, reports, settings
- **Ticket Seller**: List tickets, manage inventory, track sales, request payouts
- **Ticket Buyer**: Browse tickets, purchase, manage orders
- **Ads Agent**: Create and manage advertising campaigns

### Core Features
- **Role-based Authentication**: JWT-based auth with email verification
- **Seller Onboarding**: Profile creation with subscription tiers (Free, Basic, Premium, Enterprise)
- **Ticket Management**: Create, edit, delete tickets with images and availability windows
- **Search & Discovery**: Full-text search with filters (category, price, date, location)
- **Shopping Cart**: Add multiple tickets, checkout flow
- **Payment Processing**: Stripe integration for payments and payouts
- **Admin Panel**: Dashboard, user management, ticket moderation, reports
- **Advertising System**: Campaign creation with tiered pricing (Basic: 2 days, Premium: 7 days, Enterprise: 30 days)
- **Notifications**: Email and in-app notifications
- **Audit Logging**: Track all critical actions

## Tech Stack

### Backend
- **Language**: Go 1.21+
- **Framework**: Gin
- **Databases**: 
  - MySQL 8.0 (production data)
  - MongoDB 7.0 (audit logs, analytics)
  - Redis (caching, sessions)
- **Authentication**: JWT with refresh tokens
- **Payments**: Stripe
- **Email**: SendGrid
- **File Storage**: AWS S3-compatible

### Frontend
- **Framework**: Angular 17
- **UI Library**: Angular Material
- **State Management**: NgRx (optional)
- **Charts**: Chart.js
- **Styling**: SCSS with CSS custom properties

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose (local), Kubernetes (production)
- **CI/CD**: GitHub Actions / GitLab CI

## Project Structure

```
ticket-marketplace/
├── backend/                 # Go backend
│   ├── cmd/api/            # Application entry point
│   ├── internal/           # Internal packages
│   │   ├── config/         # Configuration
│   │   ├── database/       # Database connections
│   │   ├── handlers/       # HTTP handlers
│   │   ├── middleware/     # Middleware (auth, logging, errors)
│   │   ├── models/         # Data models
│   │   ├── repositories/   # Data access layer
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── migrations/         # Database migrations
│   ├── pkg/                # External service integrations
│   │   ├── email/          # Email service
│   │   ├── payment/        # Payment service (Stripe)
│   │   └── storage/        # File storage (S3)
│   ├── Dockerfile
│   ├── go.mod
│   └── go.sum
├── frontend/               # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/ # Shared components
│   │   │   ├── guards/     # Route guards
│   │   │   ├── interceptors/ # HTTP interceptors
│   │   │   ├── models/     # TypeScript models
│   │   │   ├── pages/      # Page components
│   │   │   ├── services/   # API services
│   │   │   └── app.*       # App root files
│   │   ├── assets/         # Static assets
│   │   ├── environments/   # Environment configs
│   │   └── styles/         # Global styles
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml      # Local development stack
├── .env.example            # Environment variables template
└── README.md               # This file
```

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Go 1.21+ (for local backend development)
- Node.js 20+ (for local frontend development)
- Make (optional, for convenience commands)

### Quick Start with Docker

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ticket-marketplace.git
cd ticket-marketplace
```

2. Copy and configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the application:
- Frontend: http://localhost
- Backend API: http://localhost:8080
- API Health: http://localhost:8080/health

5. Default admin credentials:
- Email: admin@ticketmarketplace.com
- Password: admin123

### Local Development

#### Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
go mod download
```

3. Set up environment variables:
```bash
export MYSQL_HOST=localhost
export MYSQL_PORT=3306
export MYSQL_USER=ticketuser
export MYSQL_PASSWORD=ticketpass
export MYSQL_DATABASE=ticket_marketplace
export JWT_SECRET=your-secret-key
# ... other variables
```

4. Run the application:
```bash
go run cmd/api/main.go
```

#### Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm start
```

4. Access the application at http://localhost:4200

## API Documentation

### Authentication Endpoints
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/verify-email` - Verify email
- `POST /api/v1/auth/password-reset-request` - Request password reset
- `POST /api/v1/auth/password-reset` - Reset password

### User Endpoints
- `GET /api/v1/users/me` - Get current user
- `PUT /api/v1/users/me` - Update current user
- `POST /api/v1/users/me/avatar` - Upload avatar

### Ticket Endpoints
- `GET /api/v1/tickets` - Search tickets
- `GET /api/v1/tickets/:id` - Get ticket details
- `POST /api/v1/tickets` - Create ticket (seller)
- `PUT /api/v1/tickets/:id` - Update ticket (seller)
- `DELETE /api/v1/tickets/:id` - Delete ticket (seller)

### Order Endpoints
- `GET /api/v1/cart` - Get cart
- `POST /api/v1/cart` - Add to cart
- `POST /api/v1/checkout` - Checkout
- `GET /api/v1/orders` - Get orders
- `GET /api/v1/orders/:id` - Get order details

### Admin Endpoints
- `GET /api/v1/admin/dashboard` - Admin dashboard
- `GET /api/v1/admin/users` - List users
- `PUT /api/v1/admin/users/:id` - Update user
- `GET /api/v1/admin/sellers/pending` - Pending sellers
- `PUT /api/v1/admin/sellers/:id/approve` - Approve seller
- `PUT /api/v1/admin/tickets/:id/approve` - Approve ticket

## Database Schema

### MySQL Tables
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

### MongoDB Collections
- `audit_logs` - Audit trail
- `analytics` - Analytics data

## Design System

The application follows a "Refined Corporate Light" design philosophy:

### Colors
- **Primary**: Deep Forest Green (#1a4e3a)
- **Accent**: Warm Gold (#c8a84b)
- **Background**: Warm Linen (#f5f4f0)
- **Text**: Warm ink tones (#1a1814 to #9b9892)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Outfit (sans-serif)

### Components
- Cards with subtle shadows
- Refined status pills
- Elegant sidebar navigation
- Smooth hover transitions

## Deployment

### Production Checklist
- [ ] Change all default passwords and secrets
- [ ] Configure production Stripe keys
- [ ] Set up production email service
- [ ] Configure S3 bucket with proper CORS
- [ ] Set up SSL/TLS certificates
- [ ] Configure CDN for static assets
- [ ] Set up monitoring (Prometheus/Grafana)
- [ ] Configure log aggregation
- [ ] Set up automated backups
- [ ] Run security audit

### Kubernetes Deployment
See `k8s/` directory for Kubernetes manifests (coming soon).

## Testing

### Backend Tests
```bash
cd backend
go test ./...
```

### Frontend Tests
```bash
cd frontend
npm test
```

### E2E Tests
```bash
cd frontend
npm run e2e
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@ticketmarketplace.com or join our Slack channel.

## Roadmap

- [ ] Mobile app (React Native/Flutter)
- [ ] Advanced analytics dashboard
- [ ] AI-powered recommendations
- [ ] Multi-currency support
- [ ] Internationalization (i18n)
- [ ] API rate limiting
- [ ] Webhook integrations
- [ ] Bulk ticket import
- [ ] QR code scanning for event entry
- [ ] Social sharing features