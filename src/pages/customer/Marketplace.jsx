"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Search, Filter, MapPin, Star, Heart, Clock } from "lucide-react"
import { useState } from "react"
import { sampleDishes, sampleHomeMakers } from "../../data/sampleData"
import { useNavigate } from "react-router-dom"

export default function Marketplace() {
  const navigate = useNavigate()
  const [view, setView] = useState("dishes")
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    cuisine: "all",
    type: "all",
    priceRange: "all",
    rating: "all",
  })
  const [showFilters, setShowFilters] = useState(false)

  const filteredDishes = sampleDishes.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCuisine = filters.cuisine === "all" || dish.cuisine === filters.cuisine
    const matchesType =
      filters.type === "all" || (filters.type === "veg" && dish.isVeg) || (filters.type === "non-veg" && !dish.isVeg)
    return matchesSearch && matchesCuisine && matchesType
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Marketplace</h1>
          <p className="text-text-secondary">Discover delicious homemade meals from local chefs</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-4 rounded-xl border border-border">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, cuisines, or HomeMakers..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 border border-border rounded-lg hover:bg-surface transition-colors flex items-center gap-2"
            >
              <Filter className="h-5 w-5" />
              Filters
            </button>

            <div className="flex gap-2 border-l border-border pl-4">
              <button
                onClick={() => setView("dishes")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  view === "dishes" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface"
                }`}
              >
                Dishes
              </button>
              <button
                onClick={() => setView("homemakers")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  view === "homemakers" ? "bg-primary text-white" : "text-text-secondary hover:bg-surface"
                }`}
              >
                HomeMakers
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-border grid grid-cols-1 md:grid-cols-4 gap-4 animate-slide-down">
              <div>
                <label className="block text-sm font-medium mb-2">Cuisine</label>
                <select
                  value={filters.cuisine}
                  onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="all">All Cuisines</option>
                  <option value="Italian">Italian</option>
                  <option value="Indian">Indian</option>
                  <option value="Mexican">Mexican</option>
                  <option value="Chinese">Chinese</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Type</label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="all">All Types</option>
                  <option value="veg">Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Price Range</label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="all">Any Price</option>
                  <option value="low">Under $15</option>
                  <option value="medium">$15 - $25</option>
                  <option value="high">Over $25</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <select
                  value={filters.rating}
                  onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="all">Any Rating</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.0">4.0+ Stars</option>
                  <option value="3.5">3.5+ Stars</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {view === "dishes" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDishes.map((dish, index) => (
              <div
                key={dish.id}
                onClick={() => navigate(`/customer/dish/${dish.id}`)}
                className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative">
                  <img src={dish.image || "/placeholder.svg"} alt={dish.name} className="w-full h-48 object-cover" />
                  <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
                    <Heart className="h-5 w-5" />
                  </button>
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        dish.isVeg ? "bg-success text-white" : "bg-danger text-white"
                      }`}
                    >
                      {dish.isVeg ? "VEG" : "NON-VEG"}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{dish.name}</h3>
                      <p className="text-sm text-text-secondary">{sampleHomeMakers[dish.homemakerId - 1].name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Star className="h-4 w-4 fill-current text-secondary" />
                    <span className="text-sm font-medium">{dish.rating}</span>
                    <span className="text-sm text-text-secondary">({dish.reviews})</span>
                    <span className="text-sm text-text-muted">•</span>
                    <Clock className="h-4 w-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">{dish.prepTime} mins</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>
                      ${dish.price}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(`/customer/dish/${dish.id}`)
                      }}
                      className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:opacity-90 transition-opacity"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleHomeMakers.map((chef, index) => (
              <div
                key={chef.id}
                className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img src={chef.avatar || "/placeholder.svg"} alt={chef.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{chef.name}</h3>
                  <p className="text-sm text-text-secondary mb-3">{chef.bio}</p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-current text-secondary" />
                      <span className="font-medium">{chef.rating}</span>
                      <span className="text-sm text-text-secondary">({chef.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-text-secondary">
                      <MapPin className="h-4 w-4" />
                      {chef.distance} km away
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {chef.cuisine.map((c) => (
                      <span key={c} className="px-2 py-1 bg-surface text-xs rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>

                  <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity">
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
