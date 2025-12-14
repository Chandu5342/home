"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { DollarSign, TrendingUp, Calendar, Download, Clock } from "lucide-react"
import { useState } from "react"

export default function DriverEarnings() {
  const [timeRange, setTimeRange] = useState("week")

  const stats = [
    { label: "Total Balance", value: "$1,245.50", icon: DollarSign, color: "var(--color-primary)" },
    { label: "This Week", value: "$425.00", icon: TrendingUp, color: "var(--color-success)" },
    { label: "Today", value: "$68.00", icon: Calendar, color: "var(--color-secondary)" },
  ]

  const earnings = [
    { id: 1, date: "2024-01-15", deliveries: 8, hours: 4.5, amount: 68.0, status: "paid" },
    { id: 2, date: "2024-01-14", deliveries: 12, hours: 6.0, amount: 102.0, status: "paid" },
    { id: 3, date: "2024-01-13", deliveries: 10, hours: 5.5, amount: 85.0, status: "paid" },
    { id: 4, date: "2024-01-12", deliveries: 7, hours: 3.5, amount: 59.5, status: "paid" },
    { id: 5, date: "2024-01-11", deliveries: 9, hours: 5.0, amount: 76.5, status: "pending" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Earnings</h1>
            <p className="text-text-secondary">Track your income and performance</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity">
            <Download className="h-5 w-5" />
            Export Report
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-border animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl" style={{ backgroundColor: `${stat.color}20` }}>
                  <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Payout Section */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">Available for Payout</h3>
              <p className="text-sm text-text-secondary">Minimum payout amount is $50</p>
            </div>
            <button className="px-6 py-3 bg-success text-white rounded-lg hover:opacity-90 transition-opacity">
              Request Payout
            </button>
          </div>
        </div>

        {/* Time Range Filter */}
        <div className="bg-white p-4 rounded-xl border border-border">
          <div className="flex gap-2">
            {["day", "week", "month", "year"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  timeRange === range ? "bg-primary text-white" : "text-text-secondary hover:bg-surface"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Earnings Summary */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-text-secondary">Total Deliveries</div>
                <div className="text-2xl font-bold">46</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-success/10">
                <Clock className="h-6 w-6 text-success" />
              </div>
              <div>
                <div className="text-sm text-text-secondary">Hours Online</div>
                <div className="text-2xl font-bold">24.5</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-secondary/10">
                <DollarSign className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <div className="text-sm text-text-secondary">Avg per Delivery</div>
                <div className="text-2xl font-bold">$9.24</div>
              </div>
            </div>
          </div>
        </div>

        {/* Earnings History */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-bold">Earnings History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Deliveries</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Hours</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {earnings.map((earning) => (
                  <tr key={earning.id} className="hover:bg-surface transition-colors">
                    <td className="px-6 py-4 text-sm">{earning.date}</td>
                    <td className="px-6 py-4 text-sm font-medium">{earning.deliveries}</td>
                    <td className="px-6 py-4 text-sm">{earning.hours} hrs</td>
                    <td className="px-6 py-4 text-sm font-bold" style={{ color: "var(--color-success)" }}>
                      ${earning.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs rounded-full ${
                          earning.status === "paid" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                        }`}
                      >
                        {earning.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
