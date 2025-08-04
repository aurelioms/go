package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"

	"go-api/internal/auth"
	"go-api/internal/models"
	"go-api/internal/repository"
	"go-api/internal/validator"

	"github.com/gorilla/mux"
)

type APIHandler struct {
	repo      *repository.PostgresRepository
	validator *validator.Validator
}

func NewAPIHandler(repo *repository.PostgresRepository, validator *validator.Validator) *APIHandler {
	return &APIHandler{
		repo:      repo,
		validator: validator,
	}
}

type Response struct {
	Success bool        `json:"success"`
	Data    interface{} `json:"data,omitempty"`
	Error   string      `json:"error,omitempty"`
}

func (h *APIHandler) SetupRoutes(r *mux.Router) {
	r.HandleFunc("/api/login", h.Login).Methods("POST")
	r.HandleFunc("/api/register", h.Register).Methods("POST")

	protected := r.PathPrefix("/api").Subrouter()
	protected.Use(auth.JWTMiddleware)
	protected.HandleFunc("/items", h.CreateItem).Methods("POST")
	protected.HandleFunc("/items", h.ListItems).Methods("GET")
	protected.HandleFunc("/items/{id}", h.GetItem).Methods("GET")
	protected.HandleFunc("/items/{id}", h.UpdateItem).Methods("PUT")
	protected.HandleFunc("/items/{id}", h.DeleteItem).Methods("DELETE")
}

func (h *APIHandler) CreateItem(w http.ResponseWriter, r *http.Request) {
	var item models.Item
	if err := json.NewDecoder(r.Body).Decode(&item); err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid request payload")
		return
	}

	if err := h.validator.ValidateItem(&item); err != nil {
		respondWithError(w, http.StatusBadRequest, err.Error())
		return
	}

	if err := h.repo.CreateItem(r.Context(), &item); err != nil {
		respondWithError(w, http.StatusInternalServerError, "Error creating item")
		return
	}

	respondWithJSON(w, http.StatusCreated, Response{Success: true, Data: item})
}

func (h *APIHandler) GetItem(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid item ID")
		return
	}

	item, err := h.repo.GetItem(r.Context(), int64(id))
	if err != nil {
		if err.Error() == "item not found" {
			respondWithError(w, http.StatusNotFound, "Item not found")
			return
		}
		respondWithError(w, http.StatusInternalServerError, "Error retrieving item")
		return
	}

	respondWithJSON(w, http.StatusOK, Response{Success: true, Data: item})
}

func (h *APIHandler) UpdateItem(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid item ID")
		return
	}

	var item models.Item
	if err := json.NewDecoder(r.Body).Decode(&item); err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid request payload")
		return
	}

	item.ID = int64(id)
	if err := h.validator.ValidateItem(&item); err != nil {
		respondWithError(w, http.StatusBadRequest, err.Error())
		return
	}

	if err := h.repo.UpdateItem(r.Context(), &item); err != nil {
		if err.Error() == "item not found" {
			respondWithError(w, http.StatusNotFound, "Item not found")
			return
		}
		respondWithError(w, http.StatusInternalServerError, "Error updating item")
		return
	}

	respondWithJSON(w, http.StatusOK, Response{Success: true, Data: item})
}

func (h *APIHandler) DeleteItem(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid item ID")
		return
	}

	if err := h.repo.DeleteItem(r.Context(), int64(id)); err != nil {
		if err.Error() == "item not found" {
			respondWithError(w, http.StatusNotFound, "Item not found")
			return
		}
		respondWithError(w, http.StatusInternalServerError, "Error deleting item")
		return
	}

	respondWithJSON(w, http.StatusOK, Response{Success: true})
}

func (h *APIHandler) ListItems(w http.ResponseWriter, r *http.Request) {
	items, err := h.repo.ListItems(r.Context(), 0, 0)
	if err != nil {
		respondWithError(w, http.StatusInternalServerError, "Error retrieving items")
		return
	}

	respondWithJSON(w, http.StatusOK, Response{Success: true, Data: items})
}

func (h *APIHandler) Login(w http.ResponseWriter, r *http.Request) {
	var credentials models.Credentials
	if err := json.NewDecoder(r.Body).Decode(&credentials); err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid request payload")
		return
	}

	if err := h.validator.ValidateCredentials(&credentials); err != nil {
		respondWithError(w, http.StatusBadRequest, err.Error())
		return
	}

	user, err := h.repo.GetUserByUsername(r.Context(), credentials.Username)
	if err != nil {
		respondWithError(w, http.StatusUnauthorized, "Invalid username or password")
		return
	}
	if user.Password != credentials.Password {
		respondWithError(w, http.StatusUnauthorized, "Invalid username or password")
		return
	}

	token, err := auth.GenerateToken(credentials.Username)
	if err != nil {
		respondWithError(w, http.StatusInternalServerError, "Error generating token")
		return
	}

	respondWithJSON(w, http.StatusOK, Response{
		Success: true,
		Data: map[string]string{
			"token": token,
		},
	})
}

func (h *APIHandler) Register(w http.ResponseWriter, r *http.Request) {
	var user models.User
	if err := json.NewDecoder(r.Body).Decode(&user); err != nil {
		respondWithError(w, http.StatusBadRequest, "Invalid request payload")
		return
	}

	if err := h.validator.ValidateUser(&user); err != nil {
		respondWithError(w, http.StatusBadRequest, err.Error())
		return
	}

	existing, err := h.repo.GetUserByUsername(r.Context(), user.Username)
	if err != nil && err.Error() != "user not found" {
		respondWithError(w, http.StatusInternalServerError, "Error checking user existence")
		return
	}
	if existing != nil {
		respondWithError(w, http.StatusBadRequest, "Username already exists")
		return
	}

	if err := h.repo.CreateUser(r.Context(), &user); err != nil {
		respondWithError(w, http.StatusInternalServerError, "Error creating user")
		return
	}

	respondWithJSON(w, http.StatusCreated, Response{Success: true, Data: map[string]interface{}{"id": user.ID}})
}

func respondWithError(w http.ResponseWriter, code int, message string) {
	respondWithJSON(w, code, Response{Success: false, Error: message})
}

func respondWithJSON(w http.ResponseWriter, code int, payload interface{}) {
	response, _ := json.Marshal(payload)
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	w.Write(response)
}
