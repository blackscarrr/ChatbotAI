# Ticket Marketplace API Documentation

## Base URL
```
Development: http://localhost:8080/api/v1
Production: https://api.ticketmarketplace.com/api/v1
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Response Format

All responses follow a standard envelope format:
```json
{
  "data": { ... },
  "request_id": "uuid-string"
}
```

Error responses:
```json
{
  "error": "Error message",
  "details": "Additional details",
  "request_id": "uuid-string"
}
```

## Endpoints

### Authentication

#### Register
```http
POST /auth/register
```

Request body:
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+1234567890",
  "accept_terms": true,
  "role": "buyer"
}
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "expires_at": "2024-01-01T00:00:00Z",
  "user": { ... }
}
```

#### Login
```http
POST /auth/login
```

Request body:
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

#### Refresh Token
```http
POST /auth/refresh
```

Request body:
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Users

#### Get Current User
```http
GET /users/me
```

#### Update Current User
```http
PUT /users/me
```

Request body:
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "phone": "+1234567890"
}
```

### Sellers

#### Create Seller Profile
```http
POST /sellers
```

Request body:
```json
{
  "business_name": "My Ticket Business",
  "description": "We sell amazing tickets",
  "website": "https://example.com",
  "payout_method": {
    "type": "bank_transfer",
    "bank_name": "Chase",
    "account_number": "****1234",
    "account_name": "John Doe"
  }
}
```

#### Get My Seller Profile
```http
GET /sellers/me
```

#### Get Seller Dashboard
```http
GET /sellers/me/dashboard
```

Response:
```json
{
  "seller": { ... },
  "active_tickets": 5,
  "total_tickets": 12,
  "pending_orders": 3,
  "monthly_sales": [
    {
      "month": "2024-01",
      "sales": 45,
      "revenue": 4500.00
    }
  ],
  "recent_orders": [ ... ],
  "pending_payout": 1250.00
}
```

### Tickets

#### Search Tickets
```http
GET /tickets?q=concert&category=concerts&min_price=10&max_price=100&sort_by=price_asc&page=1&page_size=20
```

Query parameters:
- `q` - Search query
- `category` - Ticket category
- `min_price` - Minimum price
- `max_price` - Maximum price
- `location` - Location filter
- `start_date` - Start date filter (ISO 8601)
- `end_date` - End date filter (ISO 8601)
- `sort_by` - Sort order (relevance, newest, price_asc, price_desc, popularity)
- `page` - Page number
- `page_size` - Items per page

Response:
```json
{
  "tickets": [ ... ],
  "total_count": 100,
  "page": 1,
  "page_size": 20,
  "total_pages": 5
}
```

#### Get Ticket Details
```http
GET /tickets/:id
```

#### Create Ticket
```http
POST /tickets
```

Request body:
```json
{
  "title": "Summer Music Festival 2024",
  "description": "An amazing music festival...",
  "short_description": "Summer's hottest music festival",
  "category": "concerts",
  "price": 99.99,
  "currency": "USD",
  "quantity_total": 100,
  "start_datetime": "2024-07-15T18:00:00Z",
  "end_datetime": "2024-07-15T23:00:00Z",
  "location": "Central Park, New York",
  "tags": ["music", "festival", "outdoor"]
}
```

#### Update Ticket
```http
PUT /tickets/:id
```

#### Delete Ticket
```http
DELETE /tickets/:id
```

#### Upload Ticket Images
```http
POST /tickets/:id/images
```

Content-Type: `multipart/form-data`

Form fields:
- `images` - Image files (multiple)

#### Submit for Approval
```http
POST /tickets/:id/submit
```

### Cart

#### Get Cart
```http
GET /cart
```

#### Add to Cart
```http
POST /cart
```

Request body:
```json
{
  "ticket_id": "ticket-uuid",
  "quantity": 2
}
```

#### Update Cart Item
```http
PUT /cart/:itemId
```

Request body:
```json
{
  "quantity": 3
}
```

#### Remove from Cart
```http
DELETE /cart/:itemId
```

#### Clear Cart
```http
POST /cart/clear
```

### Orders

#### Checkout
```http
POST /checkout
```

Request body:
```json
{
  "payment_method_id": "pm_stripe_payment_method_id",
  "currency": "USD"
}
```

Response:
```json
{
  "order_id": "order-uuid",
  "client_secret": "pi_stripe_client_secret",
  "amount": 199.98,
  "currency": "USD"
}
```

#### Get Orders
```http
GET /orders?status=paid&page=1&page_size=20
```

#### Get Order Details
```http
GET /orders/:id
```

#### Get Order Tickets
```http
GET /orders/:id/tickets
```

### Payouts

#### Request Payout
```http
POST /sellers/me/payout-request
```

Request body:
```json
{
  "amount": 1000.00,
  "currency": "USD"
}
```

#### Get Payouts
```http
GET /sellers/me/payouts
```

### Ads

#### Create Campaign
```http
POST /ads
```

Request body:
```json
{
  "name": "Summer Sale Campaign",
  "description": "Promoting our summer products",
  "creative_url": "https://example.com/ad-image.jpg",
  "target_url": "https://example.com/sale",
  "placement": "homepage",
  "tier": "premium",
  "start_date": "2024-06-01T00:00:00Z",
  "end_date": "2024-06-08T00:00:00Z"
}
```

#### Get My Campaigns
```http
GET /ads
```

#### Get Campaign Details
```http
GET /ads/:id
```

#### Get Campaign Analytics
```http
GET /ads/:id/analytics
```

Response:
```json
{
  "campaign_id": "ad-uuid",
  "impressions": 10000,
  "clicks": 500,
  "ctr": 5.0,
  "spend": 250.00,
  "average_cpc": 0.50,
  "daily_stats": [
    {
      "date": "2024-06-01",
      "impressions": 1500,
      "clicks": 75,
      "spend": 37.50
    }
  ]
}
```

### Admin

#### Get Admin Dashboard
```http
GET /admin/dashboard
```

#### Get Users
```http
GET /admin/users?role=seller&status=active&page=1&page_size=20
```

#### Update User
```http
PUT /admin/users/:id
```

#### Change User Role
```http
PUT /admin/users/:id/role
```

Request body:
```json
{
  "role": "seller"
}
```

#### Suspend User
```http
PUT /admin/users/:id/suspend
```

#### Approve Seller
```http
PUT /admin/sellers/:id/approve
```

Request body:
```json
{
  "tier_id": "tier-basic"
}
```

#### Reject Seller
```http
PUT /admin/sellers/:id/reject
```

Request body:
```json
{
  "reason": "Incomplete business information"
}
```

#### Approve Ticket
```http
PUT /admin/tickets/:id/approve
```

#### Reject Ticket
```http
PUT /admin/tickets/:id/reject
```

Request body:
```json
{
  "reason": "Inappropriate content"
}
```

#### Get Sales Report
```http
GET /admin/reports/sales?start_date=2024-01-01&end_date=2024-01-31
```

#### Get System Settings
```http
GET /admin/settings
```

#### Update System Settings
```http
PUT /admin/settings
```

Request body:
```json
{
  "platform_commission": 10,
  "payout_delay_days": 7,
  "require_approval": true
}
```

### Notifications

#### Get Notifications
```http
GET /users/me/notifications?page=1&page_size=20
```

#### Mark as Read
```http
PUT /users/me/notifications/:id/read
```

#### Mark All as Read
```http
PUT /users/me/notifications/read-all
```

## Webhooks

### Stripe Webhook
```http
POST /webhooks/stripe
```

Stripe webhook endpoint for handling payment events.

## Error Codes

| HTTP Status | Code | Description |
|-------------|------|-------------|
| 400 | BAD_REQUEST | Invalid request parameters |
| 401 | UNAUTHORIZED | Missing or invalid authentication |
| 403 | FORBIDDEN | Insufficient permissions |
| 404 | NOT_FOUND | Resource not found |
| 422 | VALIDATION_ERROR | Validation failed |
| 429 | RATE_LIMITED | Too many requests |
| 500 | INTERNAL_ERROR | Server error |

## Rate Limits

- Authentication endpoints: 5 requests per minute
- API endpoints: 100 requests per minute
- Webhook endpoints: 1000 requests per minute

## Pagination

All list endpoints support pagination with the following parameters:
- `page` - Page number (1-based)
- `page_size` - Number of items per page (default: 20, max: 100)

Response includes:
- `total_count` - Total number of items
- `total_pages` - Total number of pages
- `page` - Current page
- `page_size` - Items per page