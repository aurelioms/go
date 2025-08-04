# Dokumentasi Go API

## Instalasi

### Requirement
- Go 1.23 atau versi lebih baru
- Database PostgreSQL
- Docker dan Docker Compose

### Instalasi Dependensi
go mod tidy

### Konfigurasi Environment Variable  
Contoh:  
DB_HOST=localhost  
DB_PORT=5432  
DB_USER=postgres  
DB_PASSWORD=yourpassword  
DB_NAME=go_api  
SERVER_PORT=8080  
JWT_SECRET=your-secret-key

### Set Up Database  
1. Jalankan PostgreSQL dan buat database jika belum ada:  
   CREATE DATABASE go_api;  
2. Buat tabel yang diperlukan:  
   CREATE TABLE users (  
       id SERIAL PRIMARY KEY,  
       username TEXT NOT NULL UNIQUE,  
       password TEXT NOT NULL  
   );  

   CREATE TABLE items (  
       id SERIAL PRIMARY KEY,  
       name TEXT NOT NULL,  
       description TEXT,  
       created_at TIMESTAMP NOT NULL DEFAULT NOW(),  
       updated_at TIMESTAMP NOT NULL DEFAULT NOW()  
   );

## Cara Menjalankan Aplikasi

### Secara Lokal (tanpa Docker)  
go run cmd/api/main.go  
API akan tersedia di http://localhost:8080

### Dengan Docker  
docker-compose -f docker/docker-compose.yml up --build

## Panduan Pengguna

### Autentikasi  
- Registrasi user baru: POST /api/register dengan JSON { "username": "namamu", "password": "passwordmu" }  
- Login: POST /api/login dengan JSON { "username": "namamu", "password": "passwordmu" }  
- Setelah login berhasil, Anda akan menerima token JWT. Gunakan token ini di header Authorization untuk endpoint yang dilindungi: Authorization: Bearer 

### Endpoints Item (JWT)

- **Buat Item:** POST /api/items dengan JSON { "name": "Nama Item", "description": "Detail" }  
- **List Item:** GET /api/items?limit=10&page=1  
- **Ambil Item:** GET /api/items/{id}  
- **Update Item:** PUT /api/items/{id} dengan JSON { "name": "Nama Baru", "description": "Detail Baru" }  
- **Hapus Item:** DELETE /api/items/{id}