import { DataTableServer } from "@/components/ui/data-table-server"
import { columns, Event } from "./columns"
import { mispClient } from "@/lib/api-client"
import { CreateEventDialog } from "./create-event-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

async function getData(page: number, limit: number): Promise<{ events: Event[], total: number }> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response = await mispClient.getEvents(limit, page) as any;
    const events = Array.isArray(response) ? response : (response?.response || []);
    
    // MISP API doesn't always return total count in restSearch without specific flags or headers
    // For now we'll assume if we got 'limit' items, there might be more.
    const total = response?.response?.count || 0; // Adjust based on actual API response if available

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mappedEvents = events.map((item: any) => ({
        id: item.Event.id,
        info: item.Event.info,
        date: item.Event.date,
        org: item.Event.Org?.name || item.Event.org_id,
        published: item.Event.published,
        threat_level_id: item.Event.threat_level_id,
        analysis: item.Event.analysis,
        attribute_count: item.Event.attribute_count
    }));

    return { events: mappedEvents, total };
  } catch (error) {
      console.error("Failed to fetch events", error);
      return { events: [], total: 0 };
  }
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const page = typeof params.page === 'string' ? parseInt(params.page) : 1
  const limit = typeof params.per_page === 'string' ? parseInt(params.per_page) : 10

  const { events, total } = await getData(page, limit)
  const pageCount = Math.ceil(total / limit)

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Events" 
        description="MISP events are encapsulations for contextually related information represented as attributes and objects."
        externalDocs="https://www.circl.lu/doc/misp/GLOSSARY.html#misp-event"
      >
        <CreateEventDialog />
      </PageHeader>
      <DataTableServer columns={columns} data={events} searchKey="info" pageCount={pageCount} />
    </div>
  )
}
