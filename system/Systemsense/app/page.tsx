import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Users, Settings } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-3xl w-full space-y-8 text-center">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-foreground">System Sense</h1>
            <p className="text-xl text-muted-foreground"></p>
            <p className="text-sm text-muted-foreground mt-4">
              Built with Next.js 14 • TypeScript 5 • TailwindCSS • ShadCN/UI • Zustand • TanStack Query
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border bg-card hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <CardTitle className="text-foreground">Store Manager</CardTitle>
                </div>
                <CardDescription>Real-time sales analytics and performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/store-dashboard">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Access Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:border-secondary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-secondary" />
                  <CardTitle className="text-foreground">Tenant Admin</CardTitle>
                </div>
                <CardDescription>Manage tenants, locations, and billing information</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/tenant-dashboard">
                  <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    Access Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:border-accent transition-colors">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Settings className="w-5 h-5 text-accent" />
                  <CardTitle className="text-foreground">System Admin</CardTitle>
                </div>
                <CardDescription>Monitor system health and performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/system-dashboard">
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    Access Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
