import type React from "react"
interface MetricCardProps {
  label: string
  value: string | number
  change?: number
  unit?: string
  icon?: React.ReactNode
}

export function MetricCard({ label, value, change, unit, icon }: MetricCardProps) {
  const isPositive = change && change >= 0

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{label}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{value}</span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
          {change !== undefined && (
            <div className={`text-sm mt-2 ${isPositive ? "text-primary" : "text-destructive"}`}>
              {isPositive ? "▲" : "▼"} {Math.abs(change)}%
            </div>
          )}
        </div>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
    </div>
  )
}
