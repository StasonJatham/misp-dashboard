import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function AnalystDataPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const notesData = await mispClient.getAnalystData("note") as any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const opinionsData = await mispClient.getAnalystData("opinion") as any[]
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const notes = Array.isArray(notesData) ? notesData.map((item: any) => ({ ...(item.Note || item), type: 'note' })) : []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const opinions = Array.isArray(opinionsData) ? opinionsData.map((item: any) => ({ ...(item.Opinion || item), type: 'opinion' })) : []

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Analyst Data" 
        description="Analyst Data allows analysts to share and add their own analysis to any MISP data having an UUID. They can be one of these three type: Analyst Note, Analyst Opinion or Analyst Relationship."
      />
      <Tabs defaultValue="notes">
        <TabsList>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="opinions">Opinions</TabsTrigger>
        </TabsList>
        <TabsContent value="notes">
            <DataTable columns={columns} data={notes} />
        </TabsContent>
        <TabsContent value="opinions">
            <DataTable columns={columns} data={opinions} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
