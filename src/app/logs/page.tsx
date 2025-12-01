import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function LogsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getLogs() as any[]
  // Response is usually array of { Log: ... }
  const raw = data || []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const logs = Array.isArray(raw) ? raw.map((item: any) => item.Log || item) : []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Audit Logs" 
        description="Users with audit permissions are able to browse or search logs that MISP automatically appends each time certain actions are taken (actions that modify data or if a user logs in and out)."
        externalDocs="https://www.circl.lu/doc/misp/administration/#using-misp-logs"
      />
      <DataTable columns={columns} data={logs} />
    </div>
  )
}
