"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { time: "11:00", sales: 15000 },
  { time: "12:00", sales: 45000 },
  { time: "13:00", sales: 35000 },
  { time: "14:00", sales: 20000 },
  { time: "15:00", sales: 10000 },
  { time: "18:00", sales: 25000 },
  { time: "19:00", sales: 55000 },
  { time: "20:00", sales: 45000 },
  { time: "21:00", sales: 30000 },
]

export function SalesChart() {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold text-foreground mb-4">Sales by Hour</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis dataKey="time" stroke="#a0a0a0" />
          <YAxis stroke="#a0a0a0" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
            labelStyle={{ color: "#ffffff" }}
          />
          <Line type="monotone" dataKey="sales" stroke="#10b981" dot={{ fill: "#10b981", r: 4 }} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
