"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { useParams } from "react-router-dom"
import { sampleOrders } from "../../data/sampleData"
import { Check, Clock, ChefHat, Package, Truck, Home, Phone, MessageCircle } from "lucide-react"

export default function OrderTracking() {
  const { id } = useParams()
  const order = sampleOrders.find((o) => o.id === Number.parseInt(id))

  if (!order) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-text-secondary">Order not found</p>
        </div>
      </DashboardLayout>
    )
  }

  const timeline = [
    { status: "placed", label: "Order Placed", icon: Package, time: order.timeline[0]?.time },
    { status: "accepted", label: "Order Accepted", icon: Check, time: order.timeline[1]?.time },
    { status: "cooking", label: "Cooking", icon: ChefHat, time: order.timeline[2]?.time },
    { status: "ready", label: "Ready for Pickup", icon: Package, time: order.timeline[3]?.time },
    { status: "out_for_delivery", label: "Out for Delivery", icon: Truck, time: order.timeline[4]?.time },
    { status: "delivered", label: "Delivered", icon: Home, time: order.timeline[5]?.time },
  ]

  const currentStepIndex = timeline.findIndex((step) => step.status === order.status)

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Order Tracking</h1>
          <p className="text-text-secondary">Order #{order.id}</p>
        </div>

        {/* Order Status */}
        <div className="bg-white p-8 rounded-xl border border-border">
          <div className="relative">
            {timeline.map((step, index) => {
              const isCompleted = index <= currentStepIndex
              const isCurrent = index === currentStepIndex

              return (
                <div key={step.status} className="relative pb-8 last:pb-0">
                  {index < timeline.length - 1 && (
                    <div
                      className={`absolute left-6 top-14 w-0.5 h-full ${isCompleted ? "bg-success" : "bg-border"}`}
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full transition-colors ${
                        isCompleted
                          ? "bg-success text-white"
                          : isCurrent
                            ? "bg-primary text-white animate-pulse"
                            : "bg-surface text-text-muted"
                      }`}
                    >
                      <step.icon className="h-6 w-6" />
                    </div>

                    <div className="flex-1 pt-2">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-bold ${isCurrent ? "text-primary" : ""}`}>{step.label}</h3>
                        {step.time && (
                          <span className="text-sm text-text-secondary">
                            {new Date(step.time).toLocaleTimeString()}
                          </span>
                        )}
                      </div>
                      {isCurrent && (
                        <p className="text-sm text-text-secondary">
                          {order.status === "cooking"
                            ? "Your food is being prepared with love"
                            : order.status === "ready"
                              ? "Your order is ready for pickup"
                              : "Your order is on its way"}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Order Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-border">
            <h3 className="font-bold text-lg mb-4">Order Details</h3>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-border space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Delivery Fee</span>
                  <span>${order.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Platform Fee</span>
                  <span>${order.platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                  <span>Total</span>
                  <span style={{ color: "var(--color-primary)" }}>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-border">
              <h3 className="font-bold text-lg mb-4">Delivery Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <Clock className="h-5 w-5 text-text-muted flex-shrink-0" />
                  <div>
                    <div className="font-medium">Delivery Time</div>
                    <div className="text-text-secondary">{order.deliverySlot}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Home className="h-5 w-5 text-text-muted flex-shrink-0" />
                  <div>
                    <div className="font-medium">Delivery Address</div>
                    <div className="text-text-secondary">{order.deliveryAddress}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-border">
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 border border-border rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call
                </button>
                <button className="flex-1 px-4 py-3 border border-border rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Chat
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Map (Mock) */}
        {order.status === "out_for_delivery" && (
          <div className="bg-white p-6 rounded-xl border border-border">
            <h3 className="font-bold text-lg mb-4">Live Tracking</h3>
            <div className="h-64 bg-surface rounded-lg flex items-center justify-center text-text-secondary">
              <div className="text-center">
                <Truck className="h-12 w-12 mx-auto mb-2 text-primary animate-pulse" />
                <p>Your order is on the way!</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
