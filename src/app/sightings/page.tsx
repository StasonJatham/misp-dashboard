import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function SightingsPage() {
  let sightings = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await mispClient.getSightings() as any;
    const raw = data.response || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sightings = Array.isArray(raw) ? raw.map((item: any) => item.Sighting || item) : [];
  } catch (e) {
      console.error("Failed to fetch sightings", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Sightings" 
        description="Sightings is a system allowing people to react on attributes on an event. It was originally designed to provide an easy method for user to tell when they see a given attribute, giving it more credibility."
        externalDocs="https://www.circl.lu/doc/misp/sightings/"
      />
      <DataTable columns={columns} data={sightings} />
    </div>
  )
}
