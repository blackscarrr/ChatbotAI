package config

import (
	"os"
	"strings"
)

type Config struct {
	Environment        string
	Port               string
	JWTSecret          string
	JWTRefreshSecret   string
	MySQLConfig        MySQLConfig
	MongoConfig        MongoConfig
	S3Config           S3Config
	StripeSecretKey    string
	StripeWebhookSecret string
	SendGridAPIKey     string
	FromEmail          string
	AllowedOrigins     []string
}

type MySQLConfig struct {
	Host     string
	Port     string
	User     string
	Password string
	Database string
	SSLMode  string
}

type MongoConfig struct {
	URI      string
	Database string
}

type S3Config struct {
	Region          string
	Bucket          string
	AccessKeyID     string
	SecretAccessKey string
	Endpoint        string
}

func Load() *Config {
	return &Config{
		Environment:         getEnv("ENVIRONMENT", "development"),
		Port:                getEnv("PORT", "8080"),
		JWTSecret:           getEnv("JWT_SECRET", "your-secret-key-change-in-production"),
		JWTRefreshSecret:    getEnv("JWT_REFRESH_SECRET", "your-refresh-secret-change-in-production"),
		MySQLConfig:         loadMySQLConfig(),
		MongoConfig:         loadMongoConfig(),
		S3Config:            loadS3Config(),
		StripeSecretKey:     getEnv("STRIPE_SECRET_KEY", ""),
		StripeWebhookSecret: getEnv("STRIPE_WEBHOOK_SECRET", ""),
		SendGridAPIKey:      getEnv("SENDGRID_API_KEY", ""),
		FromEmail:           getEnv("FROM_EMAIL", "noreply@ticketmarketplace.com"),
		AllowedOrigins:      getStringSlice("ALLOWED_ORIGINS", []string{"http://localhost:4200", "http://localhost:3000"}),
	}
}

func loadMySQLConfig() MySQLConfig {
	return MySQLConfig{
		Host:     getEnv("MYSQL_HOST", "localhost"),
		Port:     getEnv("MYSQL_PORT", "3306"),
		User:     getEnv("MYSQL_USER", "root"),
		Password: getEnv("MYSQL_PASSWORD", ""),
		Database: getEnv("MYSQL_DATABASE", "ticket_marketplace"),
		SSLMode:  getEnv("MYSQL_SSL_MODE", "disable"),
	}
}

func loadMongoConfig() MongoConfig {
	return MongoConfig{
		URI:      getEnv("MONGO_URI", "mongodb://localhost:27017"),
		Database: getEnv("MONGO_DATABASE", "ticket_marketplace_test"),
	}
}

func loadS3Config() S3Config {
	return S3Config{
		Region:          getEnv("S3_REGION", "us-east-1"),
		Bucket:          getEnv("S3_BUCKET", "ticket-marketplace"),
		AccessKeyID:     getEnv("AWS_ACCESS_KEY_ID", ""),
		SecretAccessKey: getEnv("AWS_SECRET_ACCESS_KEY", ""),
		Endpoint:        getEnv("S3_ENDPOINT", ""),
	}
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

func getStringSlice(key string, defaultValue []string) []string {
	if value := os.Getenv(key); value != "" {
		return strings.Split(value, ",")
	}
	return defaultValue
}