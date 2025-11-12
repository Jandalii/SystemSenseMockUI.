"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const tenants = [
  {
    id: 1,
    name: "Bangkok Ramen Co.",
    stores: 2,
    plan: "Premium",
    monthly: "6,000 THB",
    status: "active",
    updated: "2 hours ago",
  },
  {
    id: 2,
    name: "Tokyo Bento Express",
    stores: 1,
    plan: "Standard",
    monthly: "3,000 THB",
    status: "active",
    updated: "1 day ago",
  },
  {
    id: 3,
    name: "Pizza Paradise",
    stores: 1,
    plan: "Trial",
    monthly: "0 THB",
    status: "trial",
    updated: "3 hours ago",
  },
  {
    id: 4,
    name: "Curry House India",
    stores: 1,
    plan: "Standard",
    monthly: "3,000 THB",
    status: "overdue",
    updated: "5 days ago",
  },
]

const statusColors = {
  active: "bg-primary text-primary-foreground",
  trial: "bg-secondary text-secondary-foreground",
  overdue: "bg-accent text-accent-foreground",
}

export function TenantsTable() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-muted/50">
            <TableHead className="text-foreground">Tenant Name</TableHead>
            <TableHead className="text-foreground">Stores</TableHead>
            <TableHead className="text-foreground">Plan</TableHead>
            <TableHead className="text-foreground">Monthly Fee</TableHead>
            <TableHead className="text-foreground">Status</TableHead>
            <TableHead className="text-foreground">Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tenants.map((tenant) => (
            <TableRow key={tenant.id} className="border-border hover:bg-muted/50">
              <TableCell className="font-medium text-foreground">{tenant.name}</TableCell>
              <TableCell className="text-foreground">{tenant.stores}</TableCell>
              <TableCell className="text-foreground">{tenant.plan}</TableCell>
              <TableCell className="text-foreground">{tenant.monthly}</TableCell>
              <TableCell>
                <Badge className={statusColors[tenant.status as keyof typeof statusColors]}>
                  {tenant.status.charAt(0).toUpperCase() + tenant.status.slice(1)}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">{tenant.updated}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
