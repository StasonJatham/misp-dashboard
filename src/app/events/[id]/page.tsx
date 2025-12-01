import { mispClient } from "@/lib/api-client"
import { EventDetailsView } from "@/components/event-details-view"

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getEvent(id) as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sightings = await mispClient.getSightings(id) as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const attributeTypes = await mispClient.getAttributeTypes() as any

  return <EventDetailsView event={data.Event} sightings={sightings} attributeTypes={attributeTypes?.result} />
}
