"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Camera, Save, Truck } from "lucide-react"
import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"

export default function DriverProfile() {
  const { user, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    vehicleType: "Car",
    vehicleModel: "Toyota Camry",
    licensePlate: "ABC-1234",
    serviceRadius: 10,
  })

  const handleSave = () => {
    updateProfile(formData)
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Driver Profile</h1>
          <p className="text-text-secondary">Manage your account and vehicle information</p>
        </div>

        {/* Profile Picture */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Profile Picture</h3>
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={user?.avatar || "/placeholder.svg?height=100&width=100&query=avatar"}
                alt={user?.name}
                className="w-24 h-24 rounded-full object-cover"
              />
              <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:opacity-90 transition-opacity">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div>
              <button className="px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors">
                Change Photo
              </button>
              <p className="text-sm text-text-secondary mt-2">JPG or PNG. Max 5MB</p>
            </div>
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Truck className="h-6 w-6 text-primary" />
            <h3 className="font-bold text-lg">Vehicle Information</h3>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Vehicle Type</label>
                <select
                  value={formData.vehicleType}
                  onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option>Bike</option>
                  <option>Scooter</option>
                  <option>Car</option>
                  <option>Van</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Vehicle Model</label>
                <input
                  type="text"
                  value={formData.vehicleModel}
                  onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">License Plate</label>
              <input
                type="text"
                value={formData.licensePlate}
                onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>

        {/* Service Area */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Service Area</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Service Radius (km)</label>
            <input
              type="range"
              min="5"
              max="50"
              value={formData.serviceRadius}
              onChange={(e) => setFormData({ ...formData, serviceRadius: Number.parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-text-secondary mt-2">
              <span>5 km</span>
              <span className="font-bold text-primary">{formData.serviceRadius} km</span>
              <span>50 km</span>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Notification Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">New Delivery Alerts</div>
                <p className="text-sm text-text-secondary">Get notified of new delivery requests</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-success">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Earnings Updates</div>
                <p className="text-sm text-text-secondary">Daily earnings summary</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-success">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <Save className="h-5 w-5" />
          Save Changes
        </button>
      </div>
    </DashboardLayout>
  )
}
