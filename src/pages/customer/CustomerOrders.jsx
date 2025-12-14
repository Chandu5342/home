"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Clock, MapPin, Package } from "lucide-react"
import { useState } from "react"
import { sampleOrders } from "../../data/sampleData"
import { useNavigate } from "react-router-dom"

export default function CustomerOrders() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("active")

  const tabs = [
    {
      id: "active",
      label: "Active",
      count: sampleOrders.filter((o) => ["new", "cooking", "ready"].includes(o.status)).length,
    },
    { id: "completed", label: "Completed", count: sampleOrders.filter((o) => o.status === "completed").length },
    { id: "cancelled", label: "Cancelled", count: sampleOrders.filter((o) => o.status === "cancelled").length },
  ]

  const filteredOrders = sampleOrders.filter((o) => {
    if (activeTab === "active") return ["new", "cooking", "ready"].includes(o.status)
    return o.status === activeTab
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Orders</h1>
          <p className="text-text-secondary">Track and manage your orders</p>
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

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-border text-center">
              <Package className="h-12 w-12 mx-auto mb-3 text-text-muted" />
              <p className="text-text-secondary">No orders in this category</p>
            </div>
          ) : (
            filteredOrders.map((order, index) => (
              <div
                key={order.id}
                onClick={() => navigate(`/customer/order/${order.id}`)}
                className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow cursor-pointer animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{order.homemakerName}</h3>
                    <p className="text-sm text-text-secondary">Order #{order.id}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold mb-1" style={{ color: "var(--color-primary)" }}>
                      ${order.total.toFixed(2)}
                    </div>
                    <span
                      className={`inline-block px-3 py-1 text-xs rounded-full ${
                        order.status === "new"
                          ? "bg-warning/20 text-warning"
                          : order.status === "cooking"
                            ? "bg-info/20 text-info"
                            : order.status === "ready"
                              ? "bg-success/20 text-success"
                              : order.status === "completed"
                                ? "bg-success/20 text-success"
                                : "bg-danger/20 text-danger"
                      }`}
                    >
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="bg-surface p-4 rounded-lg mb-4">
                  <div className="font-medium mb-2">Order Items:</div>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span>
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {order.deliverySlot}
                  </div>
                  {order.deliveryType === "delivery" && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {order.deliveryAddress}
                    </div>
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
