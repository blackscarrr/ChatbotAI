package middleware

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type AppError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
	Details string `json:"details,omitempty"`
}

func (e AppError) Error() string {
	return e.Message
}

func NewAppError(code int, message string) AppError {
	return AppError{
		Code:    code,
		Message: message,
	}
}

func ErrorHandler() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Next()

		if len(c.Errors) > 0 {
			err := c.Errors.Last()
			requestID, _ := c.Get("requestID")

			if appErr, ok := err.Err.(AppError); ok {
				c.JSON(appErr.Code, gin.H{
					"error":      appErr.Message,
					"details":    appErr.Details,
					"request_id": requestID,
				})
				return
			}

			// Default error response
			c.JSON(http.StatusInternalServerError, gin.H{
				"error":      "Internal server error",
				"details":    err.Err.Error(),
				"request_id": requestID,
			})
		}
	}
}