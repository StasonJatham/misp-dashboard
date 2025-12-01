import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { components } from "@/lib/schema"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

type EventReport = components["schemas"]["EventReport"]

interface EventReportsViewProps {
  reports: EventReport[]
}

export function EventReportsView({ reports }: EventReportsViewProps) {
  if (!reports || reports.length === 0) {
    return (
      <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
        <p className="text-sm text-muted-foreground">No event reports found.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6">
      {reports.map((report) => (
        <Card key={report.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>{report.name}</CardTitle>
                <Badge variant="outline">{report.distribution}</Badge>
            </div>
            <CardDescription>
                {report.timestamp ? format(new Date(Number(report.timestamp) * 1000), 'yyyy-MM-dd HH:mm') : 'No date'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap font-sans">{report.content}</pre>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
