import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function ObjectsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await mispClient.getObjects() as any
  
  // The response is { response: [ { Object: ... } ] }
  // We need to extract the Object property from each item
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = response?.response?.map((item: any) => item.Object) || []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Objects" 
        description="MISP objects are in addition to MISP attributes to allow advanced combinations and concatenation of attributes. The creation of these objects and their associated attributes are based on real cyber security use-cases and existing practices in information sharing."
        externalDocs="https://www.circl.lu/doc/misp/misp-objects/"
      />
      <DataTable columns={columns} data={data} />
    </div>
  )
}
