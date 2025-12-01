import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { components } from "@/lib/schema"

type ExtendedEvent = components["schemas"]["ExtendedEvent"]

interface CorrelationsViewProps {
  relatedEvents: NonNullable<ExtendedEvent["RelatedEvent"]>
}

export function CorrelationsView({ relatedEvents }: CorrelationsViewProps) {
  if (!relatedEvents || relatedEvents.length === 0) {
    return (
      <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
        <p className="text-sm text-muted-foreground">No related events found.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {relatedEvents.map((relation, index) => {
        const event = relation.Event
        if (!event) return null

        return (
          <Link key={event.id || index} href={`/events/${event.id}`}>
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardHeader>
                <CardTitle className="line-clamp-1 text-base">
                  {event.info}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">ID</span>
                    <span className="font-medium">{event.id}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Threat Level</span>
                    <Badge variant="outline">{event.threat_level_id}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Analysis</span>
                    <Badge variant="outline">{event.analysis}</Badge>
                  </div>
                  {event.Org && (
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Org</span>
                      <span className="font-medium">{event.Org.name}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
