"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Camera, Save, Plus, MapPin } from "lucide-react"
import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"

export default function CustomerProfile() {
  const { user, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  })

  const [addresses, setAddresses] = useState([
    { id: 1, label: "Home", address: "123 Main St, New York, NY 10001", isDefault: true },
    { id: 2, label: "Work", address: "456 Park Ave, New York, NY 10022", isDefault: false },
  ])

  const [preferences, setPreferences] = useState({
    vegOnly: false,
    spiceLevel: 2,
    notifications: true,
  })

  const handleSave = () => {
    updateProfile(formData)
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-text-secondary">Manage your account and preferences</p>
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

        {/* Addresses */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Saved Addresses</h3>
            <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:opacity-90 transition-opacity flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Address
            </button>
          </div>
          <div className="space-y-3">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-text-muted flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{addr.label}</span>
                        {addr.isDefault && (
                          <span className="px-2 py-0.5 bg-success/20 text-success text-xs rounded-full">Default</span>
                        )}
                      </div>
                      <p className="text-sm text-text-secondary">{addr.address}</p>
                    </div>
                  </div>
                  <button className="text-sm text-primary hover:underline">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Food Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Vegetarian Only</div>
                <p className="text-sm text-text-secondary">Show only vegetarian dishes</p>
              </div>
              <button
                onClick={() => setPreferences({ ...preferences, vegOnly: !preferences.vegOnly })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.vegOnly ? "bg-success" : "bg-border"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.vegOnly ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Notifications</div>
                <p className="text-sm text-text-secondary">Receive order updates</p>
              </div>
              <button
                onClick={() => setPreferences({ ...preferences, notifications: !preferences.notifications })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.notifications ? "bg-success" : "bg-border"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.notifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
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
