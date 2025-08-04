package errors

import "fmt"

type AppError struct {
	Message string
	Code    int
}

func New(message string, code int) *AppError {
	return &AppError{
		Message: message,
		Code:    code,
	}
}

func (e *AppError) Error() string {
	return fmt.Sprintf("Error %d: %s", e.Code, e.Message)
}
