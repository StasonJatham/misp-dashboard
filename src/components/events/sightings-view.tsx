import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { components } from "@/lib/schema"
import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"

type Sighting = components["schemas"]["Sighting"]

interface SightingsViewProps {
  sightings: Sighting[]
}

export function SightingsView({ sightings }: SightingsViewProps) {
  if (!sightings || sightings.length === 0) {
    return (
      <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
        <p className="text-sm text-muted-foreground">No sightings found.</p>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sightings</CardTitle>
        <CardDescription>Sightings of attributes associated with this event.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px]">
          <table className="w-full text-sm text-left">
            <thead className="text-muted-foreground font-medium border-b">
              <tr>
                <th className="py-2">Date</th>
                <th className="py-2">Type</th>
                <th className="py-2">Source</th>
                <th className="py-2">Organization</th>
                <th className="py-2">Attribute UUID</th>
              </tr>
            </thead>
            <tbody>
              {sightings.map((sighting) => (
                <tr key={sighting.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="py-2">
                    {sighting.date_sighting ? format(new Date(parseInt(sighting.date_sighting) * 1000), 'yyyy-MM-dd HH:mm') : '-'}
                  </td>
                  <td className="py-2">
                    <Badge variant="outline">{sighting.type}</Badge>
                  </td>
                  <td className="py-2">{sighting.source || '-'}</td>
                  <td className="py-2">{sighting.Organisation?.name || '-'}</td>
                  <td className="py-2 font-mono text-xs">{sighting.attribute_uuid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
