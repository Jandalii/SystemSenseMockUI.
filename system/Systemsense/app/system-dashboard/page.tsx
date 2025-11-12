"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Database, RefreshCw, AlertCircle } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useState } from "react"

const systemMetrics = [
  { label: "Active Tenants", value: "47", unit: "/ 50 stores" },
  { label: "Active Sessions", value: "1,283", unit: "concurrent" },
  { label: "Requests/sec", value: "342", unit: "avg" },
  { label: "Error Rate", value: "0.03%", unit: "last 24h" },
]

const slaData = [
  { metric: "Uptime", target: 99.9, actual: 99.97, unit: "%" },
  { metric: "Response Time", target: 100, actual: 42, unit: "ms" },
  { metric: "Success Rate", target: 99.9, actual: 99.94, unit: "%" },
  { metric: "Data Loss", target: 0, actual: 0, unit: "%" },
]

const retryCounts = [
  { time: "0h", count: 0 },
  { time: "4h", count: 45 },
  { time: "8h", count: 78 },
  { time: "12h", count: 92 },
  { time: "16h", count: 108 },
  { time: "20h", count: 95 },
]

const issues = [
  { time: "15:42", store: "Store #23", issue: "Order Send Timeout", status: "error", retries: "3 times" },
  { time: "15:38", store: "Store #15", issue: "Slow Connection Detected", status: "warning", retries: "1 time" },
  { time: "15:30", store: "Store #08", issue: "Temporary Connection Lost", status: "recovered", retries: "2 times" },
  { time: "15:15", store: "Store #42", issue: "Retry Processing Complete", status: "resolved", retries: "5 times" },
]

export default function SystemDashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefreshMetrics = () => {
    setIsRefreshing(true)
    alert("Refreshing system metrics...")
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  const handleExportLogs = () => {
    alert("Exporting system logs...")
  }

  const handleAlertDetails = (issueTime: string) => {
    alert(`Opening details for issue at ${issueTime}`)
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground">System Dashboard</h1>
            <p className="text-muted-foreground mt-2">👤 System Administrator</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-primary" size={24} />
              <div>
                <p className="text-foreground font-semibold">Healthy</p>
                <p className="text-muted-foreground text-sm">Uptime: 99.97% | Last check: 2 min ago</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary/10 btn-animate bg-transparent"
                onClick={handleRefreshMetrics}
                disabled={isRefreshing}
              >
                <RefreshCw size={18} className={isRefreshing ? "animate-spin" : ""} />
              </Button>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground btn-animate"
                onClick={handleExportLogs}
              >
                Export Logs
              </Button>
            </div>
          </div>
        </div>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {systemMetrics.map((metric, idx) => (
            <Card key={idx} className="bg-card border-border">
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-sm">{metric.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{metric.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{metric.unit}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* SLA Metrics */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">SLA Metrics (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {slaData.map((sla, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-muted-foreground text-sm font-medium">{sla.metric}</p>
                  <p className="text-2xl font-bold text-foreground">
                    {sla.actual}
                    {sla.unit}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-muted rounded-full h-1.5">
                      <div
                        className="bg-primary h-1.5 rounded-full"
                        style={{ width: `${Math.min((sla.actual / sla.target) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-muted-foreground text-xs whitespace-nowrap">
                      Target: {sla.target}
                      {sla.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Retry Statistics (24h)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={retryCounts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                  <XAxis dataKey="time" stroke="#a0a0a0" />
                  <YAxis stroke="#a0a0a0" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                    labelStyle={{ color: "#ffffff" }}
                  />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Connection Pool Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-foreground">Active Connections</span>
                  <span className="text-primary font-semibold">45/100</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "45%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-foreground">Database Connections</span>
                  <span className="text-primary font-semibold">✓ Healthy</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <Database size={18} className="text-primary" />
                  <span className="text-muted-foreground text-sm">
                    All connections stable. Average response time: 45ms
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Communication Issues */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Communication Quality Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Time</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Store</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Issue</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Status</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Retries</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {issues.map((issue, idx) => (
                    <tr key={idx} className="border-b border-border/50 hover:bg-muted/30 transition">
                      <td className="py-3 px-4 text-foreground text-sm">{issue.time}</td>
                      <td className="py-3 px-4 text-foreground text-sm">{issue.store}</td>
                      <td className="py-3 px-4 text-foreground text-sm">{issue.issue}</td>
                      <td className="py-3 px-4">
                        <Badge
                          className={`${
                            issue.status === "error"
                              ? "bg-destructive/20 text-destructive"
                              : issue.status === "warning"
                                ? "bg-accent/20 text-accent"
                                : issue.status === "recovered"
                                  ? "bg-secondary/20 text-secondary"
                                  : "bg-primary/20 text-primary"
                          } border`}
                        >
                          {issue.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-foreground text-sm">{issue.retries}</td>
                      <td className="py-3 px-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-primary text-primary hover:bg-primary/10 btn-animate bg-transparent"
                          onClick={() => handleAlertDetails(issue.time)}
                        >
                          <AlertCircle size={16} />
                          Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
