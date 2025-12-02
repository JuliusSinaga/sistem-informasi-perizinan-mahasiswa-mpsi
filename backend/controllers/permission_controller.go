package controllers

import (
	"backend/config"
	"backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// --- IZIN BERMALAM ---
func CreateNightPermit(c *gin.Context) {
	var input models.NightPermission
	input.Status = "Menunggu"
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	config.DB.Create(&input)
	c.JSON(http.StatusOK, gin.H{"data": input})
}

func GetNightPermits(c *gin.Context) {
	var data []models.NightPermission
	config.DB.Find(&data)
	c.JSON(http.StatusOK, gin.H{"data": data})
}

// --- IZIN KELUAR ---
func CreateExitPermit(c *gin.Context) {
	var input models.ExitPermission
	input.Status = "Menunggu"
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	config.DB.Create(&input)
	c.JSON(http.StatusOK, gin.H{"data": input})
}

func GetExitPermits(c *gin.Context) {
	var data []models.ExitPermission
	config.DB.Find(&data)
	c.JSON(http.StatusOK, gin.H{"data": data})
}

// --- PEMINJAMAN RUANGAN ---
func CreateRoomBooking(c *gin.Context) {
	var input models.RoomBooking
	input.Status = "Menunggu"
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	config.DB.Create(&input)
	c.JSON(http.StatusOK, gin.H{"data": input})
}

func GetRoomBookings(c *gin.Context) {
	var data []models.RoomBooking
	config.DB.Find(&data)
	c.JSON(http.StatusOK, gin.H{"data": data})
}

// --- JAM KOLABORATIF ---
func CreateCollabPermit(c *gin.Context) {
	var input models.CollabPermission
	input.Status = "Menunggu"
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	config.DB.Create(&input)
	c.JSON(http.StatusOK, gin.H{"data": input})
}

func GetCollabPermits(c *gin.Context) {
	var data []models.CollabPermission
	config.DB.Find(&data)
	c.JSON(http.StatusOK, gin.H{"data": data})
}

// --- UPDATE STATUS (APPROVAL) ---
func UpdateStatus(c *gin.Context) {
	permType := c.Param("type")
	id := c.Param("id")
	
	var input struct {
		Status string `json:"status"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var dbResult *gorm.DB

	switch permType {
	case "night":
		dbResult = config.DB.Model(&models.NightPermission{}).Where("id = ?", id).Update("status", input.Status)
	case "exit":
		dbResult = config.DB.Model(&models.ExitPermission{}).Where("id = ?", id).Update("status", input.Status)
	case "room":
		dbResult = config.DB.Model(&models.RoomBooking{}).Where("id = ?", id).Update("status", input.Status)
	case "collab":
		dbResult = config.DB.Model(&models.CollabPermission{}).Where("id = ?", id).Update("status", input.Status)
	default:
		c.JSON(http.StatusBadRequest, gin.H{"error": "Tipe izin tidak valid"})
		return
	}

	if dbResult.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal update status"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Status berhasil diperbarui"})
}