import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Database, FileText, Rss } from "lucide-react"

interface StatsCardsProps {
  totalEvents: number
  totalAttributes: number
  totalFeeds: number
  enabledFeeds: number
}

export function StatsCards({ totalEvents, totalAttributes, totalFeeds, enabledFeeds }: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Events</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{(totalEvents || 0).toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            Events in database
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Attributes</CardTitle>
          <Database className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{(totalAttributes || 0).toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            Indicators of compromise
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Feeds</CardTitle>
          <Rss className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{(totalFeeds || 0).toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            Available threat feeds
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Feeds</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{(enabledFeeds || 0).toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            Currently enabled
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
