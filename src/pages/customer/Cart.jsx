"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Trash2, Minus, Plus, ArrowRight } from "lucide-react"
import { useCart } from "../../contexts/CartContext"
import { useNavigate } from "react-router-dom"

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const deliveryFee = 3.99
  const platformFee = 2.5
  const subtotal = getCartTotal()
  const total = subtotal + deliveryFee + platformFee

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate("/customer/orders")
      clearCart()
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
            <p className="text-text-secondary">{cartItems.length} items in your cart</p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className="px-4 py-2 text-danger border border-danger rounded-lg hover:bg-danger/10 transition-colors"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white p-12 rounded-xl border border-border text-center">
            <p className="text-text-secondary mb-4">Your cart is empty</p>
            <button
              onClick={() => navigate("/customer/marketplace")}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              Browse Marketplace
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.dish.id} className="bg-white p-6 rounded-xl border border-border animate-slide-up">
                  <div className="flex gap-4">
                    <img
                      src={item.dish.image || "/placeholder.svg"}
                      alt={item.dish.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{item.dish.name}</h3>
                          <p className="text-sm text-text-secondary">{item.dish.description}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.dish.id)}
                          className="p-2 hover:bg-surface rounded-lg transition-colors"
                        >
                          <Trash2 className="h-5 w-5 text-danger" />
                        </button>
                      </div>

                      {item.notes && (
                        <div className="mb-3 p-2 bg-surface rounded text-sm">
                          <span className="text-text-secondary">Note: </span>
                          {item.notes}
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.dish.id, item.quantity - 1)}
                            className="p-2 border border-border rounded-lg hover:bg-surface transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-medium w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.dish.id, item.quantity + 1)}
                            className="p-2 border border-border rounded-lg hover:bg-surface transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>
                          ${(item.dish.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl border border-border sticky top-6">
                <h3 className="text-xl font-bold mb-4">Order Summary</h3>

                <div className="space-y-3 mb-4 pb-4 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Delivery Fee</span>
                    <span className="font-medium">${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Platform Fee</span>
                    <span className="font-medium">${platformFee.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>
                    ${total.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full px-6 py-4 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-5 w-5" />
                </button>

                <p className="text-xs text-text-secondary text-center mt-4">
                  By proceeding, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
