"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { MapPin, Navigation, Clock, DollarSign } from "lucide-react"
import { useState } from "react"
import { sampleDeliveries } from "../../data/sampleData"
import { useNavigate } from "react-router-dom"

export default function DeliveriesList() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("available")
  const [deliveries, setDeliveries] = useState(sampleDeliveries)

  const tabs = [
    { id: "available", label: "Available", count: deliveries.filter((d) => d.status === "available").length },
    {
      id: "active",
      label: "My Active",
      count: deliveries.filter((d) => d.driverId && d.status !== "delivered").length,
    },
    { id: "completed", label: "Completed", count: deliveries.filter((d) => d.status === "delivered").length },
  ]

  const filteredDeliveries = deliveries.filter((d) => {
    if (activeTab === "available") return d.status === "available"
    if (activeTab === "active") return d.driverId && d.status !== "delivered"
    if (activeTab === "completed") return d.status === "delivered"
    return false
  })

  const acceptDelivery = (deliveryId) => {
    setDeliveries(deliveries.map((d) => (d.id === deliveryId ? { ...d, driverId: 1, status: "accepted" } : d)))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Deliveries</h1>
          <p className="text-text-secondary">Browse and manage delivery requests</p>
        </div>

        {/* Tabs */}
        <div className="bg-white p-2 rounded-xl border border-border">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id ? "bg-primary text-white" : "text-text-secondary hover:bg-surface"
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span
                    className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                      activeTab === tab.id ? "bg-white/20" : "bg-surface"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Deliveries List */}
        <div className="space-y-4">
          {filteredDeliveries.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-border text-center">
              <p className="text-text-secondary">No deliveries in this category</p>
            </div>
          ) : (
            filteredDeliveries.map((delivery, index) => (
              <div
                key={delivery.id}
                className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">Order #{delivery.orderId}</h3>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Navigation className="h-4 w-4" />
                        {delivery.distance} km
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {delivery.timeEstimate}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className="flex items-center gap-1 text-2xl font-bold"
                      style={{ color: "var(--color-success)" }}
                    >
                      <DollarSign className="h-6 w-6" />
                      {delivery.earning.toFixed(2)}
                    </div>
                    <div className="text-xs text-text-secondary">Earnings</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="p-4 bg-surface rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <MapPin className="h-5 w-5" />
                      <span className="font-medium">Pickup Location</span>
                    </div>
                    <div className="text-sm font-medium mb-1">{delivery.pickup.name}</div>
                    <div className="text-sm text-text-secondary">{delivery.pickup.address}</div>
                    <div className="text-xs text-text-muted mt-1">{delivery.pickup.phone}</div>
                  </div>

                  <div className="p-4 bg-surface rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-success">
                      <Navigation className="h-5 w-5" />
                      <span className="font-medium">Dropoff Location</span>
                    </div>
                    <div className="text-sm font-medium mb-1">{delivery.dropoff.name}</div>
                    <div className="text-sm text-text-secondary">{delivery.dropoff.address}</div>
                    <div className="text-xs text-text-muted mt-1">{delivery.dropoff.phone}</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  {activeTab === "available" ? (
                    <>
                      <button
                        onClick={() => acceptDelivery(delivery.id)}
                        className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                      >
                        Accept Delivery
                      </button>
                      <button className="px-6 py-3 border border-border rounded-lg hover:bg-surface transition-colors">
                        View Route
                      </button>
                    </>
                  ) : activeTab === "active" ? (
                    <button
                      onClick={() => navigate(`/driver/delivery/${delivery.id}`)}
                      className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                    >
                      Continue Delivery
                    </button>
                  ) : (
                    <button className="flex-1 px-6 py-3 border border-border rounded-lg hover:bg-surface transition-colors">
                      View Details
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
