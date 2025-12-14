"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { useParams } from "react-router-dom"
import { sampleDeliveries } from "../../data/sampleData"
import { MapPin, Navigation, Phone, MessageCircle, Camera, Check } from "lucide-react"
import { useState } from "react"

export default function DeliveryDetail() {
  const { id } = useParams()
  const delivery = sampleDeliveries.find((d) => d.id === Number.parseInt(id))
  const [status, setStatus] = useState("accepted")
  const [showProofModal, setShowProofModal] = useState(false)

  if (!delivery) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-text-secondary">Delivery not found</p>
        </div>
      </DashboardLayout>
    )
  }

  const steps = [
    { id: "accepted", label: "Accepted", icon: Check },
    { id: "heading_pickup", label: "Heading to Pickup", icon: Navigation },
    { id: "reached_pickup", label: "Reached Pickup", icon: MapPin },
    { id: "picked_up", label: "Picked Up", icon: Check },
    { id: "out_for_delivery", label: "Out for Delivery", icon: Navigation },
    { id: "delivered", label: "Delivered", icon: Check },
  ]

  const currentStepIndex = steps.findIndex((s) => s.id === status)

  const handleStatusUpdate = (newStatus) => {
    if (newStatus === "delivered") {
      setShowProofModal(true)
    } else {
      setStatus(newStatus)
    }
  }

  const handleProofSubmit = () => {
    setStatus("delivered")
    setShowProofModal(false)
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Delivery Details</h1>
          <p className="text-text-secondary">Order #{delivery.orderId}</p>
        </div>

        {/* Status Progress */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-6">Delivery Progress</h3>
          <div className="relative">
            {steps.map((step, index) => {
              const isCompleted = index < currentStepIndex
              const isCurrent = index === currentStepIndex

              return (
                <div key={step.id} className="relative pb-8 last:pb-0">
                  {index < steps.length - 1 && (
                    <div
                      className={`absolute left-6 top-14 w-0.5 h-full ${isCompleted ? "bg-success" : "bg-border"}`}
                    />
                  )}

                  <div className="flex items-center gap-4">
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
                    <div className="flex-1">
                      <div className={`font-medium ${isCurrent ? "text-primary" : ""}`}>{step.label}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Pickup Details */}
          <div className="bg-white p-6 rounded-xl border border-border">
            <div className="flex items-center gap-2 mb-4 text-primary">
              <MapPin className="h-6 w-6" />
              <h3 className="font-bold text-lg">Pickup Location</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-text-secondary">Restaurant</div>
                <div className="font-medium">{delivery.pickup.name}</div>
              </div>
              <div>
                <div className="text-sm text-text-secondary">Address</div>
                <div className="font-medium">{delivery.pickup.address}</div>
              </div>
              <div>
                <div className="text-sm text-text-secondary">Phone</div>
                <div className="font-medium">{delivery.pickup.phone}</div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" />
                Call
              </button>
              <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                <Navigation className="h-4 w-4" />
                Navigate
              </button>
            </div>
          </div>

          {/* Dropoff Details */}
          <div className="bg-white p-6 rounded-xl border border-border">
            <div className="flex items-center gap-2 mb-4 text-success">
              <Navigation className="h-6 w-6" />
              <h3 className="font-bold text-lg">Dropoff Location</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-text-secondary">Customer</div>
                <div className="font-medium">{delivery.dropoff.name}</div>
              </div>
              <div>
                <div className="text-sm text-text-secondary">Address</div>
                <div className="font-medium">{delivery.dropoff.address}</div>
              </div>
              <div>
                <div className="text-sm text-text-secondary">Phone</div>
                <div className="font-medium">{delivery.dropoff.phone}</div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" />
                Call
              </button>
              <button className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors flex items-center justify-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat
              </button>
            </div>
          </div>
        </div>

        {/* Earnings Info */}
        <div className="bg-gradient-to-br from-success to-success/80 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-90 mb-1">Delivery Earnings</div>
              <div className="text-4xl font-bold">${delivery.earning.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-90 mb-1">Distance</div>
              <div className="text-2xl font-bold">{delivery.distance} km</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Update Status</h3>
          <div className="grid grid-cols-2 gap-3">
            {status === "accepted" && (
              <button
                onClick={() => handleStatusUpdate("heading_pickup")}
                className="col-span-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Start Heading to Pickup
              </button>
            )}
            {status === "heading_pickup" && (
              <button
                onClick={() => handleStatusUpdate("reached_pickup")}
                className="col-span-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Reached Pickup Location
              </button>
            )}
            {status === "reached_pickup" && (
              <button
                onClick={() => handleStatusUpdate("picked_up")}
                className="col-span-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Confirm Pickup
              </button>
            )}
            {status === "picked_up" && (
              <button
                onClick={() => handleStatusUpdate("out_for_delivery")}
                className="col-span-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Start Delivery
              </button>
            )}
            {status === "out_for_delivery" && (
              <button
                onClick={() => handleStatusUpdate("delivered")}
                className="col-span-2 px-6 py-3 bg-success text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Mark as Delivered
              </button>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Route Map</h3>
          <div className="h-80 bg-surface rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Navigation className="h-12 w-12 mx-auto mb-2 text-primary" />
              <p className="text-text-secondary">Interactive map view</p>
            </div>
          </div>
        </div>
      </div>

      {/* Proof of Delivery Modal */}
      {showProofModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full animate-scale-in">
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold">Proof of Delivery</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Upload Photo</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                  <Camera className="h-12 w-12 mx-auto mb-3 text-text-muted" />
                  <p className="text-sm text-text-secondary">Take or upload photo</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Customer Signature</label>
                <div className="border-2 border-border rounded-lg h-32 flex items-center justify-center text-text-secondary">
                  Signature pad
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowProofModal(false)}
                  className="flex-1 px-6 py-3 border border-border rounded-lg hover:bg-surface transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleProofSubmit}
                  className="flex-1 px-6 py-3 bg-success text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  Complete Delivery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
