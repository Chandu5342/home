"use client"

import { createContext, useContext, useState, useEffect } from "react"

const CartContext = createContext()

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem("cart")
    if (stored) {
      setCartItems(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (dish, quantity = 1, notes = "") => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id)
      if (existing) {
        return prev.map((item) => (item.dish.id === dish.id ? { ...item, quantity: item.quantity + quantity } : item))
      }
      return [...prev, { dish, quantity, notes }]
    })
  }

  const updateQuantity = (dishId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(dishId)
      return
    }
    setCartItems((prev) => prev.map((item) => (item.dish.id === dishId ? { ...item, quantity } : item)))
  }

  const removeFromCart = (dishId) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== dishId))
  }

  const clearCart = () => {
    setCartItems([])
  }

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.dish.price * item.quantity, 0)
  }

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }

  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
