"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUp, DownloadCloud, TrendingUp } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useState } from "react"

const salesData = [
  { hour: "11:00", sales: 8000 },
  { hour: "12:00", sales: 12500 },
  { hour: "13:00", sales: 15000 },
  { hour: "14:00", sales: 9500 },
  { hour: "15:00", sales: 8200 },
  { hour: "18:00", sales: 18500 },
  { hour: "19:00", sales: 22000 },
  { hour: "20:00", sales: 19500 },
  { hour: "21:00", sales: 12000 },
]

const topProducts = [
  { name: "Fried Chicken Bento", sales: 87 },
  { name: "Pork Ginger Bento", sales: 72 },
  { name: "Pad Thai", sales: 58 },
  { name: "Pad Grapao Rice", sales: 45 },
  { name: "Tom Yum Soup", sales: 39 },
]

const recentTransactions = [
  { time: "15:23", table: 5, order: "#0145", amount: "1,188 THB", payment: "Cash", status: "Complete" },
  { time: "15:18", table: 8, order: "#0144", amount: "2,350 THB", payment: "Credit Card", status: "Complete" },
  { time: "15:12", table: 3, order: "#0143", amount: "890 THB", payment: "QR Code", status: "Complete" },
]

export default function StoreDashboard() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  const handleBackClick = () => {
    window.history.back()
  }

  const handleViewDetails = (orderId: string) => {
    setSelectedTransaction(orderId)
    alert(`Viewing details for ${orderId}`)
  }

  const handleDownloadReport = () => {
    alert("Downloading sales report...")
    // Add download functionality here
  }

  const handleRefreshData = () => {
    alert("Refreshing sales data...")
    // Add refresh functionality here
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Sales Dashboard</h1>
            <p className="text-muted-foreground mt-2">2025/10/26 • Store Manager - Tanaka</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-muted bg-transparent btn-animate"
              onClick={handleDownloadReport}
            >
              <DownloadCloud size={18} />
              Download
            </Button>
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-muted bg-transparent btn-animate"
              onClick={handleRefreshData}
            >
              <TrendingUp size={18} />
              Refresh
            </Button>
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-muted bg-transparent btn-animate"
              onClick={handleBackClick}
            >
              Back
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Today's Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-foreground">127,850</p>
                  <p className="text-xs text-muted-foreground">THB</p>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <ArrowUp size={16} />
                  <span className="text-sm font-semibold">12.5%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-foreground">342</p>
                  <p className="text-xs text-muted-foreground">visitors</p>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <ArrowUp size={16} />
                  <span className="text-sm font-semibold">8.3%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average Check</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-foreground">374</p>
                  <p className="text-xs text-muted-foreground">THB</p>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <ArrowUp size={16} />
                  <span className="text-sm font-semibold">3.8%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Table Turnover</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-foreground">2.8</p>
                  <p className="text-xs text-muted-foreground">times/day</p>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <ArrowUp size={16} />
                  <span className="text-sm font-semibold">5.2%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Sales by Hour</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                  <XAxis dataKey="hour" stroke="#a0a0a0" />
                  <YAxis stroke="#a0a0a0" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px" }}
                    labelStyle={{ color: "#ffffff" }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#10b981" fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-lg">Top 5 Products</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topProducts.map((product, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm font-semibold">{idx + 1}.</span>
                    <span className="text-foreground text-sm">{product.name}</span>
                  </div>
                  <span className="text-primary font-semibold">{product.sales}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Time</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Table</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Order #</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Amount</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Payment</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((tx, idx) => (
                    <tr key={idx} className="border-b border-border/50 hover:bg-muted/30 transition">
                      <td className="py-3 px-4 text-foreground text-sm">{tx.time}</td>
                      <td className="py-3 px-4 text-foreground text-sm">{tx.table}</td>
                      <td className="py-3 px-4 text-foreground text-sm font-mono">{tx.order}</td>
                      <td className="py-3 px-4 text-foreground text-sm font-semibold">{tx.amount}</td>
                      <td className="py-3 px-4 text-foreground text-sm">{tx.payment}</td>
                      <td className="py-3 px-4">
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90 text-primary-foreground btn-animate"
                          onClick={() => handleViewDetails(tx.order)}
                        >
                          View Details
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
