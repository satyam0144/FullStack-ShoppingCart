package controllers

import (
	"net/http"
	"shopping-cart-backend/database"
	"shopping-cart-backend/models"
	"time"

	"github.com/gin-gonic/gin"
)

type AddToCartInput struct {
	ItemID uint `json:"item_id"`
}

func AddToCart(c *gin.Context) {
	userCtx, exists := c.Get("user")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found in context"})
		return
	}
	user := userCtx.(models.User)

	var input AddToCartInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var item models.Item
	if err := database.DB.First(&item, input.ItemID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Item not found"})
		return
	}

	// Find or create active cart for user
	var cart models.Cart
	if user.CartID != nil {
		if err := database.DB.First(&cart, *user.CartID).Error; err != nil {
			// Cart ID exists but cart not found (weird), create new
			cart = createNewCart(user.ID)
			database.DB.Model(&user).Update("CartID", cart.ID)
		} else if cart.Status == "ordered" {
			// Previous cart was ordered, create new
			cart = createNewCart(user.ID)
			database.DB.Model(&user).Update("CartID", cart.ID)
		}
	} else {
		cart = createNewCart(user.ID)
		database.DB.Model(&user).Update("CartID", cart.ID)
	}

	// Add item to cart
	if err := database.DB.Model(&cart).Association("Items").Append(&item); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to add item to cart"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Item added to cart", "cart": cart})
}

func createNewCart(userID uint) models.Cart {
	cart := models.Cart{
		UserID:    userID,
		Status:    "active",
		CreatedAt: time.Now(),
	}
	database.DB.Create(&cart)
	return cart
}

func GetCarts(c *gin.Context) {
	var carts []models.Cart
	database.DB.Preload("Items").Find(&carts)
	c.JSON(http.StatusOK, carts)
}

