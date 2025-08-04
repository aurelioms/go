package validator

import (
	"errors"
	"go-api/internal/models"
)

type Validator struct{}

func NewValidator() *Validator {
	return &Validator{}
}

func (v *Validator) ValidateItem(item *models.Item) error {
	if item.Name == "" {
		return errors.New("name is required")
	}
	return nil
}

func (v *Validator) ValidateUser(user *models.User) error {
	if user.Username == "" {
		return errors.New("username is required")
	}
	if user.Password == "" {
		return errors.New("password is required")
	}
	return nil
}

func (v *Validator) ValidateCredentials(cred *models.Credentials) error {
	if cred.Username == "" {
		return errors.New("username is required")
	}
	if cred.Password == "" {
		return errors.New("password is required")
	}
	return nil
}
