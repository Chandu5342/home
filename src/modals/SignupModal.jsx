"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"
import { useLanguage } from "../contexts/LanguageContext"
import { useNavigate } from "react-router-dom"

export default function SignupModal({ onClose, initialRole = "customer" }) {
  const { t } = useLanguage()
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: initialRole,
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }

    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      signup(formData.email, formData.password, formData.role)
      navigate(`/${formData.role}/dashboard`)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-white border-b border-border p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t("auth.signup")}</h2>
          <button onClick={onClose} className="p-2 hover:bg-surface rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">{t("auth.selectRole")}</label>
            <div className="grid grid-cols-3 gap-2">
              {["customer", "homemaker", "driver"].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setFormData({ ...formData, role })}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                    formData.role === role
                      ? "border-primary bg-accent text-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {t(`role.${role}`)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t("auth.email")}</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.email ? "border-danger" : "border-border"
              } focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-danger text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t("auth.phone")}</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.phone ? "border-danger" : "border-border"
              } focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="+1 (555) 000-0000"
            />
            {errors.phone && <p className="text-danger text-sm mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t("auth.password")}</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.password ? "border-danger" : "border-border"
              } focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="••••••••"
            />
            {errors.password && <p className="text-danger text-sm mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t("auth.confirmPassword")}</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.confirmPassword ? "border-danger" : "border-border"
              } focus:outline-none focus:ring-2 focus:ring-primary/20`}
              placeholder="••••••••"
            />
            {errors.confirmPassword && <p className="text-danger text-sm mt-1">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            {t("auth.signup")}
          </button>

          <p className="text-center text-sm text-text-secondary">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => {
                onClose()
                // Open login modal - would need to be passed as prop
              }}
              className="font-medium hover:underline"
              style={{ color: "var(--color-primary)" }}
            >
              {t("auth.login")}
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}
