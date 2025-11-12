"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Settings, Trash2, Edit } from "lucide-react"

const tenants = [
  {
    id: 1,
    name: "Bangkok Ramen Co.",
    emoji: "🍜",
    stores: 2,
    plan: "Premium",
    monthlyFee: "6,000 THB",
    status: "Active",
    updated: "2 hours ago",
  },
  {
    id: 2,
    name: "Tokyo Bento Express",
    emoji: "🍱",
    stores: 1,
    plan: "Standard",
    monthlyFee: "3,000 THB",
    status: "Active",
    updated: "1 day ago",
  },
  {
    id: 3,
    name: "Pizza Paradise",
    emoji: "🍕",
    stores: 1,
    plan: "Trial",
    monthlyFee: "0 THB",
    status: "Trial",
    updated: "3 hours ago",
  },
  {
    id: 4,
    name: "Curry House India",
    emoji: "🍛",
    stores: 1,
    plan: "Standard",
    monthlyFee: "3,000 THB",
    status: "Overdue",
    updated: "5 days ago",
  },
]

const stats = [
  { label: "Active Stores", value: "25" },
  { label: "Trial Customers", value: "3" },
  { label: "Overdue Payments", value: "2" },
  { label: "Monthly Revenue", value: "245,000 THB" },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-primary/20 text-primary border-primary/30"
    case "Trial":
      return "bg-secondary/20 text-secondary border-secondary/30"
    case "Overdue":
      return "bg-destructive/20 text-destructive border-destructive/30"
    default:
      return "bg-muted/20 text-muted-foreground border-muted/30"
  }
}

export default function TenantDashboard() {
  const [search, setSearch] = useState("")
  const [editingTenantId, setEditingTenantId] = useState<number | null>(null)

  const handleAddTenant = () => {
    alert("Opening add new tenant form")
    // Add routing or modal opening here
  }

  const handleTenantSettings = (tenantId: number) => {
    setEditingTenantId(tenantId)
    alert(`Opening settings for tenant ${tenantId}`)
  }

  const handleEditTenant = (tenantId: number) => {
    alert(`Editing tenant ${tenantId}`)
  }

  const handleDeleteTenant = (tenantId: number) => {
    if (confirm(`Are you sure you want to delete tenant ${tenantId}?`)) {
      alert(`Deleted tenant ${tenantId}`)
    }
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Tenant Management</h1>
            <p className="text-muted-foreground mt-2">Manage all restaurant partners</p>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 btn-animate-primary"
            onClick={handleAddTenant}
          >
            <Plus size={20} />
            Add New Tenant
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className="bg-card border-border">
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tenant List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-foreground">Tenants</CardTitle>
              <div className="relative w-64">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  placeholder="Search tenants..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Tenant Name</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Stores</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Plan</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Monthly Fee</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Status</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Updated</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-semibold text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tenants.map((tenant) => (
                    <tr key={tenant.id} className="border-b border-border/50 hover:bg-muted/30 transition">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{tenant.emoji}</span>
                          <span className="text-foreground font-medium">{tenant.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-foreground">{tenant.stores} store(s)</td>
                      <td className="py-3 px-4 text-foreground text-sm">{tenant.plan}</td>
                      <td className="py-3 px-4 text-foreground font-semibold">{tenant.monthlyFee}</td>
                      <td className="py-3 px-4">
                        <Badge className={`${getStatusColor(tenant.status)} border`}>{tenant.status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground text-sm">{tenant.updated}</td>
                      <td className="py-3 px-4 flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-foreground hover:bg-primary/20 btn-animate"
                          onClick={() => handleEditTenant(tenant.id)}
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-foreground hover:bg-primary/20 btn-animate"
                          onClick={() => handleTenantSettings(tenant.id)}
                        >
                          <Settings size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:bg-destructive/20 btn-animate"
                          onClick={() => handleDeleteTenant(tenant.id)}
                        >
                          <Trash2 size={18} />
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
