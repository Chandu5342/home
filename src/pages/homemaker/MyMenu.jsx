"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Plus, Edit, Copy, Archive, Search, MoreVertical } from "lucide-react"
import { useState } from "react"
import { sampleDishes } from "../../data/sampleData"
import AddDishModal from "../../modals/AddDishModal"

export default function MyMenu() {
  const [dishes, setDishes] = useState(sampleDishes)
  const [showAddDish, setShowAddDish] = useState(false)
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const toggleAvailability = (dishId) => {
    setDishes(dishes.map((d) => (d.id === dishId ? { ...d, available: !d.available } : d)))
  }

  const filteredDishes = dishes.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter =
      filter === "all" ||
      (filter === "veg" && dish.isVeg) ||
      (filter === "non-veg" && !dish.isVeg) ||
      (filter === "available" && dish.available) ||
      (filter === "unavailable" && !dish.available)
    return matchesSearch && matchesFilter
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Menu</h1>
            <p className="text-text-secondary">Manage your dishes and availability</p>
          </div>
          <button
            onClick={() => setShowAddDish(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="h-5 w-5" />
            Add Dish
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl border border-border">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {["all", "veg", "non-veg", "available", "unavailable"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === f ? "bg-primary text-white" : "bg-surface text-text-secondary hover:bg-surface-hover"
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map((dish, index) => (
            <div
              key={dish.id}
              className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative">
                <img src={dish.image || "/placeholder.svg"} alt={dish.name} className="w-full h-48 object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      dish.isVeg ? "bg-success text-white" : "bg-danger text-white"
                    }`}
                  >
                    {dish.isVeg ? "VEG" : "NON-VEG"}
                  </span>
                  {dish.stock < 5 && (
                    <span className="px-2 py-1 text-xs font-medium rounded bg-warning text-white">Low Stock</span>
                  )}
                </div>
                <button className="absolute top-3 right-3 p-2 bg-white rounded-lg shadow-sm hover:shadow-md">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{dish.name}</h3>
                <p className="text-sm text-text-secondary mb-3 line-clamp-2">{dish.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>
                    ${dish.price}
                  </div>
                  <div className="text-sm text-text-secondary">Stock: {dish.stock}</div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm text-text-secondary">Available:</span>
                  <button
                    onClick={() => toggleAvailability(dish.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      dish.available ? "bg-success" : "bg-border"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        dish.available ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-surface transition-colors flex items-center justify-center gap-2">
                    <Edit className="h-4 w-4" />
                    Edit
                  </button>
                  <button className="px-3 py-2 border border-border rounded-lg text-sm hover:bg-surface transition-colors">
                    <Copy className="h-4 w-4" />
                  </button>
                  <button className="px-3 py-2 border border-border rounded-lg text-sm hover:bg-surface transition-colors">
                    <Archive className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAddDish && <AddDishModal onClose={() => setShowAddDish(false)} />}
    </DashboardLayout>
  )
}
