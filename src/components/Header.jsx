"use client"

import { Bell, Search } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"
import { useLanguage } from "../contexts/LanguageContext"
import { useNotifications } from "../contexts/NotificationContext"
import { useState } from "react"
import NotificationPanel from "./NotificationPanel"
import { useCart } from "../contexts/CartContext"
import { ShoppingCart } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Header() {
  const { user, logout } = useAuth()
  const { language, changeLanguage } = useLanguage()
  const { unreadCount } = useNotifications()
  const { getCartCount } = useCart()
  const [showNotifications, setShowNotifications] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {user?.role === "customer" && (
          <button
            onClick={() => navigate("/customer/cart")}
            className="relative p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            {getCartCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </button>
        )}

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-border bg-surface text-sm flex items-center gap-2"
        >
          <option value="en">EN</option>
          <option value="es">ES</option>
          <option value="fr">FR</option>
        </select>

        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 hover:bg-surface rounded-lg transition-colors"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-danger text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <img
            src={user?.avatar || "/placeholder.svg?height=40&width=40&query=avatar"}
            alt={user?.name}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <div className="text-sm font-medium">{user?.name}</div>
            <div className="text-xs text-text-secondary capitalize">{user?.role}</div>
          </div>
          {user && (
            <button
              onClick={handleLogout}
              className="ml-3 btn btn-ghost text-sm"
              title="Logout"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
    </header>
  )
}
