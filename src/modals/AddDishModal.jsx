"use client"

import { useState } from "react"
import { X, Upload, Plus, Minus } from "lucide-react"

export default function AddDishModal({ onClose, dish = null }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: dish?.name || "",
    category: dish?.category || "Main Course",
    cuisine: dish?.cuisine || "Italian",
    isVeg: dish?.isVeg ?? true,
    description: dish?.description || "",
    price: dish?.price || "",
    portion: dish?.portion || "",
    prepTime: dish?.prepTime || "",
    ingredients: dish?.ingredients?.join(", ") || "",
    allergens: dish?.allergens?.join(", ") || "",
    spiceLevel: dish?.spiceLevel || 0,
    stock: dish?.stock || "",
    available: dish?.available ?? true,
  })

  const totalSteps = 4

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    console.log("[v0] Dish data:", formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-white border-b border-border p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold">{dish ? "Edit Dish" : "Add New Dish"}</h2>
            <p className="text-sm text-text-secondary mt-1">
              Step {step} of {totalSteps}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex gap-2">
              {[...Array(totalSteps)].map((_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full transition-colors ${i + 1 <= step ? "bg-primary" : "bg-surface"}`}
                />
              ))}
            </div>
          </div>

          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-lg font-bold mb-4">Dish Basics</h3>

              <div>
                <label className="block text-sm font-medium mb-2">Dish Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="e.g., Homemade Lasagna"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option>Main Course</option>
                    <option>Appetizer</option>
                    <option>Dessert</option>
                    <option>Beverage</option>
                    <option>Snack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Cuisine Type *</label>
                  <select
                    value={formData.cuisine}
                    onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option>Italian</option>
                    <option>Indian</option>
                    <option>Mexican</option>
                    <option>Chinese</option>
                    <option>American</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Type *</label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isVeg: true })}
                    className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                      formData.isVeg
                        ? "border-success bg-success/10 text-success"
                        : "border-border hover:border-success/50"
                    }`}
                  >
                    <div className="font-medium">Vegetarian</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isVeg: false })}
                    className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                      !formData.isVeg
                        ? "border-danger bg-danger/10 text-danger"
                        : "border-border hover:border-danger/50"
                    }`}
                  >
                    <div className="font-medium">Non-Vegetarian</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  rows={3}
                  placeholder="Describe your dish..."
                />
              </div>
            </div>
          )}

          {/* Step 2: Price & Portion */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-lg font-bold mb-4">Price & Portion</h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="15.99"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Portion Size *</label>
                  <input
                    type="text"
                    value={formData.portion}
                    onChange={(e) => setFormData({ ...formData, portion: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Serves 2-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Preparation Time (minutes) *</label>
                <input
                  type="number"
                  value={formData.prepTime}
                  onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="45"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Spice Level</label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, spiceLevel: Math.max(0, formData.spiceLevel - 1) })}
                    className="p-2 border border-border rounded-lg hover:bg-surface"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="flex-1 flex gap-2">
                    {[0, 1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`h-8 flex-1 rounded ${level <= formData.spiceLevel ? "bg-danger" : "bg-surface"}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, spiceLevel: Math.min(3, formData.spiceLevel + 1) })}
                    className="p-2 border border-border rounded-lg hover:bg-surface"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm text-text-secondary mt-2">
                  {["Mild", "Medium", "Spicy", "Very Spicy"][formData.spiceLevel]}
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Ingredients & Allergens */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-lg font-bold mb-4">Ingredients & Allergens</h3>

              <div>
                <label className="block text-sm font-medium mb-2">Ingredients *</label>
                <textarea
                  value={formData.ingredients}
                  onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  rows={4}
                  placeholder="Enter ingredients separated by commas"
                />
                <p className="text-sm text-text-secondary mt-1">Separate each ingredient with a comma</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Allergens</label>
                <textarea
                  value={formData.allergens}
                  onChange={(e) => setFormData({ ...formData, allergens: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  rows={3}
                  placeholder="e.g., Gluten, Dairy, Nuts"
                />
                <p className="text-sm text-text-secondary mt-1">List any allergens separated by commas</p>
              </div>
            </div>
          )}

          {/* Step 4: Availability & Photos */}
          {step === 4 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-lg font-bold mb-4">Availability & Photos</h3>

              <div>
                <label className="block text-sm font-medium mb-2">Initial Stock *</label>
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Availability</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, available: !formData.available })}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      formData.available ? "bg-success" : "bg-border"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.available ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                  <span className="text-sm">{formData.available ? "Available" : "Not Available"}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Photos</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto mb-3 text-text-muted" />
                  <p className="text-sm text-text-secondary mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-text-muted">PNG, JPG up to 5MB</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-border">
            {step > 1 && (
              <button
                onClick={handlePrev}
                className="px-6 py-2 border border-border rounded-lg hover:bg-surface transition-colors"
              >
                Previous
              </button>
            )}
            {step < totalSteps ? (
              <button
                onClick={handleNext}
                className="flex-1 px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 px-6 py-2 bg-success text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                {dish ? "Update Dish" : "Publish Dish"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
