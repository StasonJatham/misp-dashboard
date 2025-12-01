import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { AddServerDialog } from "@/components/servers/add-server-dialog"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function ServersPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getServers() as any[]
  // Response is usually array of { Server: ... }
  const raw = data || []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const servers = Array.isArray(raw) ? raw.map((item: any) => item.Server || item) : []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Servers (Sync)" 
        description="Servers represent MISP instances we are connected to and from which we can pull/push data from/to."
        externalDocs="https://www.circl.lu/doc/misp/sharing/"
      >
        <AddServerDialog />
      </PageHeader>
      <DataTable columns={columns} data={servers} />
    </div>
  )
}
