package storage

import (
	"fmt"
	"time"
)

// S3Service implements file storage via S3
type S3Service struct {
	config *StorageConfig
}

// StorageConfig holds S3 configuration
type StorageConfig struct {
	Region          string
	Bucket          string
	AccessKeyID     string
	SecretAccessKey string
	Endpoint        string
}

// FileInfo holds uploaded file metadata
type FileInfo struct {
	Key          string
	URL          string
	Size         int64
	ContentType  string
	LastModified time.Time
}

// NewS3Service creates a new S3 storage service
func NewS3Service(config StorageConfig) *S3Service {
	return &S3Service{
		config: &config,
	}
}

// UploadFile uploads a file to S3
func (s *S3Service) UploadFile(key string, data []byte, contentType string) (*FileInfo, error) {
	// In production, this would upload to S3
	// For now, we'll simulate the upload

	fileInfo := &FileInfo{
		Key:          key,
		URL:          fmt.Sprintf("https://%s.s3.amazonaws.com/%s", s.config.Bucket, key),
		Size:         int64(len(data)),
		ContentType:  contentType,
		LastModified: time.Now(),
	}

	fmt.Printf("[Storage] Uploaded file: %s (%d bytes)\n", key, len(data))
	return fileInfo, nil
}

// DeleteFile deletes a file from S3
func (s *S3Service) DeleteFile(key string) error {
	// In production, this would delete from S3
	fmt.Printf("[Storage] Deleted file: %s\n", key)
	return nil
}

// GetFileURL returns a pre-signed URL for file access
func (s *S3Service) GetFileURL(key string, expiry time.Duration) (string, error) {
	// In production, generate pre-signed URL
	url := fmt.Sprintf("https://%s.s3.amazonaws.com/%s?expires=%d",
		s.config.Bucket, key, time.Now().Add(expiry).Unix())

	fmt.Printf("[Storage] Generated pre-signed URL for: %s\n", key)
	return url, nil
}

// GetFile retrieves a file from S3
func (s *S3Service) GetFile(key string) ([]byte, error) {
	// In production, download from S3
	data := []byte("file content placeholder")
	fmt.Printf("[Storage] Retrieved file: %s\n", key)
	return data, nil
}

// ListFiles lists files with a given prefix
func (s *S3Service) ListFiles(prefix string) ([]FileInfo, error) {
	// In production, list objects from S3
	files := []FileInfo{}
	fmt.Printf("[Storage] Listed files with prefix: %s\n", prefix)
	return files, nil
}

// CopyFile copies a file within S3
func (s *S3Service) CopyFile(sourceKey, destKey string) error {
	// In production, copy object within S3
	fmt.Printf("[Storage] Copied file: %s -> %s\n", sourceKey, destKey)
	return nil
}

// UploadImage uploads an image file
func (s *S3Service) UploadImage(key string, data []byte) (*FileInfo, error) {
	return s.UploadFile(key, data, "image/jpeg")
}

// UploadAvatar uploads a user avatar
func (s *S3Service) UploadAvatar(userID string, data []byte) (*FileInfo, error) {
	key := fmt.Sprintf("avatars/%s/%d.jpg", userID, time.Now().Unix())
	return s.UploadImage(key, data)
}

// UploadTicketImage uploads a ticket image
func (s *S3Service) UploadTicketImage(ticketID string, imageIndex int, data []byte) (*FileInfo, error) {
	key := fmt.Sprintf("tickets/%s/image_%d.jpg", ticketID, imageIndex)
	return s.UploadImage(key, data)
}

// GenerateUploadURL generates a pre-signed URL for direct upload
func (s *S3Service) GenerateUploadURL(key, contentType string, expiry time.Duration) (string, error) {
	// In production, generate pre-signed upload URL
	url := fmt.Sprintf("https://%s.s3.amazonaws.com/%s?upload=true&expires=%d&content-type=%s",
		s.config.Bucket, key, time.Now().Add(expiry).Unix(), contentType)

	fmt.Printf("[Storage] Generated upload URL for: %s\n", key)
	return url, nil
}

// GetFileMetadata returns file metadata
func (s *S3Service) GetFileMetadata(key string) (*FileInfo, error) {
	// In production, head object from S3
	fileInfo := &FileInfo{
		Key:          key,
		URL:          fmt.Sprintf("https://%s.s3.amazonaws.com/%s", s.config.Bucket, key),
		Size:         0,
		ContentType:  "application/octet-stream",
		LastModified: time.Now(),
	}

	return fileInfo, nil
}

// EnsureBucketExists ensures the S3 bucket exists
func (s *S3Service) EnsureBucketExists() error {
	// In production, create bucket if not exists
	fmt.Printf("[Storage] Ensuring bucket exists: %s\n", s.config.Bucket)
	return nil
}

// ValidateConfig validates the S3 configuration
func (s *S3Service) ValidateConfig() error {
	if s.config.Bucket == "" {
		return fmt.Errorf("bucket name is required")
	}
	return nil
}

// ConvertConfig converts config.S3Config to storage.StorageConfig
func ConvertConfig(cfgRegion, cfgBucket, cfgAccessKeyID, cfgSecretAccessKey, cfgEndpoint string) StorageConfig {
	return StorageConfig{
		Region:          cfgRegion,
		Bucket:          cfgBucket,
		AccessKeyID:     cfgAccessKeyID,
		SecretAccessKey: cfgSecretAccessKey,
		Endpoint:        cfgEndpoint,
	}
}
