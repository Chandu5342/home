"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Truck, DollarSign, TrendingUp, Navigation, MapPin } from "lucide-react"
import { useState } from "react"
import { sampleDeliveries } from "../../data/sampleData"
import { useNavigate } from "react-router-dom"

export default function DriverDashboard() {
  const navigate = useNavigate()
  const [isOnline, setIsOnline] = useState(true)

  const stats = [
    { label: "Deliveries Today", value: "8", icon: Truck, color: "var(--color-primary)" },
    { label: "Earnings Today", value: "$68", icon: DollarSign, color: "var(--color-success)" },
    { label: "This Week", value: "$425", icon: TrendingUp, color: "var(--color-secondary)" },
  ]

  const availableDeliveries = sampleDeliveries.filter((d) => d.status === "available")
  const activeDeliveries = sampleDeliveries.filter((d) => d.driverId && d.status !== "delivered")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Driver Dashboard</h1>
            <p className="text-text-secondary">Manage your deliveries and earnings</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-medium ${isOnline ? "text-success" : "text-text-secondary"}`}>
              {isOnline ? "Online" : "Offline"}
            </span>
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isOnline ? "bg-success" : "bg-border"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isOnline ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </div>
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

        {/* Active Delivery */}
        {activeDeliveries.length > 0 && (
          <div className="bg-gradient-to-br from-primary to-secondary text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Active Delivery</h2>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">In Progress</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm opacity-90">Pickup</div>
                  <div className="font-medium">{activeDeliveries[0].pickup.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Navigation className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm opacity-90">Dropoff</div>
                  <div className="font-medium">{activeDeliveries[0].dropoff.address}</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate(`/driver/delivery/${activeDeliveries[0].id}`)}
              className="w-full mt-4 px-6 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              View Details
            </button>
          </div>
        )}

        {/* Available Deliveries */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-xl font-bold">Available Deliveries</h2>
            <button onClick={() => navigate("/driver/deliveries")} className="text-sm text-primary hover:underline">
              View all
            </button>
          </div>
          {!isOnline ? (
            <div className="p-12 text-center">
              <Truck className="h-12 w-12 mx-auto mb-3 text-text-muted" />
              <p className="text-text-secondary">Go online to see available deliveries</p>
            </div>
          ) : availableDeliveries.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-text-secondary">No available deliveries at the moment</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {availableDeliveries.slice(0, 3).map((delivery) => (
                <div key={delivery.id} className="p-6 hover:bg-surface transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold mb-1">Order #{delivery.orderId}</h3>
                      <p className="text-sm text-text-secondary">
                        {delivery.distance} km • {delivery.timeEstimate}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold" style={{ color: "var(--color-success)" }}>
                        ${delivery.earning.toFixed(2)}
                      </div>
                      <div className="text-xs text-text-secondary">Earnings</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-medium">Pickup: </span>
                        {delivery.pickup.address}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Navigation className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-medium">Dropoff: </span>
                        {delivery.dropoff.address}
                      </div>
                    </div>
                  </div>

                  <button className="w-full px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                    Accept Delivery
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-border">
            <h3 className="font-bold text-lg mb-4">Today's Performance</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Deliveries</span>
                <span className="font-bold">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Average Time</span>
                <span className="font-bold">23 mins</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Distance Covered</span>
                <span className="font-bold">32 km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Rating</span>
                <span className="font-bold">4.9 ⭐</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border">
            <h3 className="font-bold text-lg mb-4">This Week</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Deliveries</span>
                <span className="font-bold">42</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Earnings</span>
                <span className="font-bold text-success">$425.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Hours Online</span>
                <span className="font-bold">28.5 hrs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Average/Hour</span>
                <span className="font-bold text-success">$14.91</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
