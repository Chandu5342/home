"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Camera, Save } from "lucide-react"
import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"

export default function HomeMakerProfile() {
  const { user, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bio: "Passionate about traditional Italian cooking passed down through generations",
    address: "123 Main St, New York, NY",
    languages: ["English", "Italian"],
  })

  const handleSave = () => {
    updateProfile(formData)
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Kitchen Profile</h1>
          <p className="text-text-secondary">Manage your profile and kitchen information</p>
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
              <label className="block text-sm font-medium mb-2">Kitchen Name</label>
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

            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                rows={4}
              />
            </div>
          </div>
        </div>

        {/* Kitchen Details */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-4">Kitchen Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Kitchen Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Languages Spoken</label>
              <div className="flex flex-wrap gap-2">
                {["English", "Spanish", "French", "Italian", "Hindi"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      if (formData.languages.includes(lang)) {
                        setFormData({
                          ...formData,
                          languages: formData.languages.filter((l) => l !== lang),
                        })
                      } else {
                        setFormData({ ...formData, languages: [...formData.languages, lang] })
                      }
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.languages.includes(lang)
                        ? "bg-primary text-white"
                        : "border border-border hover:bg-surface"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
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
