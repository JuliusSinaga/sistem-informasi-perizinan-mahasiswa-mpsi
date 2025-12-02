package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func SetupRouter(r *gin.Engine) {
	api := r.Group("/api")
	{
		// Auth
		api.POST("/login", controllers.Login)

		// Izin Bermalam
		api.POST("/night-permissions", controllers.CreateNightPermit)
		api.GET("/night-permissions", controllers.GetNightPermits)

		// Izin Keluar
		api.POST("/exit-permissions", controllers.CreateExitPermit)
		api.GET("/exit-permissions", controllers.GetExitPermits)

		// Peminjaman Ruangan
		api.POST("/room-bookings", controllers.CreateRoomBooking)
		api.GET("/room-bookings", controllers.GetRoomBookings)

		// Jam Kolaboratif
		api.POST("/collab-permissions", controllers.CreateCollabPermit)
		api.GET("/collab-permissions", controllers.GetCollabPermits)

		// Approval System
		api.PUT("/permissions/:type/:id/status", controllers.UpdateStatus)
	}
}