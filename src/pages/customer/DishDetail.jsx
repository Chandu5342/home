"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { useParams, useNavigate } from "react-router-dom"
import { sampleDishes, sampleHomeMakers } from "../../data/sampleData"
import { Star, Clock, Users, Heart, Minus, Plus, ShoppingCart, MapPin } from "lucide-react"
import { useState } from "react"
import { useCart } from "../../contexts/CartContext"

export default function DishDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const dish = sampleDishes.find((d) => d.id === Number.parseInt(id))
  const homemaker = dish ? sampleHomeMakers.find((h) => h.id === dish.homemakerId) : null

  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState("")
  const [deliveryType, setDeliveryType] = useState("delivery")

  if (!dish || !homemaker) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-text-secondary">Dish not found</p>
        </div>
      </DashboardLayout>
    )
  }

  const handleAddToCart = () => {
    addToCart(dish, quantity, notes)
    navigate("/customer/cart")
  }

  const handleBuyNow = () => {
    addToCart(dish, quantity, notes)
    navigate("/customer/cart")
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <button onClick={() => navigate("/customer/marketplace")} className="text-primary hover:underline">
          ← Back to Marketplace
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4 animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden">
              <img src={dish.image || "/placeholder.svg"} alt={dish.name} className="w-full h-96 object-cover" />
              <button className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow">
                <Heart className="h-6 w-6" />
              </button>
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg ${
                    dish.isVeg ? "bg-success text-white" : "bg-danger text-white"
                  }`}
                >
                  {dish.isVeg ? "VEGETARIAN" : "NON-VEGETARIAN"}
                </span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6 animate-slide-up">
            <div>
              <h1 className="text-4xl font-bold mb-2">{dish.name}</h1>
              <p className="text-lg text-text-secondary">{dish.description}</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-current text-secondary" />
                <span className="font-bold">{dish.rating}</span>
                <span className="text-text-secondary">({dish.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Clock className="h-5 w-5" />
                <span>{dish.prepTime} mins</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Users className="h-5 w-5" />
                <span>{dish.portion}</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <div className="text-5xl font-bold" style={{ color: "var(--color-primary)" }}>
                ${dish.price}
              </div>
              <span className="text-text-secondary">per order</span>
            </div>

            {/* HomeMaker Info */}
            <div className="p-4 bg-surface rounded-xl flex items-center gap-4">
              <img
                src={homemaker.avatar || "/placeholder.svg"}
                alt={homemaker.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold mb-1">{homemaker.name}</h3>
                <p className="text-sm text-text-secondary">{homemaker.bio}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="h-4 w-4 fill-current text-secondary" />
                  <span className="text-sm font-medium">{homemaker.rating}</span>
                  <span className="text-sm text-text-secondary">({homemaker.reviews})</span>
                  <span className="text-sm text-text-muted">•</span>
                  <MapPin className="h-4 w-4 text-text-muted" />
                  <span className="text-sm text-text-secondary">{homemaker.distance} km away</span>
                </div>
              </div>
            </div>

            {/* Delivery Type */}
            <div>
              <label className="block text-sm font-medium mb-2">Delivery Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setDeliveryType("delivery")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    deliveryType === "delivery"
                      ? "border-primary bg-accent/30"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="font-medium">Delivery</div>
                  <div className="text-sm text-text-secondary">30-45 mins</div>
                </button>
                <button
                  onClick={() => setDeliveryType("pickup")}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    deliveryType === "pickup" ? "border-primary bg-accent/30" : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="font-medium">Pickup</div>
                  <div className="text-sm text-text-secondary">Ready in {dish.prepTime} mins</div>
                </button>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 border border-border rounded-lg hover:bg-surface transition-colors"
                >
                  <Minus className="h-5 w-5" />
                </button>
                <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(dish.stock, quantity + 1))}
                  className="p-3 border border-border rounded-lg hover:bg-surface transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </button>
                <span className="text-sm text-text-secondary">({dish.stock} available)</span>
              </div>
            </div>

            {/* Special Instructions */}
            <div>
              <label className="block text-sm font-medium mb-2">Special Instructions (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests or dietary requirements..."
                className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                rows={3}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 px-6 py-4 border-2 border-primary text-primary rounded-lg font-medium hover:bg-accent/30 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 px-6 py-4 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info Tabs */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-3 border-b border-border">
            <button className="px-6 py-4 font-medium bg-accent text-primary">Ingredients</button>
            <button className="px-6 py-4 font-medium hover:bg-surface transition-colors">Allergens</button>
            <button className="px-6 py-4 font-medium hover:bg-surface transition-colors">Reviews</button>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-2">
              {dish.ingredients.map((ingredient, index) => (
                <span key={index} className="px-3 py-1.5 bg-surface rounded-lg text-sm">
                  {ingredient}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
