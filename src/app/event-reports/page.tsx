import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function EventReportsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getEventReports() as any[]
  // Response is usually array of { EventReport: ... }
  const raw = data || []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const reports = Array.isArray(raw) ? raw.map((item: any) => item.EventReport || item) : []

  return (
    <div className="container mx-auto p-4 md:py-10">
      <PageHeader 
        title="Event Reports" 
        description="Event reports can contain text under the markdown format and are stored inside an event. They can be used to describe events or processes in a readable way."
      />
      <DataTable columns={columns} data={reports} />
    </div>
  )
}
