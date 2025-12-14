"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { TrendingUp, Package, DollarSign, Star, Plus, Clock } from "lucide-react"
import { useState } from "react"
import { sampleOrders } from "../../data/sampleData"
import { useNavigate } from "react-router-dom"
import AddDishModal from "../../modals/AddDishModal"

export default function HomeMakerDashboard() {
  const navigate = useNavigate()
  const [showAddDish, setShowAddDish] = useState(false)

  const stats = [
    {
      label: "Active Dishes",
      value: "12",
      icon: Package,
      color: "var(--color-primary)",
      bgColor: "var(--color-accent)",
    },
    {
      label: "Orders Today",
      value: "8",
      icon: TrendingUp,
      color: "var(--color-success)",
      bgColor: "#d1fae5",
    },
    {
      label: "Earnings Today",
      value: "$245",
      icon: DollarSign,
      color: "var(--color-secondary)",
      bgColor: "#fef3c7",
    },
    { label: "Rating", value: "4.8", icon: Star, color: "var(--color-warning)", bgColor: "#fef3c7" },
  ]

  const recentOrders = sampleOrders.slice(0, 5)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-text-secondary">Welcome back! Here's your kitchen overview</p>
          </div>
          <button
            onClick={() => setShowAddDish(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="h-5 w-5" />
            Add Dish
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl" style={{ backgroundColor: stat.bgColor }}>
                  <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setShowAddDish(true)}
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-accent/30 transition-colors text-left"
            >
              <Plus className="h-6 w-6 text-primary mb-2" />
              <div className="font-medium">Add New Dish</div>
              <div className="text-sm text-text-secondary">Create a new menu item</div>
            </button>
            <button
              onClick={() => navigate("/homemaker/menu")}
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-accent/30 transition-colors text-left"
            >
              <Package className="h-6 w-6 text-primary mb-2" />
              <div className="font-medium">Update Availability</div>
              <div className="text-sm text-text-secondary">Manage stock and timing</div>
            </button>
            <button
              onClick={() => navigate("/homemaker/orders")}
              className="p-4 border-2 border-dashed border-border rounded-lg hover:border-primary hover:bg-accent/30 transition-colors text-left"
            >
              <Clock className="h-6 w-6 text-primary mb-2" />
              <div className="font-medium">View Orders</div>
              <div className="text-sm text-text-secondary">Check pending orders</div>
            </button>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-bold">Recent Orders</h2>
          </div>
          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-6 hover:bg-surface transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold">
                      {order.customerName[0]}
                    </div>
                    <div>
                      <div className="font-medium">{order.customerName}</div>
                      <div className="text-sm text-text-secondary">Order #{order.id}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">${order.total.toFixed(2)}</div>
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full ${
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
                </div>
                <div className="text-sm text-text-secondary">{order.items.map((item) => item.name).join(", ")}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showAddDish && <AddDishModal onClose={() => setShowAddDish(false)} />}
    </DashboardLayout>
  )
}
