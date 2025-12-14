"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Clock, Check, X, MessageCircle, Phone } from "lucide-react"
import { useState } from "react"
import { sampleOrders } from "../../data/sampleData"

export default function OrdersManagement() {
  const [activeTab, setActiveTab] = useState("new")
  const [orders, setOrders] = useState(sampleOrders)

  const tabs = [
    { id: "new", label: "New Orders", count: orders.filter((o) => o.status === "new").length },
    { id: "cooking", label: "In Progress", count: orders.filter((o) => o.status === "cooking").length },
    { id: "ready", label: "Ready", count: orders.filter((o) => o.status === "ready").length },
    { id: "completed", label: "Completed", count: orders.filter((o) => o.status === "completed").length },
    { id: "cancelled", label: "Cancelled", count: orders.filter((o) => o.status === "cancelled").length },
  ]

  const filteredOrders = orders.filter((o) => o.status === activeTab)

  const acceptOrder = (orderId) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: "cooking" } : o)))
  }

  const markReady = (orderId) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: "ready" } : o)))
  }

  const rejectOrder = (orderId) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: "cancelled" } : o)))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Orders Management</h1>
          <p className="text-text-secondary">Manage incoming and active orders</p>
        </div>

        {/* Tabs */}
        <div className="bg-white p-2 rounded-xl border border-border">
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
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
              <p className="text-text-secondary">No orders in this category</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.id} className="bg-white p-6 rounded-xl border border-border animate-slide-up">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-lg">
                      {order.customerName[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{order.customerName}</h3>
                      <p className="text-sm text-text-secondary mb-2">Order #{order.id}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-text-secondary">
                          <Clock className="h-4 w-4 inline mr-1" />
                          {order.deliverySlot}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            order.deliveryType === "delivery" ? "bg-info/20 text-info" : "bg-success/20 text-success"
                          }`}
                        >
                          {order.deliveryType}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold mb-1" style={{ color: "var(--color-primary)" }}>
                      ${order.total.toFixed(2)}
                    </div>
                    <div className="text-sm text-text-secondary">{order.items.length} items</div>
                  </div>
                </div>

                <div className="bg-surface p-4 rounded-lg mb-4">
                  <h4 className="font-medium mb-2">Order Items:</h4>
                  <ul className="space-y-2">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between text-sm">
                        <span>
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {order.deliveryType === "delivery" && (
                  <div className="mb-4 text-sm">
                    <span className="text-text-secondary">Delivery Address: </span>
                    <span className="font-medium">{order.deliveryAddress}</span>
                  </div>
                )}

                {order.notes && (
                  <div className="mb-4 text-sm bg-warning/10 p-3 rounded-lg">
                    <span className="text-text-secondary">Notes: </span>
                    <span>{order.notes}</span>
                  </div>
                )}

                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-border rounded-lg text-sm hover:bg-surface transition-colors flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call
                  </button>
                  <button className="px-4 py-2 border border-border rounded-lg text-sm hover:bg-surface transition-colors flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat
                  </button>

                  {order.status === "new" && (
                    <>
                      <button
                        onClick={() => acceptOrder(order.id)}
                        className="flex-1 px-4 py-2 bg-success text-white rounded-lg text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                      >
                        <Check className="h-4 w-4" />
                        Accept Order
                      </button>
                      <button
                        onClick={() => rejectOrder(order.id)}
                        className="px-4 py-2 bg-danger text-white rounded-lg text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
                      >
                        <X className="h-4 w-4" />
                        Reject
                      </button>
                    </>
                  )}

                  {order.status === "cooking" && (
                    <button
                      onClick={() => markReady(order.id)}
                      className="flex-1 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:opacity-90 transition-opacity"
                    >
                      Mark as Ready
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
