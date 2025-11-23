package controllers

import (
	"net/http"
	"shopping-cart-backend/database"
	"shopping-cart-backend/models"
	"time"

	"github.com/gin-gonic/gin"
)

type CreateOrderInput struct {
	CartID uint `json:"cart_id"`
}

func CreateOrder(c *gin.Context) {
	userCtx, exists := c.Get("user")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found in context"})
		return
	}
	user := userCtx.(models.User)

	var input CreateOrderInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var cart models.Cart
	if err := database.DB.First(&cart, input.CartID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Cart not found"})
		return
	}

	if cart.UserID != user.ID {
		c.JSON(http.StatusForbidden, gin.H{"error": "You can only order your own cart"})
		return
	}

	if cart.Status == "ordered" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Cart already ordered"})
		return
	}

	order := models.Order{
		CartID:    cart.ID,
		UserID:    user.ID,
		CreatedAt: time.Now(),
	}

	if err := database.DB.Create(&order).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create order"})
		return
	}

	// Update cart status
	database.DB.Model(&cart).Update("Status", "ordered")

	// Clear user's current cart pointer?
	// Logic in CartController handles checking status="ordered", so this is fine.
	// But to be safe/clean, we could set User.CartID to nil, but CartController logic seems robust enough ("if cart.Status == 'ordered' { create new }").

	c.JSON(http.StatusOK, order)
}

func GetOrders(c *gin.Context) {
	var orders []models.Order
	database.DB.Preload("Cart").Preload("Cart.Items").Find(&orders)
	c.JSON(http.StatusOK, orders)
}

