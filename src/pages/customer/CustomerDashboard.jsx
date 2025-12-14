"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { ShoppingBag, Heart, TrendingUp, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { sampleHomeMakers, sampleDishes, sampleOrders } from "../../data/sampleData"

export default function CustomerDashboard() {
  const navigate = useNavigate()

  const stats = [
    { label: "Active Orders", value: "2", icon: ShoppingBag, color: "var(--color-primary)" },
    { label: "Favorite HomeMakers", value: "5", icon: Heart, color: "var(--color-danger)" },
    { label: "This Month", value: "$245", icon: TrendingUp, color: "var(--color-success)" },
  ]

  const activeOrders = sampleOrders.filter((o) => o.status !== "completed" && o.status !== "cancelled")
  const recommendedDishes = sampleDishes.slice(0, 3)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
          <p className="text-text-secondary">Discover delicious homemade meals from local chefs</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl" style={{ backgroundColor: `${stat.color}20` }}>
                  <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Search */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h2 className="text-xl font-bold mb-4">What are you craving today?</h2>
          <button
            onClick={() => navigate("/customer/marketplace")}
            className="w-full p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-accent/30 transition-colors flex items-center gap-3"
          >
            <Search className="h-5 w-5 text-primary" />
            <span className="text-text-secondary">Search for dishes or HomeMakers...</span>
          </button>
        </div>

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold">Active Orders</h2>
              <button onClick={() => navigate("/customer/orders")} className="text-sm text-primary hover:underline">
                View all
              </button>
            </div>
            <div className="divide-y divide-border">
              {activeOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => navigate(`/customer/order/${order.id}`)}
                  className="p-6 hover:bg-surface transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-bold mb-1">{order.homemakerName}</div>
                      <div className="text-sm text-text-secondary">Order #{order.id}</div>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        order.status === "new"
                          ? "bg-warning/20 text-warning"
                          : order.status === "cooking"
                            ? "bg-info/20 text-info"
                            : "bg-success/20 text-success"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="text-sm text-text-secondary">{order.items.map((item) => item.name).join(", ")}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Dishes */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-xl font-bold">Recommended for You</h2>
            <button onClick={() => navigate("/customer/marketplace")} className="text-sm text-primary hover:underline">
              View all
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-6 p-6">
            {recommendedDishes.map((dish, index) => (
              <div
                key={dish.id}
                onClick={() => navigate(`/customer/dish/${dish.id}`)}
                className="cursor-pointer rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img src={dish.image || "/placeholder.svg"} alt={dish.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold mb-1">{dish.name}</h3>
                  <p className="text-sm text-text-secondary mb-3">{sampleHomeMakers[dish.homemakerId - 1].name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>
                      ${dish.price}
                    </span>
                    <span className="text-sm text-text-secondary">{dish.prepTime} mins</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular HomeMakers */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-bold">Popular HomeMakers</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 p-6">
            {sampleHomeMakers.map((chef, index) => (
              <div
                key={chef.id}
                className="flex items-center gap-4 p-4 border border-border rounded-xl hover:shadow-lg transition-shadow cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={chef.avatar || "/placeholder.svg"}
                  alt={chef.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold">{chef.name}</h3>
                  <p className="text-sm text-text-secondary">{chef.cuisine.join(", ")}</p>
                  <div className="flex items-center gap-1 text-sm mt-1">
                    <span className="font-medium">{chef.rating}</span>
                    <span className="text-text-secondary">({chef.reviews})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
