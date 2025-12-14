"use client"

import { createContext, useContext, useState } from "react"

const NotificationContext = createContext()

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "order",
      title: "New Order",
      message: "You have a new order from John Doe",
      time: "5 mins ago",
      read: false,
    },
    {
      id: 2,
      type: "delivery",
      title: "Delivery Started",
      message: "Your order is out for delivery",
      time: "10 mins ago",
      read: false,
    },
  ])

  const addNotification = (notification) => {
    setNotifications((prev) => [{ ...notification, id: Date.now(), read: false, time: "Just now" }, ...prev])
  }

  const markAsRead = (id) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const clearNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const value = {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearNotification,
    unreadCount,
  }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}
