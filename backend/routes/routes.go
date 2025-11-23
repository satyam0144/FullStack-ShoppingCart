package routes

import (
	"shopping-cart-backend/controllers"
	"shopping-cart-backend/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	// User routes
	r.POST("/users", controllers.CreateUser)
	r.POST("/users/login", controllers.Login)
	r.GET("/users", controllers.GetUsers)

	// Item routes
	r.POST("/items", controllers.CreateItem)
	r.GET("/items", controllers.GetItems)

	// Cart routes
	r.GET("/carts", controllers.GetCarts)
	
	// Order routes
	r.GET("/orders", controllers.GetOrders)

	// Protected routes
	authorized := r.Group("/")
	authorized.Use(middleware.AuthRequired())
	{
		authorized.POST("/carts", controllers.AddToCart)
		authorized.POST("/orders", controllers.CreateOrder)
	}
}

