"use client"

import { X, Check } from "lucide-react"
import { useNotifications } from "../contexts/NotificationContext"

export default function NotificationPanel({ onClose }) {
  const { notifications, markAsRead, markAllAsRead, clearNotification } = useNotifications()

  return (
    <div className="fixed inset-0 z-50 animate-fade-in" onClick={onClose}>
      <div
        className="absolute top-20 right-6 w-96 bg-white rounded-xl shadow-2xl border border-border max-h-[600px] overflow-hidden animate-slide-down"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-bold text-lg">Notifications</h3>
          <div className="flex items-center gap-2">
            <button onClick={markAllAsRead} className="text-xs text-primary hover:underline">
              Mark all read
            </button>
            <button onClick={onClose} className="p-1 hover:bg-surface rounded">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[500px]">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-text-secondary">
              <p>No notifications</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 hover:bg-surface transition-colors ${!notif.read ? "bg-accent/30" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm mb-1">{notif.title}</h4>
                      <p className="text-sm text-text-secondary mb-2">{notif.message}</p>
                      <span className="text-xs text-text-muted">{notif.time}</span>
                    </div>
                    <div className="flex gap-1">
                      {!notif.read && (
                        <button
                          onClick={() => markAsRead(notif.id)}
                          className="p-1 hover:bg-surface-hover rounded"
                          title="Mark as read"
                        >
                          <Check className="h-4 w-4 text-success" />
                        </button>
                      )}
                      <button
                        onClick={() => clearNotification(notif.id)}
                        className="p-1 hover:bg-surface-hover rounded"
                        title="Remove"
                      >
                        <X className="h-4 w-4 text-text-muted" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
