package models

import "time"

// User (Untuk Fitur Login)
type User struct {
	ID       uint   `gorm:"primaryKey" json:"id"`
	Username string `gorm:"unique" json:"username"`
	Password string `json:"password"`
	Role     string `json:"role"` 
	Name     string `json:"name"`
}

// Izin Bermalam
type NightPermission struct {
	ID               uint      `gorm:"primaryKey" json:"id"`
	StudentID        uint      `json:"student_id"`
	StartDate        time.Time `json:"start_date"`
	EndDate          time.Time `json:"end_date"`
	Destination      string    `json:"destination"`
	Address          string    `json:"address"`
	EmergencyContact string    `json:"emergency_contact"`
	Status           string    `json:"status"`
	Reason           string    `json:"reason"`
}

// Izin Keluar
type ExitPermission struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	StudentID   uint      `json:"student_id"`
	ExitDate    time.Time `json:"exit_date"`
	ExitTime    string    `json:"exit_time"`
	ReturnTime  string    `json:"return_time"`
	Destination string    `json:"destination"`
	Reason      string    `json:"reason"`
	Status      string    `json:"status"`
}

// Peminjaman Ruangan
type RoomBooking struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	StudentID      uint      `json:"student_id"`
	OrgName        string    `json:"org_name"`
	PICName        string    `json:"pic_name"`
	PICContact     string    `json:"pic_contact"`
	RoomName       string    `json:"room_name"`
	BookingDate    time.Time `json:"booking_date"`
	StartTime      string    `json:"start_time"`
	EndTime        string    `json:"end_time"`
	Participants   int       `json:"participants"`
	ActivityDetail string    `json:"activity_detail"`
	Status         string    `json:"status"`
}

// Jam Kolaboratif
type CollabPermission struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	StudentID   uint      `json:"student_id"`
	Date        time.Time `json:"date"`
	StartTime   string    `json:"start_time"`
	EndTime     string    `json:"end_time"`
	Description string    `json:"description"`
	Status      string    `json:"status"`
}