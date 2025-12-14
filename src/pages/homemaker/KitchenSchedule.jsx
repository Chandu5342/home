"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Clock, CalendarIcon, PauseCircle } from "lucide-react"
import { useState } from "react"

export default function KitchenSchedule() {
  const [schedule, setSchedule] = useState({
    monday: { open: true, start: "09:00", end: "21:00" },
    tuesday: { open: true, start: "09:00", end: "21:00" },
    wednesday: { open: true, start: "09:00", end: "21:00" },
    thursday: { open: true, start: "09:00", end: "21:00" },
    friday: { open: true, start: "09:00", end: "21:00" },
    saturday: { open: true, start: "10:00", end: "22:00" },
    sunday: { open: false, start: "10:00", end: "22:00" },
  })

  const [isPaused, setIsPaused] = useState(false)

  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]

  const toggleDay = (day) => {
    setSchedule({ ...schedule, [day]: { ...schedule[day], open: !schedule[day].open } })
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Kitchen Schedule</h1>
          <p className="text-text-secondary">Manage your availability and working hours</p>
        </div>

        {/* Pause Orders */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-warning/10">
                <PauseCircle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Temporary Pause</h3>
                <p className="text-sm text-text-secondary">Stop accepting orders temporarily</p>
              </div>
            </div>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isPaused ? "bg-warning" : "bg-border"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isPaused ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
          {isPaused && (
            <div className="mt-4 p-4 bg-warning/10 rounded-lg">
              <p className="text-sm text-warning">Your kitchen is currently paused. No new orders will be accepted.</p>
            </div>
          )}
        </div>

        {/* Weekly Schedule */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Weekly Schedule
          </h3>

          <div className="space-y-4">
            {days.map((day) => (
              <div
                key={day}
                className="flex items-center gap-4 p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
              >
                <button
                  onClick={() => toggleDay(day)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    schedule[day].open ? "bg-success" : "bg-border"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      schedule[day].open ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>

                <div className="w-28">
                  <div className="font-medium capitalize">{day}</div>
                </div>

                {schedule[day].open ? (
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-text-muted" />
                      <input
                        type="time"
                        value={schedule[day].start}
                        onChange={(e) =>
                          setSchedule({ ...schedule, [day]: { ...schedule[day], start: e.target.value } })
                        }
                        className="px-3 py-1.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <span className="text-text-muted">to</span>
                    <input
                      type="time"
                      value={schedule[day].end}
                      onChange={(e) => setSchedule({ ...schedule, [day]: { ...schedule[day], end: e.target.value } })}
                      className="px-3 py-1.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                ) : (
                  <div className="text-text-muted">Closed</div>
                )}
              </div>
            ))}
          </div>

          <button className="w-full mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity">
            Save Schedule
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}
