package config

import (
	"backend-perizinan/models"
	"fmt"
	"os"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	// Ambil data dari Environment Variables (.env)
	dbHost := os.Getenv("DB_HOST")
	dbUser := os.Getenv("DB_USER")
	dbPass := os.Getenv("DB_PASSWORD")
	dbName := os.Getenv("DB_NAME")
	dbPort := os.Getenv("DB_PORT")

	// Susun DSN (Data Source Name) secara dinamis
	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=Asia/Jakarta", 
		dbHost, dbUser, dbPass, dbName, dbPort)
	
	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		panic("Gagal koneksi ke database! Periksa file .env Anda.")
	}

	// Auto Migrate
	database.AutoMigrate(&models.User{}, &models.NightPermission{}, &models.ExitPermission{}, &models.RoomBooking{}, &models.CollabPermission{})

	DB = database
	
	seedUsers()
}

func seedUsers() {
	users := []models.User{
		{Username: "iss23010", Password: "Mahasiswa@2023", Role: "mahasiswa", Name: "Tiffani Butar-Butar"},
		{Username: "dosen001", Password: "dosen123", Role: "dosen", Name: "Dosen Wali A"},
		{Username: "baak001", Password: "admin123", Role: "admin", Name: "Admin BAAK"},
		{Username: "asrama001", Password: "asrama123", Role: "keasramaan", Name: "Bapak Asrama"},
		{Username: "mhs001", Password: "mhs123", Role: "kemahasiswaan", Name: "Staf Kemahasiswaan"},
	}

	for _, user := range users {
		var existingUser models.User
		if err := DB.Where("username = ?", user.Username).First(&existingUser).Error; err != nil {
			DB.Create(&user)
			fmt.Println("Seeding user:", user.Username)
		}
	}
}