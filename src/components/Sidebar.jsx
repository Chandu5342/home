"use client"

import { NavLink } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useLanguage } from "../contexts/LanguageContext"
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  Calendar,
  Star,
  DollarSign,
  User,
  Truck,
  LogOut,
  ChefHat,
} from "lucide-react"

export default function Sidebar() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()

  const customerLinks = [
    { to: "/customer/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
    { to: "/customer/marketplace", icon: UtensilsCrossed, label: t("nav.marketplace") },
    { to: "/customer/orders", icon: ShoppingBag, label: t("nav.orders") },
    { to: "/customer/profile", icon: User, label: t("nav.profile") },
  ]

  const homemakerLinks = [
    { to: "/homemaker/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
    { to: "/homemaker/menu", icon: UtensilsCrossed, label: t("nav.menu") },
    { to: "/homemaker/orders", icon: ShoppingBag, label: t("nav.orders") },
    { to: "/homemaker/schedule", icon: Calendar, label: "Schedule" },
    { to: "/homemaker/reviews", icon: Star, label: "Reviews" },
    { to: "/homemaker/earnings", icon: DollarSign, label: t("nav.earnings") },
    { to: "/homemaker/profile", icon: User, label: t("nav.profile") },
  ]

  const driverLinks = [
    { to: "/driver/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
    { to: "/driver/deliveries", icon: Truck, label: t("nav.deliveries") },
    { to: "/driver/earnings", icon: DollarSign, label: t("nav.earnings") },
    { to: "/driver/profile", icon: User, label: t("nav.profile") },
  ]

  const links = user?.role === "customer" ? customerLinks : user?.role === "homemaker" ? homemakerLinks : driverLinks

  return (
    <aside className="w-64 bg-white border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <ChefHat className="h-8 w-8" style={{ color: "var(--color-primary)" }} />
          <span className="text-xl font-bold">HomeMade</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-accent text-primary font-medium"
                      : "text-text-secondary hover:bg-surface hover:text-text"
                  }`
                }
              >
                <link.icon className="h-5 w-5" />
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-surface hover:text-danger transition-colors w-full"
        >
          <LogOut className="h-5 w-5" />
          <span>{t("auth.logout")}</span>
        </button>
      </div>
    </aside>
  )
}
