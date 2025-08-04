package repository

import (
	"context"
	"database/sql"
	"fmt"
	"go-api/internal/models"

	_ "github.com/lib/pq"
)

type PostgresRepository struct {
	db *sql.DB
}

type Config struct {
	Host     string
	Port     string
	User     string
	Password string
	DBName   string
}

func NewPostgresRepository(config Config) (*PostgresRepository, error) {
	connStr := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=disable",
		config.Host, config.Port, config.User, config.Password, config.DBName)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		return nil, fmt.Errorf("error opening database: %v", err)
	}

	if err := db.Ping(); err != nil {
		return nil, fmt.Errorf("error connecting to the database: %v", err)
	}

	return &PostgresRepository{db: db}, nil
}

func (r *PostgresRepository) CreateUser(ctx context.Context, user *models.User) error {
	query := `INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id`
	return r.db.QueryRowContext(ctx, query, user.Username, user.Password).Scan(&user.ID)
}

func (r *PostgresRepository) GetUserByUsername(ctx context.Context, username string) (*models.User, error) {
	user := &models.User{}
	query := `SELECT id, username, password FROM users WHERE username = $1`
	err := r.db.QueryRowContext(ctx, query, username).Scan(&user.ID, &user.Username, &user.Password)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("user not found")
	}
	if err != nil {
		return nil, err
	}
	return user, nil
}

func (r *PostgresRepository) CreateItem(ctx context.Context, item *models.Item) error {
	query := `INSERT INTO items (name, description, created_at, updated_at) 
			  VALUES ($1, $2, NOW(), NOW()) RETURNING id`

	return r.db.QueryRowContext(ctx, query, item.Name, item.Description).Scan(&item.ID)
}

func (r *PostgresRepository) GetItem(ctx context.Context, id int64) (*models.Item, error) {
	item := &models.Item{}
	query := `SELECT id, name, description, created_at, updated_at 
			  FROM items WHERE id = $1`

	err := r.db.QueryRowContext(ctx, query, id).Scan(
		&item.ID,
		&item.Name,
		&item.Description,
		&item.CreatedAt,
		&item.UpdatedAt,
	)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("item not found")
	}
	if err != nil {
		return nil, err
	}
	return item, nil
}

func (r *PostgresRepository) UpdateItem(ctx context.Context, item *models.Item) error {
	query := `UPDATE items 
			  SET name = $1, description = $2, updated_at = NOW() 
			  WHERE id = $3`

	result, err := r.db.ExecContext(ctx, query, item.Name, item.Description, item.ID)
	if err != nil {
		return err
	}

	rows, err := result.RowsAffected()
	if err != nil {
		return err
	}
	if rows == 0 {
		return fmt.Errorf("item not found")
	}
	return nil
}

func (r *PostgresRepository) DeleteItem(ctx context.Context, id int64) error {
	query := `DELETE FROM items WHERE id = $1`

	result, err := r.db.ExecContext(ctx, query, id)
	if err != nil {
		return err
	}

	rows, err := result.RowsAffected()
	if err != nil {
		return err
	}
	if rows == 0 {
		return fmt.Errorf("item not found")
	}
	return nil
}

func (r *PostgresRepository) ListItems(ctx context.Context, limit, offset int) ([]*models.Item, error) {
	query := `SELECT id, name, description, created_at, updated_at 
			  FROM items 
			  ORDER BY created_at DESC 
			  LIMIT $1 OFFSET $2`

	rows, err := r.db.QueryContext(ctx, query, limit, offset)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var items []*models.Item
	for rows.Next() {
		item := &models.Item{}
		err := rows.Scan(
			&item.ID,
			&item.Name,
			&item.Description,
			&item.CreatedAt,
			&item.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		items = append(items, item)
	}
	return items, nil
}

func (r *PostgresRepository) Close() error {
	return r.db.Close()
}
