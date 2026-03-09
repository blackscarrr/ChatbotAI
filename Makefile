.PHONY: help build up down logs test migrate seed clean

# Default target
help:
	@echo "Ticket Marketplace - Available Commands:"
	@echo "  make build      - Build all Docker images"
	@echo "  make up         - Start all services"
	@echo "  make down       - Stop all services"
	@echo "  make logs       - View logs from all services"
	@echo "  make test       - Run all tests"
	@echo "  make migrate    - Run database migrations"
	@echo "  make seed       - Seed database with sample data"
	@echo "  make clean      - Remove all containers and volumes"
	@echo "  make backend    - Run backend locally"
	@echo "  make frontend   - Run frontend locally"

# Docker commands
build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

logs-db:
	docker-compose logs -f mysql

# Development commands
backend:
	cd backend && go run cmd/api/main.go

frontend:
	cd frontend && npm start

backend-deps:
	cd backend && go mod download

frontend-deps:
	cd frontend && npm install

# Testing
test:
	cd backend && go test ./...
	test-frontend

test-backend:
	cd backend && go test -v ./...

test-frontend:
	cd frontend && npm test

# Database
migrate:
	cd backend && go run cmd/migrate/main.go

seed:
	cd backend && go run cmd/seed/main.go

db-shell:
	docker-compose exec mysql mysql -u ticketuser -p ticket_marketplace

# Cleanup
clean:
	docker-compose down -v
	docker system prune -f

# Production
prod-build:
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

prod-up:
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

prod-down:
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml down

# Utilities
fmt:
	cd backend && go fmt ./...

lint:
	cd backend && golangci-lint run
	cd frontend && ng lint

generate:
	cd backend && go generate ./...