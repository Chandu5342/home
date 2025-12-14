"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { DollarSign, TrendingUp, Calendar, Download } from "lucide-react"
import { useState } from "react"

export default function Earnings() {
  const [timeRange, setTimeRange] = useState("week")

  const stats = [
    { label: "Total Balance", value: "$2,845.50", icon: DollarSign, color: "var(--color-primary)" },
    { label: "This Month", value: "$1,245.00", icon: TrendingUp, color: "var(--color-success)" },
    { label: "Pending", value: "$345.50", icon: Calendar, color: "var(--color-warning)" },
  ]

  const transactions = [
    { id: 1, date: "2024-01-15", order: "#1001", amount: 37.98, status: "paid" },
    { id: 2, date: "2024-01-14", order: "#1002", amount: 29.98, status: "paid" },
    { id: 3, date: "2024-01-14", order: "#1003", amount: 52.47, status: "pending" },
    { id: 4, date: "2024-01-13", order: "#1004", amount: 18.99, status: "paid" },
    { id: 5, date: "2024-01-13", order: "#1005", amount: 41.98, status: "paid" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Earnings</h1>
            <p className="text-text-secondary">Track your income and payouts</p>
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
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">Available for Payout</h3>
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

        {/* Transactions */}
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-bold">Transaction History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Order</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-surface transition-colors">
                    <td className="px-6 py-4 text-sm">{transaction.date}</td>
                    <td className="px-6 py-4 text-sm font-medium">{transaction.order}</td>
                    <td className="px-6 py-4 text-sm font-bold" style={{ color: "var(--color-primary)" }}>
                      ${transaction.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs rounded-full ${
                          transaction.status === "paid" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                        }`}
                      >
                        {transaction.status}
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
