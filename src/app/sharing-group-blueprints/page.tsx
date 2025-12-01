import { mispClient } from "@/lib/api-client"
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"
import { PageHeader } from "@/components/page-header"

export const dynamic = 'force-dynamic'

export default async function SharingGroupBlueprintsPage() {
  let blueprints = [];
  try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = await mispClient.getSharingGroupBlueprints() as any
      // Assuming response is array of { SharingGroupBlueprint: ... }
      const raw = data || []
      if (Array.isArray(raw)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          blueprints = raw.map((item: any) => item.SharingGroupBlueprint || item);
      }
  } catch (e) {
      console.error("Failed to fetch sharing group blueprints", e);
  }

  return (
    <div className="container mx-auto py-10">
      <PageHeader 
        title="Sharing Group Blueprints" 
        description="Sharing group blueprints allow a user to programmatically define reusable blueprints for generating sharing groups, based on inheritance and various filters."
        externalDocs="https://www.misp-project.org/2022/03/02/MISP.2.4.154.released.html/"
      />
      <DataTable columns={columns} data={blueprints} />
    </div>
  )
}
