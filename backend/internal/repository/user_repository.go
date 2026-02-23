package repository

import (
	"context"
	"g/internal/domain"
)

type UserRepository interface {
	GetUsers(ctx context.Context, limit, offset int, gender, sortBy, order string) ([]*domain.User, int, error)
	SearchUsers(ctx context.Context, query string, limit, offset int) ([]*domain.User, int, error)
}
