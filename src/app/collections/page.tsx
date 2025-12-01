import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function CollectionsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await mispClient.getCollections() as any[]
  // Response is usually array of { Collection: ... } or just array
  const raw = data || []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const collections = Array.isArray(raw) ? raw.map((item: any) => item.Collection || item) : []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Collections" 
        description="MISP collections can be used to organise data shared by the community. These collections can be categorised based on commonalities or as part of the research process."
      />
      <DataTable columns={columns} data={collections} />
    </div>
  )
}
