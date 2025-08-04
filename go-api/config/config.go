package config

import (
	"os"

	"github.com/joho/godotenv"
)

type DBConfig struct {
	Host     string
	Port     string
	User     string
	Password string
	Name     string
}

type ServerConfig struct {
	Port string
}

type Config struct {
	DB     DBConfig
	Server ServerConfig
	JWT    struct {
		Secret string
	}
}

func LoadConfig() *Config {
	_ = godotenv.Load()

	config := &Config{}

	config.DB = DBConfig{
		Host:     getEnv("DB_HOST", "localhost"),
		Port:     getEnv("DB_PORT", "5432"),
		User:     getEnv("DB_USER", "postgres"),
		Password: getEnv("DB_PASSWORD", "admin"),
		Name:     getEnv("DB_NAME", "go_api"),
	}

	config.Server.Port = getEnv("SERVER_PORT", "8080")

	config.JWT.Secret = getEnv("JWT_SECRET", "your-secret-key")

	return config
}

func getEnv(key, fallback string) string {
	if value, exists := os.LookupEnv(key); exists {
		return value
	}
	return fallback
}
